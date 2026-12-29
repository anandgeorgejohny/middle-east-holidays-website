"use client";

/**
 * Packages carousel: manual prev/next + dots, swipe snap-scroll.
 * No autoplay (2026-12-29 note: no continuous background motion).
 */
import { useCallback, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { packages } from "@/lib/data";
import { PackageCard } from "./ui";

const finePointer = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(pointer: fine)").matches;

/* ------------------------------------------------------------------ */
/* Animated packages carousel: drag / swipe / autoplay / progress      */
/* ------------------------------------------------------------------ */

export function PackagesCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const drag = useRef<{ startX: number; startScroll: number; active: boolean }>({
    startX: 0, startScroll: 0, active: false,
  });

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const next = (i + packages.length) % packages.length;
    const slide = track.children[next] as HTMLElement | undefined;
    if (slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: reduce ? "auto" : "smooth" });
    setIndex(next);
  }, [reduce]);


  function onScroll() {
    const track = trackRef.current;
    if (!track) return;
    let best = 0, bestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const dist = Math.abs(el.offsetLeft - track.offsetLeft - track.scrollLeft);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    setIndex(best);
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Popular packages"
    >
      <div
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={(e) => {
          if (!finePointer()) return; // touch uses native snap scroll
          drag.current = { startX: e.clientX, startScroll: trackRef.current?.scrollLeft ?? 0, active: true };
        }}
        onPointerMove={(e) => {
          if (!drag.current.active || !trackRef.current) return;
          trackRef.current.scrollLeft = drag.current.startScroll - (e.clientX - drag.current.startX);
        }}
        onPointerUp={() => { drag.current.active = false; }}
        onPointerLeave={() => { drag.current.active = false; }}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-5 pb-4 pt-2 sm:mx-0 sm:px-1"
      >
        {packages.map((pkg, i) => (
          <div
            key={pkg.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${packages.length}: ${pkg.title}`}
            className="w-[86%] shrink-0 snap-start min-[480px]:w-[62%] md:w-[46%] lg:w-[38%]"
          >
            <PackageCard pkg={pkg} index={0} />
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-4">
        <div className="flex gap-2">
          <button
            onClick={() => goTo(index - 1)}
            aria-label="Previous package"
            className="icon-btn"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() => goTo(index + 1)}
            aria-label="Next package"
            className="icon-btn"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        <div className="flex gap-1.5" role="tablist" aria-label="Choose package slide">
          {packages.map((pkg, i) => (
            <button
              key={pkg.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to ${pkg.title}`}
              onClick={() => goTo(i)}
              className={`flex h-11 items-center rounded-[6px] px-1 ${i === index ? "w-9" : "w-5"}`}
            >
              <span className={`block h-1.5 w-full rounded-[3px] transition-colors ${i === index ? "bg-accent" : "bg-muted/40"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
