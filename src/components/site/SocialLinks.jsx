import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import TikTokIcon from "@/components/site/TikTokIcon";
import { cn } from "@/lib/utils";

const NETWORK_MAP = {
  social_facebook: { label: "Facebook", Icon: Facebook },
  social_tiktok: { label: "TikTok", Icon: TikTokIcon },
  social_youtube: { label: "YouTube", Icon: Youtube },
  social_instagram: { label: "Instagram", Icon: Instagram },
  social_linkedin: { label: "LinkedIn", Icon: Linkedin },
};

const DEFAULT_ORDER = ["social_facebook", "social_instagram", "social_linkedin", "social_youtube"];

// Only networks the administrator has given a URL for are shown, in the order asked for.
export default function SocialLinks({ settings = {}, networks = DEFAULT_ORDER, className }) {
  const links = networks
    .filter((key) => settings[key])
    .map((key) => ({ key, ...NETWORK_MAP[key] }));

  if (links.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap gap-2", className)}>
      {links.map(({ key, label, Icon }) => (
        <a
          key={key}
          href={settings[key]}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white text-foreground transition-colors hover:border-primary hover:text-primary"
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}