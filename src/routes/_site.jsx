import { createFileRoute, Outlet } from "@tanstack/react-router";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { getSiteSettings } from "@/lib/content-fns";

export const Route = createFileRoute("/_site")({
  loader: () => getSiteSettings(),
  component: SiteLayout,
});

function SiteLayout() {
  const settings = Route.useLoaderData() || {};

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <SiteHeader showBoard={settings.show_board === true} />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}