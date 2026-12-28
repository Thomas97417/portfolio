import type { ConvexQueryClient } from "@convex-dev/react-query";
import type { QueryClient } from "@tanstack/react-query";

import { lazy } from "react";
import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useMatches,
  useRouteContext,
} from "@tanstack/react-router";
import { createIsomorphicFn } from "@tanstack/react-start";

import { analytics, appConfig } from "@/lib/app";
import { getInitialToken } from "@/lib/auth-server";
import { baseLocale, getLocale } from "@/paraglide/runtime.js";

import ErrorBoundary from "../components/error-boundary";
import NotFound from "../components/not-found";
import appCss from "../index.css?url";
import { ThemeProvider } from "@/components/theme-provider";

const AccountShell = lazy(() => import("@/components/account-shell"));
const PostHogProvider = lazy(() =>
  import("posthog-js/react").then(({ PostHogProvider }) => ({
    default: PostHogProvider,
  })),
);

// Only the initial document needs a server token. The provider owns it after hydration.
const readInitialToken = createIsomorphicFn()
  .server(() => getInitialToken())
  .client(() => null);

function Analytics({ children }: React.PropsWithChildren) {
  if (!analytics) return children;
  return <PostHogProvider {...analytics}>{children}</PostHogProvider>;
}

interface RouterAppContext {
  queryClient: QueryClient;
  convexQueryClient: ConvexQueryClient | null;
}

export const Route = createRootRouteWithContext<RouterAppContext>()({
  head: () => ({
    meta: [
      {
        charSet: "utf-8",
      },
      {
        name: "viewport",
        content: "width=device-width, initial-scale=1",
      },
      {
        title: appConfig.name,
      },
    ],
    links: [
      { rel: "icon", href: appConfig.logo },
      {
        rel: "icon",
        href: "/generated/icon-32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        rel: "apple-touch-icon",
        href: "/generated/icon-180.png",
        sizes: "180x180",
      },
      {
        rel: "manifest",
        href:
          getLocale() === baseLocale
            ? "/generated/site.webmanifest"
            : `/generated/site-${getLocale()}.webmanifest`,
      },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/dm-sans.woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),

  component: RootDocument,
  beforeLoad: async ({ context, location }) => {
    if (location.pathname === "/" || !context.convexQueryClient) {
      return { initialToken: null };
    }
    const initialToken = await readInitialToken();
    if (initialToken) {
      context.convexQueryClient.serverHttpClient?.setAuth(initialToken);
    }
    return { initialToken };
  },
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
});

function AppContent() {
  const context = useRouteContext({ from: Route.id });
  const isPortfolio = useMatches({
    select: (matches) => matches.at(-1)?.routeId === "/",
  });
  const main = (
    <main id="main">
      <Outlet />
    </main>
  );
  if (isPortfolio || !context.convexQueryClient) return main;

  return (
    <AccountShell
      client={context.convexQueryClient.convexClient}
      initialToken={context.initialToken}
    >
      {main}
    </AccountShell>
  );
}

function RootDocument() {
  return (
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <Analytics>
          <ThemeProvider
            attribute="class"
            defaultTheme={appConfig.theme.default}
            disableTransitionOnChange
            storageKey={appConfig.theme.storageKey}
          >
            <AppContent />
            <Scripts />
          </ThemeProvider>
        </Analytics>
      </body>
    </html>
  );
}
