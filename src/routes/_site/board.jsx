import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import SectionHeading from "@/components/site/SectionHeading";
import BoardMemberCard from "@/components/site/BoardMemberCard";
import CTABand from "@/components/site/CTABand";
import { getBoardMembers, getSiteSettings } from "@/lib/content-fns";

export const Route = createFileRoute("/_site/board")({
  loader: async () => {
    const [members, settings] = await Promise.all([getBoardMembers(), getSiteSettings()]);
    if (settings?.show_board !== true) throw notFound();
    return { members: members || [], settings: settings || {} };
  },
  head: () => ({
    meta: [
      { title: "Board of Directors & Our Team — Global Peace & Humanity Foundation" },
      {
        name: "description",
        content:
          "Meet the board of directors and leadership team of Global Peace & Humanity Foundation (GPHF), Pakistan.",
      },
    ],
  }),
  component: BoardPage,
});

function BoardPage() {
  const { members, settings } = Route.useLoaderData();

  return (
    <>
      <PageHero
        eyebrow="Governance"
        title="Board of Directors & Our Team"
        description="The people responsible for programme delivery, financial oversight and safeguarding at the foundation."
      />

      <section className="bg-background py-16 sm:py-20">
        <div className="shell">
          <SectionHeading
            eyebrow="Leadership"
            title="Accountable stewardship, named."
            description="Our board and management team are accountable for how every donation is used and how every programme is delivered."
          />

          {members.length > 0 ? (
            <div className="mt-14 grid items-start gap-x-[30px] gap-y-[47px] sm:grid-cols-2 lg:grid-cols-4">
              {members.map((person, index) => (
                <BoardMemberCard key={person.id} person={person} index={index} />
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-sm border border-border bg-white p-6 text-[14px] text-muted-foreground">
              Board member profiles will be published here once confirmed.
            </p>
          )}

          <div className="mt-16 grid gap-8 rounded-sm border border-border bg-mist p-8 sm:grid-cols-2">
            <div>
              <h2 className="text-[20px]">Contact the board</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                Correspondence for the board or management team can be sent to{" "}
                <a
                  className="font-medium text-primary hover:underline"
                  href={`mailto:${settings.email || "support@gphf.pk"}`}
                >
                  {settings.email || "support@gphf.pk"}
                </a>
                .
              </p>
            </div>
            <div>
              <h2 className="text-[20px]">Safeguarding</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">
                Safeguarding concerns are handled confidentially. Read our{" "}
                <Link to="/safeguarding" className="font-medium text-primary hover:underline">
                  Safeguarding &amp; Child Protection Policy
                </Link>
                .
              </p>
            </div>
          </div>

          <Link
            to="/about"
            className="mt-10 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors hover:text-foreground"
          >
            About the foundation
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>

      <CTABand
        title="Work with a team that shows its work."
        description="Give, volunteer or partner with a foundation that publishes what it can verify."
      />
    </>
  );
}