import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

const intlProxy = createMiddleware(routing);

// Next.js 16 renamed the "middleware" file convention to "proxy" — see
// node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/proxy.md.
// next-intl's createMiddleware still returns a plain (request) => response
// function, so it works unchanged under either name.
export function proxy(request: Parameters<typeof intlProxy>[0]) {
  return intlProxy(request);
}

export const config = {
  // Run on every path except Next internals, static assets, and API routes
  // (the API has its own origin checks and must stay locale-free).
  matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
