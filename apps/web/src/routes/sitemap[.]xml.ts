import { createFileRoute } from "@tanstack/react-router";
import { siteOrigin } from "@/lib/seo";
import { locales, localizeUrl } from "@/paraglide/runtime.js";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: () => {
        const home = new URL("/", siteOrigin());
        const urls = locales.map((locale) => localizeUrl(home, { locale }).href);
        const entries = urls.map((url) => {
          return `  <url><loc>${url.replaceAll("&", "&amp;")}</loc></url>`;
        });
        return new Response(
          [
            '<?xml version="1.0" encoding="UTF-8"?>',
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
            ...entries,
            "</urlset>",
          ].join("\n"),
          { headers: { "Content-Type": "application/xml; charset=utf-8" } },
        );
      },
    },
  },
});
