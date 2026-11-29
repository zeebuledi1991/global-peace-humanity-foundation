import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import BoardMemberCard from "@/components/site/BoardMemberCard";

// Every published director is shown at once, so the section never leaves an
// empty column beside a single card.
export default function BoardSection({ members }) {
  return (
    <section className="bg-[#FBF7EF] py-16 sm:py-20">
      <div className="shell">
        <div className="text-center">
          <p className="eyebrow">Board of Directors (BOD)</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.08]">
            Meet Our Directors
          </h2>
        </div>

        <div className="mt-12 grid items-start gap-x-[30px] gap-y-[47px] sm:grid-cols-2 lg:grid-cols-4">
          {members.map((person, index) => (
            <BoardMemberCard key={person.id} person={person} index={index} />
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/board"
            className="inline-flex items-center gap-2 rounded-sm border border-foreground px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:bg-foreground hover:text-white"
          >
            View all
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}