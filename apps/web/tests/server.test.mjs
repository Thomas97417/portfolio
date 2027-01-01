import assert from "node:assert/strict";
import { test } from "node:test";

import app from "../dist/server/server.js";

async function load(path, headers = {}) {
  const request = new Request(new URL(path, "http://localhost:3001"), {
    headers: { accept: "text/html", ...headers },
  });
  const response = await app.fetch(request);
  return {
    status: response.status,
    headers: response.headers,
    body: await response.text(),
  };
}

test("both home pages render the profile and covers without fetching project data", async (t) => {
  const fetch = t.mock.method(globalThis, "fetch", () => {
    throw new Error("Unexpected network request");
  });
  for (const path of ["/", "/en"]) {
    const home = await load(path);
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
  }
  assert.equal(fetch.mock.callCount(), 0);
});

test("public URLs control the document language even with conflicting preferences", async () => {
  const [english, french] = await Promise.all([
    load("/en", { "accept-language": "fr-FR" }),
    load("/", { "accept-language": "en-US" }),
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
});

test("the French alias redirects to the home page and preserves the query", async () => {
  const response = await load("/fr?ref=portfolio");
  assert.equal(response.status, 308);
  assert.equal(response.headers.get("location"), "/?ref=portfolio");
});

test("the sitemap contains only the two public home URLs", async () => {
  const sitemap = await load("/sitemap.xml");
  assert.equal(sitemap.status, 200);
  const urls = [...sitemap.body.matchAll(/<loc>(.*?)<\/loc>/g)].map(
    ([, url]) => new URL(url),
  );
  assert.deepEqual(urls.map((url) => url.pathname).sort(), ["/", "/en"]);
  const robots = await load("/robots.txt");
  assert.equal(robots.status, 200);
  assert.ok(robots.body.includes(`Sitemap: ${urls[0].origin}/sitemap.xml`));
});

test("former account pages and endpoints return 404", async () => {
  for (const path of [
    "/sign-in",
    "/sign-up",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
    "/dashboard",
    "/settings",
    "/upload",
    "/projects",
    "/api/auth/session",
  ]) {
    assert.equal((await load(path)).status, 404, path);
  }
});
