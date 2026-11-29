import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import { DefaultCatchBoundary } from "@/components/DefaultCatchBoundary";
import { NotFound } from "@/components/NotFound";
import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/lib/AuthContext";
import { Base44Scripts } from "base44:document";
import appCss from "@/index.css?url";

const SITE_NAME = "Global Peace & Humanity Foundation";
const SITE_DESCRIPTION =
  "Global Peace & Humanity Foundation (GPHF) is a Pakistan-registered humanitarian organization working for peace, dignity and sustainable development in Pakistan and worldwide.";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: `${SITE_NAME} — Together for Peace. Together for Humanity.` },
      { name: "description", content: SITE_DESCRIPTION },
      { name: "theme-color", content: "#174D38" },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:type", content: "website" },
      { property: "og:title", content: SITE_NAME },
      { property: "og:description", content: SITE_DESCRIPTION },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Plus+Jakarta+Sans:wght@300..700&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      {
        rel: "icon",
        type: "image/jpeg",
        href: "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/2d19c969d5a453e104d4b00433b133bf_GPHF-Logo.jpeg",
      },
      {
        rel: "apple-touch-icon",
        href: "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/2d19c969d5a453e104d4b00433b133bf_GPHF-Logo.jpeg",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NGO",
          name: SITE_NAME,
          alternateName: "GPHF",
          url: "https://gphf.pk",
          email: "support@gphf.pk",
          slogan: "Together for Peace. Together for Humanity.",
          description: SITE_DESCRIPTION,
          areaServed: ["Pakistan", "Worldwide"],
        }),
      },
    ],
  }),
  errorComponent: DefaultCatchBoundary,
  notFoundComponent: () => <NotFound />,
  shellComponent: RootDocument,
  component: RootComponent,
});

function RootComponent() {
  return (
    <AuthProvider>
      <Outlet />
      <Toaster />
    </AuthProvider>
  );
}

// The document. There is no index.html: the server renders <html> from here.
function RootDocument({ children }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      {/* data-react-root: the builder's preview bridge looks for #root and falls back to this. */}
      <body data-react-root="true">
        {children}
        <Base44Scripts />
        <Scripts />
      </body>
    </html>
  );
}