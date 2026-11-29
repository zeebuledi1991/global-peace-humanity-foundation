import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

export const LOGO_URL =
  "https://base44.app/api/apps/6b05c6dfcc821afc5baa03e2/files/mp/public/6b05c6dfcc821afc5baa03e2/2d19c969d5a453e104d4b00433b133bf_GPHF-Logo.jpeg";

export default function Logo({ className, withText = true, tone = "dark" }) {
  return (
    <span className="flex items-center gap-3">
      <Image
        src={LOGO_URL}
        alt="Global Peace & Humanity Foundation emblem"
        fittingType="fit"
        className={cn("h-12 w-auto shrink-0", className)}
      />
      {withText && (
        <span className="hidden leading-tight sm:block">
          <span
            className={cn(
              "block font-heading text-[17px] tracking-tight",
              tone === "light" ? "text-white" : "text-foreground"
            )}
          >
            Global Peace &amp; Humanity
          </span>
          <span
            className={cn(
              "mt-0.5 block text-[9px] font-semibold uppercase tracking-[0.3em]",
              tone === "light" ? "text-white/70" : "text-muted-foreground"
            )}
          >
            Foundation
          </span>
        </span>
      )}
    </span>
  );
}