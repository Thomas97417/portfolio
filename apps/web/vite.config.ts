import { existsSync } from "node:fs";
import { paraglideVitePlugin } from "@inlang/paraglide-js";
import { appConfig } from "@my-better-t-app/config/app";
import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { brandAssets } from "./plugins/brand-assets.ts";

const cvUrl = "/portfolio/cv.pdf";
const hasCv = existsSync(new URL(`./public${cvUrl}`, import.meta.url));

export default defineConfig({
  define: {
    "import.meta.env.CV_URL": JSON.stringify(hasCv ? cvUrl : null),
  },
  plugins: [
    paraglideVitePlugin({ project: "./project.inlang" }),
    brandAssets(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
  ],
  resolve: { tsconfigPaths: true },
  build: {
    rolldownOptions: {
      output: {
        // Keep React cacheable across changes to the portfolio content.
        codeSplitting: {
          groups: [
            {
              name: "react",
              test: /node_modules\/(react|react-dom|scheduler)\//,
            },
          ],
        },
      },
    },
  },
  server: {
    port: appConfig.devPort,
  },
});
