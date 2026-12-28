import { ConvexBetterAuthProvider } from "@convex-dev/better-auth/react";
import type { ComponentProps } from "react";

import { authClient } from "@/lib/auth-client";
import CurrentUserProvider from "./current-user-provider";
import Header from "./header";
import { RouterDevtoolsProvider } from "./router-devtools-provider";
import { Toaster } from "./ui/toast";

type Props = Omit<
  ComponentProps<typeof ConvexBetterAuthProvider>,
  "authClient"
>;

export default function AccountShell({ children, ...props }: Props) {
  return (
    <ConvexBetterAuthProvider {...props} authClient={authClient}>
      <CurrentUserProvider>
        <RouterDevtoolsProvider>
          <Header />
          {children}
        </RouterDevtoolsProvider>
      </CurrentUserProvider>
      <Toaster />
    </ConvexBetterAuthProvider>
  );
}
