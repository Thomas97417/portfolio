import { convexBetterAuthReactStart } from "@convex-dev/better-auth/react-start";
import { env } from "@my-better-t-app/env/web";
import { getRequestHeaders } from "@tanstack/react-start/server";
import { getSessionCookie } from "better-auth/cookies";

const auth =
  env.VITE_CONVEX_URL && env.VITE_CONVEX_SITE_URL
    ? convexBetterAuthReactStart({
        convexUrl: env.VITE_CONVEX_URL,
        convexSiteUrl: env.VITE_CONVEX_SITE_URL,
      })
    : null;

export function handler(request: Request) {
  return auth ? auth.handler(request) : new Response(null, { status: 404 });
}

export async function getInitialToken() {
  // Cookie presence alone never authorizes a redirect or a private query.
  if (!auth || !getSessionCookie(getRequestHeaders())) return null;
  return (await auth.getToken()) ?? null;
}
