"use client";

/**
 * Shared UI primitives — restrained professional system (2026-12-29).
 * Cards are interactive tiles: static elevated surface, hover
 * translateY(-4px) + subtle shadow + 1px border shift toward accent,
 * image scale ≤1.03, subtle 3D tilt ≤5° (see tilt.tsx). No glass on cards, no neon.
 * Reveal is CSS scroll-driven (see .reveal in globals.css) with
 * content visible by default in unsupported browsers.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowUpRight, MapPin, Clock, Building2, ShoppingBag, Palmtree,
  Landmark, Sparkles, Leaf, Mountain, HeartHandshake, ChevronRight,
} from "lucide-react";
import { formatAed, PRICE_BASIS, type TourPackage, type Destination, type Activity } from "@/lib/data";
import { Tilt } from "./tilt";

export const EASE = [0.22, 1, 0.36, 1] as const;

const HIGHLIGHT_ICONS: Record<string, typeof Building2> = {
  landmark: Building2, shopping: ShoppingBag, beach: Palmtree,
  culture: Landmark, sparkles: Sparkles, city: Building2,
  nature: Leaf, heritage: Landmark, mountain: Mountain, heart: HeartHandshake,
};

export function HighlightIcon({ icon, size = 20 }: { icon: string; size?: number }) {
  const Icon = HIGHLIGHT_ICONS[icon] ?? Sparkles;
  return <Icon size={size} strokeWidth={1.7} aria-hidden />;
}

/* Scroll reveal wrapper — CSS view() timeline, stagger ≤80ms steps */
export function Reveal({
  children, delay = 0, className,
}: {
  children: React.ReactNode; delay?: number; y?: number; className?: string;
}) {
  const stagger = Math.min(3, Math.round(delay / 0.08));
  return (
    <div className={`reveal ${className ?? ""}`} data-stagger={stagger || undefined}>
      {children}
    </div>
  );
}

export function SectionHeading({
  eyebrow, title, accent, text, align = "left",
}: {
  eyebrow: string; title: string; accent?: string; text?: string; align?: "left" | "center";
}) {
  return (
    <Reveal className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
        {title} {accent && <span>{accent}</span>}
      </h2>
      {text && <p className="mt-3 leading-relaxed text-muted">{text}</p>}
    </Reveal>
  );
}

/* Animated counter for honest stats (rests at final value if reduced) */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min(1, (now - start) / 900);
          setDisplay(Math.round(value * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setDisplay(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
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
      <span className={`text-xs font-medium uppercase tracking-wider ${light ? "text-white/70" : "text-muted"}`}>from</span>
      <span className={`font-mono text-xl font-semibold ${light ? "text-white" : "text-ink"}`}>{formatAed(price)}</span>
      {was && <span className={`font-mono text-sm line-through ${light ? "text-white/60" : "text-muted"}`}>{formatAed(was)}</span>}
    </span>
  );
}

/** Package tile: photographic top, elevated body, mono price, accent CTA. */
export function PackageCard({ pkg, index = 0 }: { pkg: TourPackage; index?: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
     <Tilt>
      <article className="tile group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image src={pkg.image} alt={pkg.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="tile-img object-cover" />
          <span className="tag absolute left-3 top-3">
            <Clock size={13} aria-hidden /> {pkg.durationBadge}
          </span>
          {pkg.wasPriceAed && (
            <span className="tag absolute right-3 top-3">Save {formatAed(pkg.wasPriceAed - pkg.priceAed)}</span>
          )}
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            <MapPin size={13} className="text-accent" aria-hidden /> {pkg.city}
          </p>
          <h3 className="mt-2 font-display text-[1.35rem] font-bold leading-snug text-ink">{pkg.displayTitle}</h3>
          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted">{pkg.displaySummary}</p>
          <dl className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-[11px]">
            {([
              ["Duration", pkg.comparison.duration],
              ["Flight", pkg.comparison.flight],
              ["Hotel", pkg.comparison.hotel],
            ] as const).map(([label, value]) => (
              <div key={label} className="min-w-0">
                <dt className="font-semibold uppercase tracking-wider text-muted">{label}</dt>
                <dd className="mt-1 leading-snug text-secondary">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">{PRICE_BASIS}</p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <PriceTag price={pkg.priceAed} was={pkg.wasPriceAed} />
            <Link href={`/packages/${pkg.slug}`} aria-label={`View ${pkg.displayTitle} package`} className="btn-primary shrink-0 !px-4">
              View <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </div>
      </article>
     </Tilt>
    </Reveal>
  );
}

export function DestinationCard({ dest, index = 0, tall = false }: { dest: Destination; index?: number; tall?: boolean }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
     <Tilt>
      <Link href={`/destinations/${dest.slug}`} className="tile group flex h-full flex-col overflow-hidden">
        <span className={`relative block overflow-hidden ${tall ? "aspect-[4/3]" : "aspect-[16/10]"}`}>
          <Image src={dest.image} alt={dest.imageAlt} fill quality={85} sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw" className="tile-img object-cover" />
          <span className="tag absolute right-3 top-3" aria-hidden><ArrowUpRight size={14} /></span>
        </span>
        <span className="block p-5 sm:p-6">
          <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">{dest.city}</span>
          <h3 className="mt-1 font-display text-2xl font-bold text-ink">{dest.country}</h3>
          <span className="mt-1 block text-sm leading-relaxed text-muted">{dest.headline}</span>
        </span>
      </Link>
     </Tilt>
    </Reveal>
  );
}

export function ActivityCard({ activity, index = 0 }: { activity: Activity; index?: number }) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
     <Tilt>
      <article className="tile group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/9] overflow-hidden">
          <Image src={activity.image} alt={activity.imageAlt} fill quality={85} sizes="(max-width:768px) 100vw, 50vw" className="tile-img object-cover" />
          <span className="tag absolute left-3 top-3">
            <MapPin size={13} aria-hidden /> {activity.city}
          </span>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-[1.35rem] font-bold leading-snug text-ink">{activity.title}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{activity.blurb}</p>
          <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-line pt-4 text-[11px] sm:grid-cols-4">
            {activity.details.map((d) => (
              <div key={d.label} className="min-w-0">
                <dt className="font-semibold uppercase tracking-wider text-muted">{d.label}</dt>
                <dd className="mt-1 leading-snug text-secondary">{d.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 text-[11px] leading-relaxed text-muted">{PRICE_BASIS}</p>
          <div className="mt-auto flex items-end justify-between gap-3 pt-4">
            <PriceTag price={activity.priceAed} />
            <Link href={`/contact?activity=${activity.slug}`} className="btn-primary shrink-0 !px-4">
              Enquire
            </Link>
          </div>
        </div>
      </article>
     </Tilt>
    </Reveal>
  );
}

/* Inner-page hero: full-bleed image, scrim protects text, restrained type */
export function PageHero({
  eyebrow, title, accent, text, image, imageAlt, breadcrumb,
}: {
  eyebrow: string; title: string; accent?: string; text?: string;
  image: string; imageAlt: string; breadcrumb?: string;
}) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image src={image} alt={imageAlt} fill priority quality={90} sizes="100vw" className="hero-parallax object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--hero-scrim)" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1215]/70 via-[#0f1215]/25 to-transparent" aria-hidden />
      </div>
      <div className="container-x relative pb-16 pt-16 sm:pb-20 sm:pt-20">
        {breadcrumb ? (
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-white/85">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <ChevronRight size={15} className="text-white/60" aria-hidden />
            <span aria-current="page" className="text-white">{breadcrumb}</span>
          </nav>
        ) : (
          <p className="eyebrow !text-white/85">{eyebrow}</p>
        )}
        <h1 className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
          {title} {accent && <span>{accent}</span>}
        </h1>
        {text && <p className="mt-4 max-w-xl leading-relaxed text-white/90">{text}</p>}
      </div>
    </section>
  );
}
