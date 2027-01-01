import { defineConfig } from "@inlang/paraglide-js";

export const homePaths = { fr: "/", en: "/en" } as const;

export default defineConfig({
  outdir: "./src/paraglide",
  emitTsDeclarations: true,
  outputStructure: "locale-modules",
  strategy: ["preferredLanguage", "baseLocale"],
  trailingSlash: "never",
  urlPatterns: [{ pattern: "/", localized: Object.entries(homePaths) }],
  routeStrategies: [
    { match: "/", strategy: ["url", "baseLocale"] },
    { match: "/_serverFn/:path(.*)?", exclude: true },
    { match: "/robots.txt", exclude: true },
    { match: "/sitemap.xml", exclude: true },
  ],
});
