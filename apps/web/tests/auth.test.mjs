import assert from "node:assert/strict";
import { after, before, test } from "node:test";

// Exercise the compiled Start handler, including its server/client transforms.
// Install the stub before loading Better Auth so tests never call a deployment.
const calls = [];
const originalFetch = globalThis.fetch;
let app;
after(() => {
  globalThis.fetch = originalFetch;
});
before(async () => {
  globalThis.fetch = async (input, init) => {
    const request = new Request(input, init);
    const path = new URL(request.url).pathname;
    calls.push(path);
    if (path !== "/api/auth/convex/token")
      throw new Error("Unexpected request");
    if (request.headers.get("cookie")?.endsWith("=active")) {
      return Response.json({ token: "test-token" });
    }
    return Response.json({ message: "No session" }, { status: 401 });
  };
  app = (await import("../dist/server/server.js")).default;
});

async function load(path, cookie = "", language = "") {
  calls.length = 0;
  const request = new Request(new URL(path, "http://localhost:3001"), {
    headers: { accept: "text/html", cookie, "accept-language": language },
  });
  const response = await app.fetch(request);
  return {
    status: response.status,
    headers: response.headers,
    body: await response.text(),
  };
}

function assertRedirect(response, path) {
  assert.ok(response.status >= 300 && response.status < 400);
  assert.equal(
    new URL(response.headers.get("location"), "http://localhost").pathname,
    path,
  );
}

test("public requests without a session never ask Convex for a token", async () => {
  for (const path of ["/", "/sign-in", "/sign-up", "/forgot-password"]) {
    assert.equal((await load(path, "theme=dark")).status, 200);
    assert.deepEqual(calls, []);
  }
});

test("anonymous visits to private pages redirect without a token request", async () => {
  for (const path of ["/dashboard", "/settings", "/upload"]) {
    assertRedirect(await load(path), path === "/dashboard" ? "/" : "/sign-in");
    assert.deepEqual(calls, []);
  }
});

test("session checks are isolated per request, including secure cookies", async () => {
  assertRedirect(
    await load("/sign-in", "__Secure-better-auth.session_token=active"),
    "/dashboard",
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
  assert.equal(
    (await load("/settings", "better-auth.session_token=active")).status,
    200,
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
  assertRedirect(
    await load("/settings", "better-auth.session_token=expired"),
    "/sign-in",
  );
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
});

test("the portfolio never reads a session, even with an existing cookie", async () => {
  for (const path of ["/", "/en"]) {
    const home = await load(path, "better-auth.session_token=active");
    assert.equal(home.status, 200);
    assert.match(home.body, /src="\/portfolio\/thomas\.jpg"/);
    // Screenshots are loaded only when a visitor opens a project.
    assert.doesNotMatch(home.body, /src="\/portfolio\/[^/"]+\/[^"]+\.webp"/);
    for (const slug of [
      "toma-stack",
      "clik",
      "easy-comics",
      "private-cloud",
      "metadata-reader",
      "kscan",
      "the-page",
    ]) {
      assert.ok(home.body.includes(`/portfolio/${slug}.webp`));
    }
    assert.doesNotMatch(home.body, /href="\/sign-in/);
    assert.deepEqual(calls, []);
  }
});

test("public URLs control the document language even with conflicting preferences", async () => {
  const [english, french] = await Promise.all([
    load("/en", "toma_locale=fr", "fr-FR"),
    load("/", "toma_locale=en", "en-US"),
  ]);
  assert.equal(english.status, 200);
  assert.match(english.body, /<html lang="en"/);
  assert.match(english.body, /Drag to explore/);
  assert.match(english.body, /View Thomas’s profile/);
  assert.equal(french.status, 200);
  assert.match(french.body, /<html lang="fr"/);
  assert.match(french.body, /Glisser pour explorer/);
  assert.match(french.body, /Voir le profil de Thomas/);
  assert.match(french.body, /rel="canonical" href="https?:\/\/[^/"]+\/"/);
  assert.match(french.body, /hreflang="en" href="https?:\/\/[^/"]+\/en"/i);
  assert.match(english.body, /hreflang="fr" href="https?:\/\/[^/"]+\/"/i);
  assertRedirect(await load("/fr"), "/");
  assert.deepEqual(calls, []);
});

test("an explicit language carries French to the unprefixed sign-in form", async () => {
  const handoff = await load("/sign-in?lang=fr");
  assertRedirect(handoff, "/sign-in");
  assert.equal(handoff.headers.get("location"), "/sign-in");
  const cookie = handoff.headers.get("set-cookie");
  assert.match(cookie, /^toma_locale=fr;/);

  const signIn = await load("/sign-in", cookie.split(";")[0], "en-US");
  assert.equal(signIn.status, 200);
  assert.match(signIn.body, /<html lang="fr"/);
  assert.match(signIn.body, /Mot de passe oublié/);
  assert.deepEqual(calls, []);
});

test("unprefixed routes respect browser language, session preference, and reset query", async () => {
  assert.match((await load("/sign-in", "", "fr-CA")).body, /<html lang="fr"/);
  assert.match((await load("/sign-in", "toma_locale=en", "fr-CA")).body, /<html lang="en"/);
  assert.match((await load("/sign-in", "", "pt-BR")).body, /<html lang="fr"/);
  assertRedirect(await load("/dashboard", "toma_locale=fr"), "/");
  assertRedirect(await load("/dashboard", "toma_locale=en"), "/en");

  const reset = await load("/reset-password?lang=fr&token=test-token");
  assert.equal(reset.headers.get("location"), "/reset-password?token=test-token");

  const session = await load("/settings", "toma_locale=fr; better-auth.session_token=active");
  assert.equal(session.status, 200);
  assert.match(session.body, /<html lang="fr"/);
  assert.deepEqual(calls, ["/api/auth/convex/token"]);
});

test("the sitemap contains both public home URLs", async () => {
  const sitemap = await load("/sitemap.xml", "toma_locale=fr", "fr-FR");
  assert.equal(sitemap.status, 200);
  const paths = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)]
    .map(([, url]) => new URL(url).pathname)
    .sort();
  assert.deepEqual(paths, ["/", "/en"]);
});
