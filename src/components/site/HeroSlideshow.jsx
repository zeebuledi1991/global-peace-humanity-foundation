import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

const SLIDE_MS = 5500;

// Homepage hero photo slideshow: gentle cross-fade, a very slow zoom, dots and
// desktop arrows. Auto-play pauses while the pointer is over the photo and is
// switched off entirely when the visitor asks for reduced motion.
export default function HeroSlideshow({ slides = [] }) {
  const list = slides.filter((slide) => slide?.image_url);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || paused || list.length < 2) return undefined;
    const timer = window.setInterval(
      () => setIndex((prev) => (prev + 1) % list.length),
      SLIDE_MS
    );
    return () => window.clearInterval(timer);
  }, [reduced, paused, list.length]);

  if (list.length === 0) {
    return <div className="absolute inset-0 bg-sage" aria-hidden="true" />;
  }

  const current = index < list.length ? index : 0;
  const go = (next) => setIndex((next + list.length) % list.length);

  return (
    <div
      className="absolute inset-0"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {list.map((slide, i) => (
        <div
          key={slide.id || i}
          aria-hidden={i !== current}
          className={cn(
            "absolute inset-0 transition-opacity duration-1000 ease-in-out",
            i === current ? "opacity-100" : "opacity-0"
          )}
        >
          <Image
            src={slide.image_url}
            alt={slide.alt_text || slide.caption || "GPHF volunteers at work"}
            className={cn("h-full w-full", i === current && !reduced && "hero-zoom")}
          />
        </div>
      ))}

      <div
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-navy/35 via-transparent to-transparent"
        aria-hidden="true"
      />

      {list.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => go(current - 1)}
            aria-label="Previous photo"
            className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-foreground shadow-sm transition-colors hover:bg-white sm:flex"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(current + 1)}
            aria-label="Next photo"
            className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-foreground shadow-sm transition-colors hover:bg-white sm:flex"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1.5">
            {list.map((slide, i) => (
              <button
                key={slide.id || i}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1} of ${list.length}`}
                aria-current={i === current}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === current ? "w-6 bg-white" : "w-1.5 bg-white/60 hover:bg-white"
                )}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}