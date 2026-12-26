"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin, Clock } from "lucide-react";
import { formatAed, PRICE_BASIS, type TourPackage, type Destination, type Activity } from "@/lib/data";
import { TiltTile } from "./materials";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Scroll reveal wrapper (stagger via `delay`) */
export function Reveal({
  children, delay = 0, y = 28, className,
}: {
  children: React.ReactNode; delay?: number; y?: number; className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  eyebrow, title, accent, text, align = "left",
}: {
  eyebrow: string; title: string; accent?: string; text?: string; align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.28em] text-accent-strong">
        <span className="h-px w-10 bg-accent" aria-hidden /> {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
        {title} {accent && <em className="text-gradient not-italic">{accent}</em>}
      </h2>
      {text && <p className="mt-4 leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

/* Animated counter for honest stats */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setDisplay(value); return; }
    const start = performance.now();
    const duration = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value, reduce]);

  return (
    <span ref={ref}>
      {display.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export function PriceTag({ price, was, light = false }: { price: number; was?: number; light?: boolean }) {
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
      <span className={`text-xs font-semibold uppercase tracking-wider ${light ? "text-white/70" : "text-muted"}`}>from</span>
      <span className={`font-display text-2xl ${light ? "text-white" : "text-ink"}`}>{formatAed(price)}</span>
      {was && (
        <span className={`text-sm line-through ${light ? "text-white/60" : "text-muted"}`}>{formatAed(was)}</span>
      )}
    </span>
  );
}

export function PackageCard({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
     <TiltTile label="View">
      <article className="lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface">
        <Link href={`/packages/${pkg.slug}`} className="zoom-img relative block aspect-[16/10] shrink-0 overflow-hidden">
          <Image src={pkg.image} alt={pkg.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover" />
          <span className="glass-dark absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white">
            <MapPin size={13} /> {pkg.city}
          </span>
          <span className="glass-dark absolute right-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white">
            <Clock size={13} /> {pkg.durationLabel}
          </span>
          {pkg.wasPriceAed && (
            <span className="absolute bottom-4 left-4 rounded-full bg-accent px-3 py-1.5 text-xs font-bold text-white">
              Save {formatAed(pkg.wasPriceAed - pkg.priceAed)}
            </span>
          )}
        </Link>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl text-ink">{pkg.title}</h3>
          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted">{pkg.summary}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 text-xs">
            {([
              ["Duration", pkg.comparison.duration],
              ["Flight", pkg.comparison.flight],
              ["Hotel", pkg.comparison.hotel],
            ] as const).map(([label, value]) => (
              <div key={label}>
                <dt className="font-bold uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1 leading-snug text-ink">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-5">
            <p className="text-xs leading-relaxed text-muted">{PRICE_BASIS}</p>
            <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-4">
            <div className="min-w-0"><PriceTag price={pkg.priceAed} was={pkg.wasPriceAed} /></div>
            <Link
              href={`/packages/${pkg.slug}`}
              className="liquid-glass group/btn flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-accent-soft px-4 py-2.5 text-sm font-semibold text-accent-strong hover:text-accent-strong"
            >
              View trip
              <ArrowRight size={15} className="transition-transform group-hover/btn:translate-x-0.5" />
            </Link>
            </div>
          </div>
        </div>
      </article>
     </TiltTile>
    </Reveal>
  );
}

export function DestinationCard({ dest, index = 0, tall = false }: { dest: Destination; index?: number; tall?: boolean }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
     <TiltTile label="Explore">
      <Link
        href={`/destinations/${dest.slug}`}
        className={`zoom-img group relative block overflow-hidden rounded-[1.75rem] ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
      >
        <Image src={dest.image} alt={dest.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" aria-hidden />
        <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/15 text-white backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-accent">
          <ArrowUpRight size={18} />
        </span>
        <span className="absolute inset-x-0 bottom-0 p-6 text-white">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-white/75">{dest.city}</span>
          <h3 className="mt-1 font-display text-3xl">{dest.country}</h3>
          <span className="mt-1 block max-w-sm text-sm text-white/85">{dest.headline}</span>
        </span>
      </Link>
     </TiltTile>
    </Reveal>
  );
}

export function ActivityCard({ activity, index = 0 }: { activity: Activity; index?: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
     <TiltTile label="Enquire">
      <article className="lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface">
        <div className="zoom-img relative aspect-[16/9] shrink-0 overflow-hidden">
          <Image src={activity.image} alt={activity.imageAlt} fill quality={85} sizes="(max-width:768px) 100vw, 50vw" className="object-cover" />
          <span className="glass-dark absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white">
            <MapPin size={13} /> {activity.city}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-2xl text-ink">{activity.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{activity.blurb}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs sm:grid-cols-4">
            {activity.details.map((d) => (
              <div key={d.label}>
                <dt className="font-bold uppercase tracking-wider text-muted">{d.label}</dt>
                <dd className="mt-1 leading-snug text-ink">{d.value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-auto pt-5">
            <p className="text-xs leading-relaxed text-muted">{PRICE_BASIS}</p>
            <div className="mt-3 flex items-end justify-between gap-3 border-t border-line pt-4">
              <div className="min-w-0"><PriceTag price={activity.priceAed} /></div>
              <Link
                href={`/contact?activity=${activity.slug}`}
                className="liquid-glass flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full bg-accent-soft px-4 py-2.5 text-sm font-semibold text-accent-strong"
              >
                Enquire
              </Link>
            </div>
          </div>
        </div>
      </article>
     </TiltTile>
    </Reveal>
  );
}

/* Page hero for inner pages */
export function PageHero({
  eyebrow, title, accent, text, image, imageAlt,
}: {
  eyebrow: string; title: string; accent?: string; text?: string; image: string; imageAlt: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority quality={90} sizes="100vw" className="kenburns object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-40 sm:pt-48">
        <motion.p
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-white/85"
        >
          <span className="h-px w-10 bg-accent" aria-hidden /> {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
          className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] text-white sm:text-6xl"
        >
          {title} {accent && <em className="text-white/90">{accent}</em>}
        </motion.h1>
        {text && (
          <motion.p
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            className="mt-5 max-w-xl leading-relaxed text-white/85"
          >
            {text}
          </motion.p>
        )}
      </div>
    </section>
  );
}
