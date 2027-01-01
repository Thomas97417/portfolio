import handler from "@tanstack/react-start/server-entry";
import { paraglideMiddleware } from "./paraglide/server.js";

export default {
  fetch(request: Request) {
    const url = new URL(request.url);
    if (request.method === "GET" && url.pathname === "/fr") {
      return new Response(null, {
        status: 308,
        headers: { Location: "/" + url.search },
      });
    }

    return paraglideMiddleware(request, () => handler.fetch(request), {
      redirect: "navigation",
    });
  },
};
