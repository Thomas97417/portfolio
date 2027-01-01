import { createRouter } from "@tanstack/react-router";

import Loader from "./components/loader";
import NotFound from "./components/not-found";
import "./index.css";
import {
  baseLocale,
  deLocalizeUrl,
  localizeUrl,
  overwriteGetLocale,
  toLocale,
} from "./paraglide/runtime.js";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  if (!import.meta.env.SSR) {
    // Keep hydration and client navigation in the language of this document.
    const locale = toLocale(document.documentElement.lang) ?? baseLocale;
    overwriteGetLocale(() => locale);
  }

  return createRouter({
    routeTree,
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
    defaultPendingComponent: Loader,
    defaultNotFoundComponent: NotFound,
  });
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
