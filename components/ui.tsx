"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, MapPin, Clock, Building2, ShoppingBag, Palmtree,
  Landmark, Sparkles, Leaf, Mountain, HeartHandshake, ChevronRight,
} from "lucide-react";
import { formatAed, PRICE_BASIS, type TourPackage, type Destination, type Activity } from "@/lib/data";
import { TiltTile } from "./materials";

export const EASE = [0.22, 1, 0.36, 1] as const;

/* Highlight icon set shared by destination showcase cards */
const HIGHLIGHT_ICONS: Record<string, typeof Building2> = {
  landmark: Building2,
  shopping: ShoppingBag,
  beach: Palmtree,
  culture: Landmark,
  sparkles: Sparkles,
  city: Building2,
  nature: Leaf,
  heritage: Landmark,
  mountain: Mountain,
  heart: HeartHandshake,
};

export function HighlightIcon({ icon, size = 20 }: { icon: string; size?: number }) {
  const Icon = HIGHLIGHT_ICONS[icon] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.7} aria-hidden />;
}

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
      <p className={`flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-accent-strong ${align === "center" ? "justify-center" : ""}`}>
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
        {title} {accent && <em className="text-gradient">{accent}</em>}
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
      <span className={`font-display text-2xl font-semibold ${light ? "text-white" : "text-ink"}`}>{formatAed(price)}</span>
      {was && (
        <span className={`text-sm line-through ${light ? "text-white/60" : "text-muted"}`}>{formatAed(was)}</span>
      )}
    </span>
  );
}

/**
 * Concept photographic package card: full-bleed photo, duration badge,
 * title/description over the gradient, From price + green arrow button.
 * Comparison facts and the price-basis line stay on the card (audit).
 */
export function PackageCard({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
     <TiltTile label="View">
      <article className="emerald-edge group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[1.75rem] text-white">
        <Image src={pkg.image} alt={pkg.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/95 via-[#04120b]/35 to-[#04120b]/10" aria-hidden />
        <span className="glass-dark absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white">
          <Clock size={13} className="text-[#2fe673]" /> {pkg.durationBadge}
        </span>
        {pkg.wasPriceAed && (
          <span className="absolute right-4 top-4 rounded-full bg-[#2fe673] px-3 py-1.5 text-xs font-bold text-[#04240f]">
            Save {formatAed(pkg.wasPriceAed - pkg.priceAed)}
          </span>
        )}
        <div className="relative mt-auto flex flex-col p-6">
          <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-white/75">
            <MapPin size={13} className="text-[#2fe673]" /> {pkg.city}
          </p>
          <h3 className="mt-2 font-display text-[1.7rem] font-semibold leading-tight">{pkg.displayTitle}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-white/85">{pkg.displaySummary}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-white/15 pt-4 text-[11px]">
            {([
              ["Duration", pkg.comparison.duration],
              ["Flight", pkg.comparison.flight],
              ["Hotel", pkg.comparison.hotel],
            ] as const).map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="font-bold uppercase tracking-wider text-white/60">{label}</dt>
                <dd className="mt-1 leading-snug text-white/90">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-white/65">{PRICE_BASIS}</p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0"><PriceTag price={pkg.priceAed} was={pkg.wasPriceAed} light /></div>
            <Link
              href={`/packages/${pkg.slug}`}
              aria-label={`View ${pkg.displayTitle} package`}
              className="liquid-glass liquid-green grid h-12 w-12 shrink-0 place-items-center rounded-full"
            >
              <ArrowRight size={19} />
            </Link>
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
        className={`zoom-img emerald-edge group relative block overflow-hidden rounded-[1.75rem] ${tall ? "aspect-[3/4]" : "aspect-[4/3]"}`}
      >
        <Image src={dest.image} alt={dest.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/90 via-[#04120b]/20 to-transparent" aria-hidden />
        <span className="glass-dark absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-white transition-all duration-500 group-hover:rotate-45">
          <ArrowUpRight size={18} />
        </span>
        <span className="absolute inset-x-0 bottom-0 p-6 text-white">
          <span className="text-xs font-bold uppercase tracking-[0.24em] text-[#2fe673]">{dest.city}</span>
          <h3 className="mt-1 font-display text-3xl font-semibold">{dest.country}</h3>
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
      <article className="emerald-edge group relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[1.75rem] text-white">
        <Image src={activity.image} alt={activity.imageAlt} fill quality={85} sizes="(max-width:768px) 100vw, 50vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />
        <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/95 via-[#04120b]/35 to-[#04120b]/10" aria-hidden />
        <span className="glass-dark absolute left-4 top-4 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white">
          <MapPin size={13} className="text-[#2fe673]" /> {activity.city}
        </span>
        <div className="relative mt-auto flex flex-col p-6">
          <h3 className="font-display text-[1.7rem] font-semibold leading-tight">{activity.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-white/85">{activity.blurb}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/15 pt-4 text-[11px] sm:grid-cols-4">
            {activity.details.map((d) => (
              <div key={d.label} className="min-w-0">
                <dt className="font-bold uppercase tracking-wider text-white/60">{d.label}</dt>
                <dd className="mt-1 leading-snug text-white/90">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-white/65">{PRICE_BASIS}</p>
          <div className="mt-3 flex items-end justify-between gap-3">
            <div className="min-w-0"><PriceTag price={activity.priceAed} light /></div>
            <Link
              href={`/contact?activity=${activity.slug}`}
              className="liquid-glass liquid-green flex min-h-[44px] shrink-0 items-center whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Enquire
            </Link>
          </div>
        </div>
      </article>
     </TiltTile>
    </Reveal>
  );
}

/* Cinematic page hero for inner pages (concept: breadcrumb, big sans
   headline with emerald italic accent, charcoal gradient into the page) */
export function PageHero({
  eyebrow, title, accent, text, image, imageAlt, breadcrumb,
}: {
  eyebrow: string; title: string; accent?: string; text?: string;
  image: string; imageAlt: string; breadcrumb?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority quality={90} sizes="100vw" className="kenburns object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/70 via-transparent to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </div>
      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-40 sm:pt-48">
        {breadcrumb ? (
          <motion.nav
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm font-medium text-white/85"
          >
            <Link href="/" className="transition-colors hover:text-[#2fe673]">Home</Link>
            <ChevronRight size={15} className="text-white/60" aria-hidden />
            <span aria-current="page" className="text-white">{breadcrumb}</span>
          </motion.nav>
        ) : (
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
            className="text-xs font-bold uppercase tracking-[0.32em] text-[#2fe673]"
          >
            {eyebrow}
          </motion.p>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
          className="mt-4 max-w-3xl font-display text-5xl font-semibold leading-[1.02] text-white sm:text-6xl"
        >
          {title} {accent && <em className="text-[#2fe673]">{accent}</em>}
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
