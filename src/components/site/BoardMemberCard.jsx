import { useState } from "react";
import { Image } from "@/components/ui/image";
import MemberSilhouette from "@/components/site/MemberSilhouette";

const PALETTE = ["#2FA84F", "#12857E", "#7A4FBF", "#C9901A", "#1FA98A"];

export default function BoardMemberCard({ person, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const color = PALETTE[index % PALETTE.length];
  const bioId = `member-bio-${person.id}`;

  return (
    <article className="relative">
      <div className="relative z-20 mx-auto w-[56%]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[44px] border-[7px] border-white bg-[#E8E8E8]">
          {person.photo_url ? (
            <Image
              src={person.photo_url}
              alt={person.name}
              fittingType="fill"
              className="h-full w-full"
            />
          ) : (
            <MemberSilhouette gender={person.placeholder_gender} />
          )}
        </div>
      </div>

      <div
        className="relative z-10 -mt-[14%] px-5 pb-10 pt-[20%] text-center"
        style={{ backgroundColor: color }}
      >
        <svg
          viewBox="0 0 400 44"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-full h-11 w-full"
          aria-hidden="true"
        >
          <path d="M0 0 H400 V8 C300 50 100 50 0 8 Z" fill={color} />
        </svg>

        <h3 className="text-[21px] font-bold leading-tight text-white">{person.name}</h3>
        <p className="mt-1.5 text-[13px] leading-snug text-white/90">{person.role}</p>

        {expanded && (
          <p
            id={bioId}
            className="mt-4 border-t border-white/25 pt-4 text-left text-[13px] leading-relaxed text-white/95"
          >
            {person.bio || "Biography to be added by the administrator."}
          </p>
        )}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls={bioId}
        aria-label={expanded ? `Hide biography of ${person.name}` : `Show biography of ${person.name}`}
        style={{ color }}
        className="absolute bottom-0 left-1/2 z-30 flex h-10 w-10 -translate-x-1/2 translate-y-1/2 items-center justify-center rounded-full bg-white text-[22px] font-semibold leading-none shadow-sm transition-transform hover:scale-105"
      >
        {expanded ? "–" : "+"}
      </button>
    </article>
  );
}