import { Facebook, Instagram, Youtube } from "lucide-react";
import TikTokIcon from "@/components/site/TikTokIcon";

const NETWORKS = [
  { key: "social_facebook", label: "Facebook", Icon: Facebook },
  { key: "social_tiktok", label: "TikTok", Icon: TikTokIcon },
  { key: "social_youtube", label: "YouTube", Icon: Youtube },
  { key: "social_instagram", label: "Instagram", Icon: Instagram },
];

// A member's own links, shown in a row above the "+" button. Each icon is a
// plain link in its own right — clicking one only opens the profile and never
// toggles the biography.
export default function MemberSocials({ person }) {
  const links = NETWORKS.filter((network) => person?.[network.key]);
  if (links.length === 0) return null;

  return (
    <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
      {links.map(({ key, label, Icon }) => (
        <a
          key={key}
          href={person[key]}
          target="_blank"
          rel="noreferrer"
          aria-label={`${person.name} on ${label}`}
          title={label}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/40 bg-white/15 text-white transition-colors hover:bg-white hover:text-foreground"
        >
          <Icon className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}