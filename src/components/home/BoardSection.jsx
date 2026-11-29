import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import BoardMemberCard from "@/components/site/BoardMemberCard";

const PER_VIEW = 3;

export default function BoardSection({ members }) {
  const pages = Math.max(1, Math.ceil(members.length / PER_VIEW));
  const [page, setPage] = useState(0);

  useEffect(() => {
    if (pages < 2) return;
    const timer = setInterval(() => setPage((prev) => (prev + 1) % pages), 6000);
    return () => clearInterval(timer);
  }, [pages]);

  const start = page * PER_VIEW;
  const visible = members.slice(start, start + PER_VIEW);

  return (
    <section className="bg-[#FBF7EF] py-16 sm:py-20">
      <div className="shell">
        <div className="text-center">
          <p className="eyebrow">Board of Directors (BOD)</p>
          <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.7rem)] leading-[1.08]">
            Meet Our Directors
          </h2>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((person, offset) => (
            <div key={person.id} className={offset % 2 === 1 ? "lg:mt-12" : ""}>
              <BoardMemberCard person={person} index={start + offset} />
            </div>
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