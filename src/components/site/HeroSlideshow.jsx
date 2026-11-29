import { useEffect, useState } from "react";
import { Image } from "@/components/ui/image";
import { cn } from "@/lib/utils";

const SLIDE_MS = 5500;

// Homepage hero photo slideshow: an unbroken loop of gentle cross-fades with a
// very slow zoom. It has no visible controls at all — the photos change on
// their own — and it stops moving entirely for visitors who ask for reduced
// motion.
export default function HeroSlideshow({ slides = [] }) {
  const list = slides.filter((slide) => slide?.image_url);
  const [index, setIndex] = useState(0);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduced || list.length < 2) return undefined;
    const timer = window.setInterval(
      () => setIndex((prev) => (prev + 1) % list.length),
      SLIDE_MS
    );
    return () => window.clearInterval(timer);
  }, [reduced, list.length]);

  if (list.length === 0) {
    return <div className="absolute inset-0 bg-sage" aria-hidden="true" />;
  }

  const current = index < list.length ? index : 0;

  return (
    <div className="absolute inset-0">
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
    </div>
  );
}