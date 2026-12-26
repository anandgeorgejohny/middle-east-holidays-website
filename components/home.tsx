"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Compass, MapPin,
  Plane, Search, ShieldCheck, Sparkles, Users, Wallet, BadgeCheck, Clock3, Globe2,
} from "lucide-react";
import { destinations, packages, formatAed, faqs, HERO_VIDEO } from "@/lib/data";
import { EASE, Reveal, SectionHeading, PriceTag } from "./ui";
import { Magnetic } from "./materials";

/* Hero slides = the 3 signature destinations + their package */
const slides = destinations.map((d) => ({
  dest: d,
  pkg: packages.find((p) => p.destinationSlug === d.slug)!,
}));

export function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 120]);
  const slide = slides[active];

  useEffect(() => {
    if (paused || reduce) return;
    // Dubai slide carries the 11s looping video — give it a full loop.
    const delay = slides[active].dest.slug === "dubai" ? 12000 : 6000;
    const t = setTimeout(() => setActive((a) => (a + 1) % slides.length), delay);
    return () => clearTimeout(t);
  }, [paused, reduce, active]);

  return (
    <section
      className="relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured destinations"
    >
      {/* Cinematic crossfading backdrop */}
      <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
        <AnimatePresence mode="popLayout">
          <motion.div
            key={slide.dest.slug}
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.4, ease: EASE }}
            className="absolute inset-0"
          >
            <Image
              src={slide.dest.image}
              alt={slide.dest.imageAlt}
              fill priority={slide.dest.slug === "dubai"} quality={90} sizes="100vw"
              className="kenburns object-cover"
            />
            {slide.dest.slug === "dubai" && <HeroVideo />}
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/40 to-transparent" />
      </motion.div>

      <div className="relative mx-auto max-w-7xl px-5 pb-14 pt-32 sm:pb-16 sm:pt-44">
        <motion.p
          initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
          className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.32em] text-white/85"
        >
          <span className="h-px w-10 bg-accent" aria-hidden />
          Travel · Explore · Experience · Since 1996
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
          className="mt-5 max-w-3xl font-display text-[2.55rem] leading-[1.04] text-white min-[400px]:text-5xl sm:text-7xl"
        >
          Find your special
          <br />
          tour <em className="text-accent" style={{ color: "#5ee59a" }}>today.</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
          className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg"
        >
          Dubai&apos;s destination experts since 1996 — signature journeys to
          Azerbaijan, Georgia and the Emirates, planned by people who live the region.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
          className="mt-8 flex flex-wrap items-center gap-3"
        >
          <Magnetic>
            <Link href="/packages" className="liquid-glass liquid-green group flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3.5 font-semibold">
              Explore packages
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Magnetic>
          <Magnetic>
            <Link href="/destinations" className="liquid-glass liquid-clear flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3.5 font-semibold">
              <Compass size={18} /> Discover destinations
            </Link>
          </Magnetic>
        </motion.div>

        {/* Floating glass destination card */}
        <div className="pointer-events-none absolute right-5 top-44 hidden xl:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.dest.slug}
              initial={{ opacity: 0, y: 24, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              exit={{ opacity: 0, y: -16, rotate: -2 }}
              transition={{ duration: 0.7, ease: EASE }}
              className="glass-dark floaty pointer-events-auto w-72 rounded-3xl p-5 text-white"
            >
              <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.22em] text-white/70">
                <MapPin size={13} /> {slide.dest.city}
              </p>
              <p className="mt-2 font-display text-2xl leading-tight">{slide.dest.headline}</p>
              <div className="mt-4 flex items-end justify-between border-t border-white/20 pt-4">
                <PriceTag price={slide.pkg.priceAed} was={slide.pkg.wasPriceAed} light />
              </div>
              <Link href={`/packages/${slide.pkg.slug}`} className="mt-4 flex items-center justify-center gap-1.5 rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-neutral-900 transition-transform hover:scale-[1.03] active:scale-95">
                View this trip <ArrowUpRight size={15} />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Glass search bar */}
        <motion.div
          initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
          className="mt-12"
        >
          <SearchBar />
        </motion.div>

        {/* Destination thumbnail strip (switches the hero) */}
        <div className="no-scrollbar -mx-5 mt-8 flex snap-x snap-mandatory items-center gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0" role="tablist" aria-label="Choose destination">
          {slides.map((s, i) => (
            <button
              key={s.dest.slug}
              role="tab"
              aria-selected={i === active}
              onClick={() => setActive(i)}
              className={`group relative shrink-0 snap-start overflow-hidden rounded-2xl text-left transition-all duration-500 ${
                i === active ? "ring-2 ring-accent ring-offset-2 ring-offset-transparent" : "opacity-80 hover:opacity-100"
              }`}
            >
              <span className="relative block h-20 w-32 min-[400px]:w-36 sm:h-24 sm:w-44">
                <Image src={s.dest.image} alt={s.dest.imageAlt} fill quality={80} sizes="(max-width:640px) 288px, 352px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <span className="absolute bottom-2 left-3 text-white">
                  <span className="block font-display text-lg leading-none">{s.dest.country}</span>
                  <span className="text-xs text-white/80">from {formatAed(s.pkg.priceAed)}</span>
                </span>
              </span>
            </button>
          ))}
          <div className="ml-1 hidden items-center gap-4 text-sm font-medium text-white/85 md:flex">
            <span className="flex items-center gap-1.5"><ShieldCheck size={16} className="text-accent" style={{ color: "#5ee59a" }} /> Travellers security</span>
            <span className="flex items-center gap-1.5"><Clock3 size={16} style={{ color: "#5ee59a" }} /> 24/7 support</span>
            <span className="flex items-center gap-1.5"><Globe2 size={16} style={{ color: "#5ee59a" }} /> 10 branches</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Working search: filters packages / prefills the enquiry */
export function SearchBar() {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [budget, setBudget] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination) params.set("destination", destination);
    if (budget) params.set("maxPrice", budget);
    if (date) params.set("date", date);
    params.set("travellers", travellers);
    router.push(`/packages?${params.toString()}`);
  }

  const field =
    "flex min-h-[52px] min-w-0 flex-1 items-center gap-3 rounded-2xl px-4 py-3 transition-colors hover:bg-accent-soft/60 focus-within:bg-accent-soft/60";
  const label = "block text-[11px] font-bold uppercase tracking-[0.18em] text-muted";
  const input = "w-full min-w-0 bg-transparent text-base font-semibold text-ink focus:outline-none md:text-sm";

  return (
    <div data-cta-hide>
    <form onSubmit={submit} className="glass flex flex-col gap-1 rounded-[1.75rem] p-2 md:flex-row md:items-center md:rounded-full" aria-label="Search journeys">
      <label className={field}>
        <Plane size={19} className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1">
          <span className={label}>Destination</span>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Destination">
            <option value="">Where to go?</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>{d.country} — {d.city}</option>
            ))}
          </select>
        </span>
      </label>
      <span className="hidden h-10 w-px bg-line md:block" aria-hidden />
      <label className={field}>
        <CalendarDays size={19} className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1">
          <span className={label}>Date (preference)</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} aria-label="Preferred travel date" />
        </span>
      </label>
      <span className="hidden h-10 w-px bg-line md:block" aria-hidden />
      <label className={field}>
        <Users size={19} className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1">
          <span className={label}>Travellers (preference)</span>
          <select value={travellers} onChange={(e) => setTravellers(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Preferred number of travellers">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "traveller" : "travellers"}</option>
            ))}
            <option value="7">7+ group</option>
          </select>
        </span>
      </label>
      <span className="hidden h-10 w-px bg-line md:block" aria-hidden />
      <label className={field}>
        <Wallet size={19} className="shrink-0 text-accent" />
        <span className="min-w-0 flex-1">
          <span className={label}>Budget</span>
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Budget">
            <option value="">Any budget</option>
            <option value="700">Up to 700 AED</option>
            <option value="1100">Up to 1,100 AED</option>
            <option value="1200">Up to 1,200 AED</option>
          </select>
        </span>
      </label>
      <button type="submit" className="flex min-h-[52px] shrink-0 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 font-semibold transition-transform duration-300 hover:scale-[1.03] active:scale-95" style={{ color: "var(--bg)", background: "var(--ink)" }}>
        <Search size={18} /> Search journeys
      </button>
    </form>
    <p className="mt-3 text-center text-xs font-medium text-white/90 [text-shadow:0_1px_8px_rgba(0,0,0,0.55)]">
      Date and travellers are preferences — availability is confirmed on enquiry, not live-filtered here.
    </p>
    </div>
  );
}

/* Interactive destination explorer */
export function DestinationExplorer() {
  const [active, setActive] = useState(0);
  const slide = slides[active];
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.35fr]">
      <div className="flex flex-col gap-3" role="tablist" aria-label="Signature destinations">
        {slides.map((s, i) => (
          <button
            key={s.dest.slug}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            onMouseEnter={() => setActive(i)}
            className={`group relative overflow-hidden rounded-3xl border p-6 text-left transition-all duration-500 ${
              i === active ? "border-accent bg-surface shadow-xl" : "border-line bg-surface/60 hover:bg-surface"
            }`}
          >
            <span className="flex items-start justify-between gap-4">
              <span>
                <span className="text-xs font-bold uppercase tracking-[0.24em] text-muted">{s.dest.city}</span>
                <span className="mt-1 block font-display text-3xl text-ink">{s.dest.country}</span>
              </span>
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full transition-all duration-500 ${i === active ? "rotate-45 bg-accent text-white" : "bg-accent-soft text-accent-strong"}`}>
                <ArrowUpRight size={19} />
              </span>
            </span>
            <AnimatePresence initial={false}>
              {i === active && (
                <motion.span
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.55, ease: EASE }}
                  className="block overflow-hidden"
                >
                  <span className="mt-3 block text-sm leading-relaxed text-muted">{s.dest.blurb}</span>
                  <span className="mt-4 flex items-center justify-between">
                    <PriceTag price={s.pkg.priceAed} was={s.pkg.wasPriceAed} />
                    <Link href={`/destinations/${s.dest.slug}`} className="flex items-center gap-1 text-sm font-semibold text-accent-strong hover:underline">
                      Explore <ArrowRight size={15} />
                    </Link>
                  </span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        ))}
      </div>

      <div data-cursor="Explore" className="zoom-img tile-spotlight relative min-h-[420px] overflow-hidden rounded-[2rem]">
        <AnimatePresence mode="popLayout">
          <motion.div
            key={slide.dest.slug}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1, ease: EASE }}
            className="absolute inset-0"
          >
            <Image src={slide.dest.image} alt={slide.dest.imageAlt} fill quality={90} sizes="(max-width:1024px) 100vw, 55vw" className="object-cover" />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-7 text-white">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.26em] text-white/75">{slide.dest.city}</p>
            <p className="mt-1 max-w-md font-display text-3xl leading-tight sm:text-4xl">{slide.dest.headline}</p>
          </div>
          <Link href={`/packages/${slide.pkg.slug}`} className="glass-dark flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95">
            {slide.pkg.title} · from {formatAed(slide.pkg.priceAed)} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* Marquee strip */
export function Marquee() {
  const items = [
    "Azerbaijan · Baku", "Dubai & Abu Dhabi", "Georgia · Tbilisi", "Since 1996",
    "24/7 Support", "10 Branches", "Solo · Family · Group", "Packages from 666 AED",
  ];
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y border-line bg-base2 py-5" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl text-ink/80">
            {item} <Sparkles size={16} className="text-accent" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* FAQ accordion */
export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading eyebrow="Good to know" title="Questions," accent="answered honestly." align="center" />
      <div className="mt-10 space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.q} delay={i * 0.06}>
              <div className={`neu overflow-hidden rounded-3xl transition-colors duration-500 ${isOpen ? "neu-pressed" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg text-ink">{faq.q}</span>
                  <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.4, ease: EASE }} className="shrink-0 text-accent">
                    <ChevronDown size={20} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <p className="px-6 pb-6 leading-relaxed text-muted">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

export function TrustRow() {
  const items = [
    { icon: ShieldCheck, title: "Travellers security", text: "Angel team guiding you, wherever you are" },
    { icon: Clock3, title: "24/7 support", text: "Real help at any hour, any day" },
    { icon: BadgeCheck, title: "Since 1996", text: "A leading UAE destination management company" },
    { icon: Globe2, title: "10 branches", text: "Dubai HQ plus India, Sri Lanka & Philippines" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.1}>
          <div className="lift neu flex h-full items-start gap-4 rounded-3xl p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-strong">
              <item.icon size={22} />
            </span>
            <span>
              <span className="block font-display text-lg text-ink">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * Looping Dubai hero background video (Pexels 14918326, see lib/data.ts).
 * Mobile-first load strategy:
 *  - <=768px screens download ONLY the 720p file (4.4MB) via the media
 *    attribute on <source>; desktop gets 1080p (8.5MB).
 *  - prefers-reduced-motion, Save-Data, or 2g/3g connections: no video
 *    at all — the HQ poster image underneath stays as the hero.
 *  - Pauses when scrolled off-screen or the tab is hidden; fades in
 *    smoothly once it can play. Decorative: aria-hidden, no controls.
 */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slow = conn?.effectiveType
      ? ["slow-2g", "2g", "3g"].includes(conn.effectiveType)
      : false;
    if (reduce || conn?.saveData || slow) setEnabled(false);
  }, [reduce]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !enabled) return;
    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) video.play().catch(() => {});
      else video.pause();
    };
    const io = new IntersectionObserver(
      ([entry]) => { onScreen = entry.isIntersecting; sync(); },
      { threshold: 0.05 }
    );
    io.observe(video);
    document.addEventListener("visibilitychange", sync);
    sync();
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <video
      ref={ref}
      aria-hidden="true"
      tabIndex={-1}
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      poster={HERO_VIDEO.poster}
      onCanPlay={() => setReady(true)}
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1600ms] ease-out ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <source src={HERO_VIDEO.mobile} media="(max-width: 768px)" type="video/mp4" />
      <source src={HERO_VIDEO.desktop} type="video/mp4" />
    </video>
  );
}
