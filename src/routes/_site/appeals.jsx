import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, HandHeart, HeartHandshake, MoonStar } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import CTABand from "@/components/site/CTABand";

export const Route = createFileRoute("/_site/appeals")({
  head: () => ({
    meta: [
      { title: "Appeals — Zakat, Sadaqah & Charity | Global Peace & Humanity Foundation" },
      {
        name: "description",
        content:
          "Global Peace & Humanity Foundation requests support through donation, Zakat, Sadaqah and charity contributions for families in Pakistan.",
      },
    ],
  }),
  component: AppealsPage,
});

const APPEALS = [
  {
    icon: MoonStar,
    title: "Zakat",
    type: "zakat",
    text: "Zakat is received and managed separately from unrestricted donations, in line with Shariah principles, and is directed to eligible families and orphans.",
    examples: ["Food and essential household support", "Orphan and widow assistance", "Medical and emergency help"],
  },
  {
    icon: HeartHandshake,
    title: "Sadaqah",
    type: "sadaqah",
    text: "Sadaqah supports ongoing community work — clean water, learning spaces and household food security that continue to benefit families over time.",
    examples: ["Hand pumps and water filtration", "Learning materials for children", "Kitchen gardening and poultry support"],
  },
  {
    icon: HandHeart,
    title: "Charity & General Giving",
    type: "general",
    text: "Unrestricted charity lets us respond where the need is greatest, including emergency relief when a crisis displaces families.",
    examples: ["Emergency food and shelter", "Livelihood and skills training", "Wherever the need is greatest"],
  },
];

function AppealsPage() {
  return (
    <>
      <PageHero
        eyebrow="Appeals"
        title="Support through donation, Zakat, Sadaqah and charity."
        description="Global Peace & Humanity Foundation requests support for families in Sindh and across Pakistan. Every contribution is recorded, verified and reported."
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Current appeals"
            title="Choose the way you would like to give."
            description="Each appeal opens the donation form with the cause already selected."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {APPEALS.map((appeal) => (
              <article key={appeal.title} className="flex h-full flex-col rounded-sm border border-border bg-white p-8">
                <appeal.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-[21px] leading-snug">{appeal.title}</h3>
                <p className="mt-3 text-[14px] leading-relaxed text-muted-foreground">{appeal.text}</p>
                <ul className="mt-5 space-y-2 border-t border-border pt-5 text-[13px] text-muted-foreground">
                  {appeal.examples.map((example) => (
                    <li key={example} className="flex gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                      {example}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/donate"
                  search={{ type: appeal.type }}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-sm bg-primary px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-foreground"
                >
                  Give {appeal.title}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-10 max-w-3xl text-[13px] leading-relaxed text-muted-foreground">
            Donations are recorded with a reference and marked complete only after payment is
            verified. Read our{" "}
            <Link to="/donation-policy" className="font-medium text-primary hover:underline">
              Donation Policy
            </Link>{" "}
            and{" "}
            <Link to="/refund-policy" className="font-medium text-primary hover:underline">
              Refund Policy
            </Link>{" "}
            for details on how gifts are allocated and acknowledged.
          </p>
        </div>
      </section>

      <CTABand
        title="Your donation can change lives."
        description="Be the reason someone smiles today."
      />
    </>
  );
}