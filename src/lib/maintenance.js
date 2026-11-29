import { createMiddleware } from "@tanstack/react-start";
import { setResponseStatus } from "@tanstack/react-start/server";

// Everything a visitor still needs while maintenance mode is on: the admin and
// donor sign-in pages, the dashboards, the API and the generated SEO files.
const REACHABLE = [
  "/api",
  "/_authed",
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/mfa",
  "/post-login",
  "/admin",
  "/oauth",
  "/sitemap",
  "/robots",
  "/functions",
];

const ASSET = /\.(?:js|mjs|css|png|jpe?g|gif|svg|webp|avif|ico|woff2?|ttf|txt|xml|json|map)$/i;

// Applied to every request by src/start.js. While maintenance mode is on, a
// public page answers with 503 so search engines know the site is down; the
// page itself is swapped for the maintenance page by the public site layout.
export const maintenanceRequestMiddleware = createMiddleware({ type: "request" }).server(
  async ({ next, request, context }) => {
    if (request.method !== "GET") return next();

    const { pathname } = new URL(request.url);
    const reachable =
      ASSET.test(pathname) || REACHABLE.some((path) => pathname === path || pathname.startsWith(`${path}/`));
    if (reachable) return next();

    let maintenance = false;
    try {
      const res = await context.getBase44().entities.SiteSettings.list({ limit: 1 });
      const settings = Array.isArray(res) ? res[0] : res?.items?.[0];
      maintenance = settings?.maintenance_mode === true;
    } catch {
      // A settings read that fails must never take the website down.
    }

    const result = await next();
    if (!maintenance) return result;

    setResponseStatus(503, "Service Unavailable");
    return {
      ...result,
      response: new Response(result.response.body, {
        status: 503,
        statusText: "Service Unavailable",
        headers: result.response.headers,
      }),
    };
  }
);