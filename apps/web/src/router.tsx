import { env } from "@my-better-t-app/env/web";
import { QueryClient } from "@tanstack/react-query";
import { createRouter as createTanStackRouter } from "@tanstack/react-router";
import { setupRouterSsrQueryIntegration } from "@tanstack/react-router-ssr-query";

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

async function createConvexClient() {
  if (!env.VITE_CONVEX_URL) return null;
  const { ConvexQueryClient } = await import("@convex-dev/react-query");
  return new ConvexQueryClient(env.VITE_CONVEX_URL);
}

export async function getRouter() {
  if (!import.meta.env.SSR) {
    // Keep hydration and client navigation in the language of this document.
    const locale = toLocale(document.documentElement.lang) ?? baseLocale;
    overwriteGetLocale(() => locale);
  }

  const convexQueryClient = await createConvexClient();

  const queryClient: QueryClient = new QueryClient({
    defaultOptions: {
      queries: {
        queryKeyHashFn: convexQueryClient?.hashFn(),
        queryFn: convexQueryClient?.queryFn(),
      },
    },
  });
  convexQueryClient?.connect(queryClient);

  const router = createTanStackRouter({
    routeTree,
    rewrite: {
      input: ({ url }) => deLocalizeUrl(url),
      output: ({ url }) => localizeUrl(url),
    },
    defaultPreload: "intent",
    defaultPendingComponent: () => <Loader />,
    defaultNotFoundComponent: NotFound,
    context: { queryClient, convexQueryClient },
  });

  setupRouterSsrQueryIntegration({
    router,
    queryClient,
  });

  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: Awaited<ReturnType<typeof getRouter>>;
  }
}
