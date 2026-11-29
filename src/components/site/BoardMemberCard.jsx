import { useState } from "react";
import { Minus, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import MemberSilhouette from "@/components/site/MemberSilhouette";
import MemberSocials from "@/components/site/MemberSocials";
import { cn } from "@/lib/utils";

const PALETTE = ["#2FA84F", "#12857E", "#7A4FBF", "#C9901A", "#1FA98A"];

// One shared card for /board, the homepage "Meet Our Directors" section and the
// About page "Leadership" section, so the design can never drift apart.
export default function BoardMemberCard({ person, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const color = PALETTE[index % PALETTE.length];
  const bioId = `member-bio-${person.id}`;

  return (
    <article className="relative mx-auto w-full max-w-[370px] self-start">
      <div className="relative z-20 mx-auto w-[250px] sm:w-[280px] lg:w-[298px]">
        <div className="relative h-[315px] w-full overflow-hidden rounded-[34px] border-[7px] border-white bg-[#E8E8E8] sm:h-[353px] lg:h-[376px] lg:rounded-[40px] lg:border-[8px]">
          {person.photo_url ? (
            <Image
              src={person.photo_url}
              alt={person.name}
              fittingType="fill"
              className="h-full w-full"
            />
          ) : (
            <MemberSilhouette gender={person.placeholder_gender || "male"} />
          )}
        </div>
      </div>

      <div
        className="relative z-10 -mt-[150px] px-5 pb-8 pt-[181px] text-center sm:-mt-[170px] sm:pt-[201px] lg:-mt-[186px] lg:pb-[38px] lg:pt-[217px]"
        style={{ backgroundColor: color }}
      >
        <svg
          viewBox="0 0 400 110"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-full h-[80px] w-full sm:h-[95px] lg:h-[110px]"
          aria-hidden="true"
        >
          <path d="M0 0 H400 V20 C300 125 100 125 0 20 Z" fill={color} />
        </svg>

        <h3 className="text-[22px] font-bold leading-tight text-white lg:text-[23px]">{person.name}</h3>
        <p className="mt-[22px] text-[15px] leading-snug text-white/90 lg:text-[16px]">{person.role}</p>

        {/* The biography opens inside this card only: the card grows downwards
            with the full text, while every other card keeps its exact height
            and its own button stays put. */}
        <div
          id={bioId}
          aria-hidden={!expanded}
          className="grid transition-all duration-[350ms] ease-in-out"
          style={{ gridTemplateRows: expanded ? "1fr" : "0fr", opacity: expanded ? 1 : 0 }}
        >
          <div className="overflow-hidden">
            <p className="mt-4 border-t border-white/25 pt-4 text-left text-[13px] leading-relaxed text-white/95">
              {person.bio || "Biography to be added by the administrator."}
            </p>
          </div>
        </div>

        <MemberSocials person={person} />
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls={bioId}
        aria-label={expanded ? `Hide biography of ${person.name}` : `Show biography of ${person.name}`}
        style={{ color }}
        className="absolute bottom-0 left-1/2 z-30 flex h-9 w-9 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-white shadow-sm transition-transform duration-300 ease-in-out hover:scale-105"
      >
        <span className="relative flex h-3 w-3 items-center justify-center">
          <Plus
            strokeWidth={3}
            className={cn(
              "absolute h-3 w-3 transition-all duration-[350ms] ease-in-out",
              expanded ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
            )}
            aria-hidden="true"
          />
          <Minus
            strokeWidth={3}
            className={cn(
              "absolute h-3 w-3 transition-all duration-[350ms] ease-in-out",
              expanded ? "rotate-0 opacity-100" : "-rotate-90 opacity-0"
            )}
            aria-hidden="true"
          />
        </span>
      </button>
    </article>
  );
}