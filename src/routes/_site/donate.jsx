import { createFileRoute, Link } from "@tanstack/react-router";
import { Building2, CreditCard, FileCheck2, Globe2, ShieldCheck, Smartphone } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import DonationForm from "@/components/forms/DonationForm";
import { getCampaigns, getPrograms, getProjects, getSiteSettings } from "@/lib/content-fns";
import { getCheckoutMethods } from "@/lib/payment-fns";

export const Route = createFileRoute("/_site/donate")({
  validateSearch: (search) => ({
    amount: search.amount ? String(search.amount) : undefined,
    frequency: search.frequency ? String(search.frequency) : undefined,
    project: search.project ? String(search.project) : undefined,
    program: search.program ? String(search.program) : undefined,
    type: search.type ? String(search.type) : undefined,
  }),
  loader: async () => {
    const [campaigns, projects, programs, settings, methods] = await Promise.all([
      getCampaigns(),
      getProjects(),
      getPrograms(),
      getSiteSettings(),
      getCheckoutMethods(),
    ]);
    return { campaigns, projects, programs, settings, methods };
  },
  head: () => ({
    meta: [
      { title: "Donate — Global Peace & Humanity Foundation" },
      {
        name: "description",
        content:
          "Give once or monthly to support humanitarian programmes in Pakistan and worldwide. Donations are verified before receipts are issued.",
      },
    ],
  }),
  component: DonatePage,
});

const PENDING_DETAIL =
  "Details being finalised — write to support@gphf.pk and our team will complete your gift today.";

function DonatePage() {
  const { campaigns, projects, programs, settings, methods } = Route.useLoaderData();
  const search = Route.useSearch();

  const accounts = methods?.banks || [];
  const gatewayList = methods?.gateways || [];
  const accountsOf = (type) => accounts.filter((account) => (account.method_type || "bank") === type);
  const describe = (account) =>
    [
      account.account_title,
      account.account_number ? `A/c ${account.account_number}` : "",
      account.iban ? `IBAN ${account.iban}` : "",
    ]
      .filter(Boolean)
      .join(" · ");

  const paymentOptions = [
    {
      key: "bank",
      icon: Building2,
      title: "Bank transfer",
      ready: accountsOf("bank").length > 0,
      detail: accountsOf("bank").length ? accountsOf("bank").map(describe).join(" | ") : PENDING_DETAIL,
    },
    {
      key: "jazzcash",
      icon: Smartphone,
      title: "JazzCash",
      ready: accountsOf("jazzcash").length > 0,
      detail: accountsOf("jazzcash").length ? accountsOf("jazzcash").map(describe).join(" | ") : PENDING_DETAIL,
    },
    {
      key: "easypaisa",
      icon: Smartphone,
      title: "Easypaisa",
      ready: accountsOf("easypaisa").length > 0,
      detail: accountsOf("easypaisa").length ? accountsOf("easypaisa").map(describe).join(" | ") : PENDING_DETAIL,
    },
    {
      key: "card",
      icon: CreditCard,
      title: "Debit / credit card",
      ready: gatewayList.length > 0,
      detail: gatewayList.length
        ? `${gatewayList.map((gateway) => gateway.name).join(", ")} — secure hosted checkout. Card details are never entered on this site.`
        : PENDING_DETAIL,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Your Donation Can Change Lives"
        description="Be the reason someone smiles today. Every donation is recorded with a reference, verified before a receipt is issued, and reported in our transparency section."
      />

      <section className="bg-background py-14 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
          <div>
            <DonationForm
              campaigns={campaigns || []}
              projects={projects || []}
              programs={programs || []}
              methods={methods || { gateways: [], banks: [] }}
              initialAmount={search.amount}
              initialFrequency={search.frequency}
              initialProject={search.project}
              initialProgram={search.program}
              initialType={search.type}
            />
          </div>

          <aside className="space-y-5">
            <div className="rounded-sm border border-border bg-white p-6">
              <h2 className="text-[17px] font-semibold text-foreground">Payment methods</h2>
              <ul className="mt-4 space-y-4">
                {paymentOptions.map((option) => (
                  <li key={option.key} className="flex gap-3">
                    <option.icon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${option.ready ? "text-primary" : "text-muted-foreground"}`}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-[14px] font-medium text-foreground">{option.title}</p>
                      <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">{option.detail}</p>
                    </div>
                  </li>
                ))}
                <li className="flex gap-3">
                  <Globe2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <div>
                    <p className="text-[14px] font-medium text-foreground">International donors</p>
                    <p className="mt-1 text-[12px] leading-relaxed text-muted-foreground">
                      Give from any country and choose your currency. Bank charges, if any, are set by
                      your bank.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="mt-4 border-t border-border pt-4 text-[12px] leading-relaxed text-muted-foreground">
                Payment details are managed by the foundation's finance team. If a method shows
                &ldquo;details being finalised&rdquo;, write to{" "}
                <a className="font-medium text-primary hover:underline" href="mailto:support@gphf.pk">
                  support@gphf.pk
                </a>{" "}
                and we will complete your gift directly.
              </p>
            </div>

            <div className="rounded-sm border border-border bg-mist p-6">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <h2 className="mt-3 text-[17px] font-semibold text-foreground">How your donation is handled</h2>
              <ul className="mt-3 space-y-2.5 text-[13px] leading-relaxed text-muted-foreground">
                <li className="flex gap-2">
                  <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  Your pledge is recorded with a unique reference the moment you submit it.
                </li>
                <li className="flex gap-2">
                  <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  It is marked complete only after payment is confirmed — never automatically.
                </li>
                <li className="flex gap-2">
                  <FileCheck2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
                  A receipt number is issued once verified. Card details are never stored on this site.
                </li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-[11px]">
                <Link to="/donation-policy" className="text-primary hover:underline">
                  Donation Policy
                </Link>
                <Link to="/refund-policy" className="text-primary hover:underline">
                  Refund Policy
                </Link>
                <Link to="/privacy-policy" className="text-primary hover:underline">
                  Privacy Policy
                </Link>
              </div>
            </div>

            {accounts.length > 0 ? (
              <div className="rounded-sm border border-border bg-white p-6">
                <h2 className="text-[17px] font-semibold text-foreground">Bank transfer details</h2>
                <div className="mt-3 space-y-3">
                  {accounts.map((account) => (
                    <div key={account.id} className="rounded-sm border border-border p-3">
                      <p className="text-[13px] font-semibold text-foreground">
                        {account.bank_name || account.method_type}
                      </p>
                      <p className="mt-0.5 text-[12px] text-muted-foreground">{account.account_title}</p>
                      <dl className="mt-2 space-y-1 text-[12px]">
                        {[
                          ["Account number", account.account_number],
                          ["IBAN", account.iban],
                          ["SWIFT / BIC", account.swift_code],
                          ["Currency", account.currency],
                        ]
                          .filter(([, fieldValue]) => fieldValue)
                          .map(([label, fieldValue]) => (
                            <div key={label} className="flex justify-between gap-3">
                              <dt className="text-muted-foreground">{label}</dt>
                              <dd className="text-right font-medium text-foreground">{fieldValue}</dd>
                            </div>
                          ))}
                      </dl>
                    </div>
                  ))}
                </div>
              </div>
            ) : settings?.bank_details ? (
              <div className="rounded-sm border border-border bg-white p-6">
                <h2 className="text-[17px] font-semibold text-foreground">Bank transfer details</h2>
                <p className="mt-3 whitespace-pre-line text-[13px] leading-relaxed text-muted-foreground">
                  {settings.bank_details}
                </p>
              </div>
            ) : (
              <div className="rounded-sm border border-border bg-white p-6">
                <h2 className="text-[17px] font-semibold text-foreground">Bank transfer details</h2>
                <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
                  Bank details are sent with your confirmation, along with your donation reference.
                  Please always include the reference so we can match your transfer.
                </p>
              </div>
            )}

            <div className="rounded-sm border border-border bg-white p-6">
              <h2 className="text-[17px] font-semibold text-foreground">Need help?</h2>
              <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                Write to{" "}
                <a className="font-medium text-primary hover:underline" href="mailto:support@gphf.pk">
                  support@gphf.pk
                </a>{" "}
                and our team will assist with your donation, receipt or a recurring commitment.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}