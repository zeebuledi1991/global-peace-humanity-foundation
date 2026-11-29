import { createFileRoute } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import LegalLayout from "@/components/site/LegalLayout";
import { getSiteSettings } from "@/lib/content-fns";

export const Route = createFileRoute("/_site/safeguarding")({
  loader: () => getSiteSettings(),
  head: () => ({
    meta: [
      { title: "Safeguarding & Child Protection Policy — GPHF" },
      {
        name: "description",
        content:
          "GPHF's safeguarding and child protection commitments, standards of behaviour and how to report a concern.",
      },
    ],
  }),
  component: SafeguardingPage,
});

function SafeguardingPage() {
  const settings = Route.useLoaderData() || {};
  const email = settings.email || "support@gphf.pk";
  const phone = settings.phone || "+92 320 7571296";

  const extra = (
    <section className="rounded-sm border border-border bg-white p-6">
      <h2 className="text-[21px] leading-snug">Policy record</h2>
      <dl className="mt-4 grid gap-4 text-[14px] sm:grid-cols-2">
        {[
          ["Policy version", settings.safeguarding_policy_version || "[VERSION — TO BE FILLED BY ADMIN]"],
          ["Policy date", settings.safeguarding_policy_date || "[DATE — TO BE FILLED BY ADMIN]"],
          ["Safeguarding Officer", settings.safeguarding_officer || "[NAME — TO BE FILLED BY ADMIN]"],
          ["Reporting phone", phone],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-1 text-foreground">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-border pt-5 text-[14px]">
        <a className="inline-flex items-center gap-2 text-primary hover:underline" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
          <Phone className="h-4 w-4" aria-hidden="true" />
          {phone}
        </a>
        <a className="inline-flex items-center gap-2 text-primary hover:underline" href={`mailto:${email}`}>
          <Mail className="h-4 w-4" aria-hidden="true" />
          {email}
        </a>
      </div>
    </section>
  );

  return <LegalLayout slug="safeguarding" extra={extra} />;
}