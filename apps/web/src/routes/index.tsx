import { createFileRoute } from "@tanstack/react-router";

import { Portfolio } from "@/components/portfolio/portfolio";
import { appConfig } from "@/lib/app";
import { publicMeta } from "@/lib/seo";
import { m } from "@/paraglide/messages.js";

export const Route = createFileRoute("/")({
  head: () =>
    publicMeta(
      "/",
      `${appConfig.name} — ${m.home_tagline()} · Portfolio`,
      m.home_description(),
    ),
  component: Portfolio,
});
