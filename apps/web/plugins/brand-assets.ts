import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";
import { appConfig } from "@my-better-t-app/config/app";
import en from "../messages/en.json" with { type: "json" };
import fr from "../messages/fr.json" with { type: "json" };
import { homePaths } from "../project.inlang/paraglide.config.ts";
import languageSettings from "../project.inlang/settings.json" with { type: "json" };

const catalogs = [
  ["en", en],
  ["fr", fr],
] as const;

function escapeText(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

async function shareImage(
  publicDir: string,
  logo: string,
  tagline: string,
  output: string,
) {
  const background =
    Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="22" height="22" patternUnits="userSpaceOnUse">
        <circle cx="11" cy="11" r="1" fill="#d5d5d2"/>
      </pattern>
    </defs>
    <rect width="1200" height="630" fill="#f9f9f7"/>
    <rect width="1200" height="630" fill="url(#grid)"/>
    <g fill="#191918" font-family="sans-serif">
      <text x="60" y="365" font-size="82" font-weight="bold" letter-spacing="-5">${escapeText(appConfig.name)}</text>
      <text x="63" y="418" font-size="28" fill="#60605b">${escapeText(tagline)}</text>
    </g>
  </svg>`);
  const mark = await sharp(logo, { density: 300 }).resize(84).png().toBuffer();
  const mask = Buffer.from(
    '<svg width="224" height="168" xmlns="http://www.w3.org/2000/svg"><rect width="224" height="168" rx="14"/></svg>',
  );
  const tiles = await Promise.all(
    [
      { slug: "clik", left: 438, top: 132 },
      { slug: "private-cloud", left: 438, top: 330 },
      { slug: "kscan", left: 690, top: 33 },
      { slug: "toma-stack", left: 690, top: 231 },
      { slug: "metadata-reader", left: 690, top: 429 },
      { slug: "easy-comics", left: 942, top: 132 },
      { slug: "the-page", left: 942, top: 330 },
    ].map(async ({ slug, left, top }) => ({
      left,
      top,
      input: await sharp(join(publicDir, "portfolio", slug + ".webp"))
        .resize(224, 168)
        .composite([{ input: mask, blend: "dest-in" }])
        .png()
        .toBuffer(),
    })),
  );
  await sharp(background)
    .composite([{ input: mark, top: 184, left: 60 }, ...tiles])
    .png()
    .toFile(output);
}

// Generate the icons and social preview before Vite copies the public directory.
export function brandAssets(): Plugin {
  return {
    name: "brand-assets",
    async configResolved({ publicDir }) {
      const output = join(publicDir, "generated");
      const logo = join(publicDir, appConfig.logo);
      await mkdir(output, { recursive: true });
      const sizes = [32, 180, 192, 512];
      for (const size of sizes) {
        const margin = Math.round(size * 0.1);
        const side = size - 2 * margin;
        const background = "#f9f9f7";
        await sharp(logo, { density: 900 })
          .resize(side, side, { fit: "contain", background })
          .flatten({ background })
          .extend({
            top: margin,
            left: margin,
            bottom: margin,
            right: margin,
            background,
          })
          .png()
          .toFile(join(output, `icon-${size}.png`));
      }
      // Frame the cabin and the sun or moon in a wide, double-resolution banner.
      for (const scene of ["day", "night"]) {
        await sharp(join(publicDir, `alpine-${scene}.webp`))
          .resize(1380, 552, { position: "right" })
          .extract({ left: 276, top: 48, width: 1104, height: 414 })
          .jpeg({ quality: 84 })
          .toFile(join(output, `email-${scene}.jpg`));
      }
      for (const [locale, catalog] of catalogs) {
        const suffix =
          locale === languageSettings.baseLocale ? "" : `-${locale}`;
        await shareImage(
          publicDir,
          logo,
          catalog.home_tagline,
          join(output, `share${suffix}.png`),
        );
        await writeFile(
          join(output, `site${suffix}.webmanifest`),
          JSON.stringify({
            id: "/",
            name: appConfig.name,
            short_name: appConfig.name,
            description: catalog.home_description,
            lang: locale,
            start_url: homePaths[locale],
            display: "standalone",
            background_color: "#f9f9f7",
            theme_color: "#f9f9f7",
            icons: sizes
              .filter((size) => size >= 192)
              .map((size) => ({
                src: `/generated/icon-${size}.png`,
                sizes: `${size}x${size}`,
                type: "image/png",
              })),
          }),
        );
      }
    },
  };
}
