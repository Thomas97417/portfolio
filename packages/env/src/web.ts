import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";
import { httpUrl } from "./url";

export const env = createEnv({
  clientPrefix: "VITE_",
  client: {
    VITE_CONVEX_URL: httpUrl.optional(),
    VITE_CONVEX_SITE_URL: httpUrl.optional(),
    VITE_SITE_URL: httpUrl.optional(),
    VITE_PUBLIC_POSTHOG_KEY: z.string().trim().min(1).optional(),
    VITE_PUBLIC_POSTHOG_HOST: httpUrl.optional(),
  },
  runtimeEnv: (import.meta as ImportMeta & { env: Record<string, string> }).env,
  emptyStringAsUndefined: true,
});

if (Boolean(env.VITE_CONVEX_URL) !== Boolean(env.VITE_CONVEX_SITE_URL)) {
  throw new Error(
    "Set both VITE_CONVEX_URL and VITE_CONVEX_SITE_URL to enable Convex.",
  );
}
