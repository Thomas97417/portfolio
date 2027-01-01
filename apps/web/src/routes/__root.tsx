import { appConfig } from "@my-better-t-app/config/app";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";

import ErrorBoundary from "@/components/error-boundary";
import NotFound from "@/components/not-found";
import appCss from "@/index.css?url";
import { baseLocale, getLocale } from "@/paraglide/runtime.js";

export const Route = createRootRoute({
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
  errorComponent: ErrorBoundary,
  notFoundComponent: NotFound,
});

function RootDocument() {
  return (
    <html lang={getLocale()} suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme={appConfig.theme.default}
          disableTransitionOnChange
          storageKey={appConfig.theme.storageKey}
        >
          <main id="main">
            <Outlet />
          </main>
          <Scripts />
        </ThemeProvider>
      </body>
    </html>
  );
}
