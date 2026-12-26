"use client";

/**
 * Animated packages carousel: drag (desktop) / swipe snap-scroll with
 * next-card peek (mobile), autoplay that pauses on hover/touch/focus,
 * spring progress bar, dots and 44px prev/next controls.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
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
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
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

  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => goTo(index + 1), 4500);
    return () => clearInterval(t);
  }, [paused, reduce, index, goTo]);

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
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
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
            className="glass grid h-11 w-11 place-items-center rounded-full text-ink transition-transform hover:scale-105 active:scale-90"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            onClick={() => goTo(index + 1)}
            aria-label="Next package"
            className="liquid-glass liquid-green grid h-11 w-11 place-items-center rounded-full transition-transform active:scale-90"
          >
            <ArrowRight size={18} />
          </button>
        </div>
        {/* progress */}
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
          <motion.div
            className="h-full rounded-full bg-accent"
            animate={{ width: `${((index + 1) / packages.length) * 100}%` }}
            transition={{ type: "spring", stiffness: 160, damping: 26 }}
          />
        </div>
        <div className="flex gap-1.5" role="tablist" aria-label="Choose package slide">
          {packages.map((pkg, i) => (
            <button
              key={pkg.slug}
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to ${pkg.title}`}
              onClick={() => goTo(i)}
              className={`h-11 rounded-full px-1 transition-all ${i === index ? "w-8" : "w-4"}`}
            >
              <span className={`block h-2 rounded-full transition-colors ${i === index ? "bg-accent" : "bg-muted/40"}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
