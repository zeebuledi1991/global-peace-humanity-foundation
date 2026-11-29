import { Image } from "@/components/ui/image";
import { Mail, CalendarClock } from "lucide-react";
import { LOGO_URL } from "@/components/site/Logo";

const DEFAULT_HEADING = "We'll Be Back Soon";
const DEFAULT_MESSAGE =
  "We're improving our website to serve you better. Please check back soon.";
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

// Formatted from the stored value's own parts so the server and the browser
// always render the same text.
function formatReturn(value) {
  if (!value) return "";
  const [datePart, timePart = "00:00"] = String(value).split("T");
  const [year, month, day] = datePart.split("-").map(Number);
  const [hour, minute] = timePart.split(":").map(Number);
  if (!year || !month || !day) return "";
  const suffix = hour < 12 ? "AM" : "PM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${MONTHS[month - 1]} ${day}, ${year} at ${displayHour}:${String(minute || 0).padStart(2, "0")} ${suffix}`;
}

export default function MaintenancePage({ settings = {} }) {
  const heading = (settings.maintenance_heading || "").trim() || DEFAULT_HEADING;
  const message = (settings.maintenance_message || "").trim() || DEFAULT_MESSAGE;
  const email = (settings.email || "").trim() || "support@gphf.pk";
  const returns = formatReturn(settings.maintenance_return_at);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <div className="flex flex-1 items-center justify-center px-5 py-16 sm:px-8">
        <div className="w-full max-w-[620px] border border-border bg-white px-6 py-10 text-center sm:px-12 sm:py-14">
          <div className="flex justify-center">
            <Image
              src={LOGO_URL}
              alt="Global Peace & Humanity Foundation emblem"
              fittingType="fit"
              className="h-24 w-auto sm:h-28"
            />
          </div>

          <span className="mx-auto mt-7 block h-[3px] w-16 bg-gold" aria-hidden="true" />

          <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-primary">
            Global Peace &amp; Humanity Foundation
          </p>
          <h1 className="mt-3 text-[clamp(1.8rem,4vw,2.6rem)] leading-[1.1] text-primary">
            {heading}
          </h1>
          <p className="mt-4 whitespace-pre-line text-[15px] leading-[1.75] text-foreground/85">
            {message}
          </p>

          {returns && (
            <p className="mt-6 inline-flex items-center gap-2 border border-border bg-mist px-4 py-2.5 text-[12px] font-semibold text-foreground">
              <CalendarClock className="h-4 w-4 text-primary" aria-hidden="true" />
              Expected return: {returns}
            </p>
          )}

          <div className="mt-8 border-t border-border pt-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Need to reach us?
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-2 inline-flex items-center gap-2 text-[14px] font-semibold text-primary underline decoration-gold decoration-2 underline-offset-4"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {email}
            </a>
          </div>
        </div>
      </div>

      <footer className="border-t border-border py-5 text-center text-[11px] text-muted-foreground">
        © {new Date().getFullYear()} Global Peace &amp; Humanity Foundation · GPHF Pakistan
      </footer>
    </div>
  );
}