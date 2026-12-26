"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight, ArrowLeft, CalendarDays, ChevronDown, Gem, Headphones, Play,
  Plane, Search, ShieldCheck, Sparkles, Tag, Users, X,
} from "lucide-react";
import {
  destinations, packages, formatAed, faqs, HERO_VIDEO, IMAGES,
  showcaseDestinations, honestStats, PRICE_BASIS,
} from "@/lib/data";
import { EASE, Reveal, SectionHeading, Counter, HighlightIcon } from "./ui";
import { Magnetic } from "./materials";

/* ------------------------------------------------------------------ */
/* Hero — cinematic Dubai video, concept headline, glass search bar   */
/* overlapping the hero's bottom edge.                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  const [watching, setWatching] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, reduce ? 0 : 110]);

  useEffect(() => {
    if (!watching) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setWatching(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [watching]);

  return (
    <>
      <section className="relative" aria-label="Discover the Middle East">
        <div className="absolute inset-0 overflow-hidden">
          <motion.div className="absolute inset-0" style={{ y: parallaxY }}>
            <Image
              src={IMAGES.dubaiFountain}
              alt="Dubai Fountain and Burj Khalifa at night"
              fill priority quality={90} sizes="100vw"
              className="kenburns object-cover"
            />
            <HeroVideo />
          </motion.div>
          <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/75 via-[#04120b]/25 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[var(--bg)] via-[var(--bg)]/35 to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-32 pt-36 sm:pt-44">
          <motion.p
            initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
            className="text-xs font-bold uppercase tracking-[0.38em] text-white/90"
          >
            Travel <span className="text-[#2fe673]">·</span> Explore <span className="text-[#2fe673]">·</span> Experience
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="mt-5 font-display text-[2.9rem] font-semibold leading-[1.02] text-white min-[400px]:text-6xl sm:text-7xl lg:text-[5.4rem]"
          >
            Discover the
            <span className="block italic text-[#2fe673]">Middle East</span>
            Like Never Before
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/88 sm:text-lg"
          >
            Extraordinary destinations, curated tours and unforgettable
            experiences across the region.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.3, ease: EASE }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link href="/destinations" className="liquid-glass liquid-green group flex min-h-[54px] items-center gap-2 rounded-full px-7 py-3.5 font-bold">
                Explore Destinations
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Magnetic>
              <button
                onClick={() => setWatching(true)}
                className="group flex min-h-[54px] items-center gap-3 font-semibold text-white"
                aria-haspopup="dialog"
              >
                <span className="glass-dark grid h-[54px] w-[54px] place-items-center rounded-full transition-transform duration-300 group-hover:scale-110">
                  <Play size={19} className="ml-0.5 fill-white" />
                </span>
                Watch Experience
              </button>
            </Magnetic>
          </motion.div>
        </div>
      </section>

      {/* Transparent glass booking search bar overlapping hero bottom */}
      <motion.div
        initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.45, ease: EASE }}
        className="relative z-20 mx-auto -mt-20 max-w-7xl px-5"
      >
        <SearchBar />
      </motion.div>

      {/* Watch Experience — expanded hero film */}
      <AnimatePresence>
        {watching && (
          <motion.div
            role="dialog" aria-modal="true" aria-label="Dubai experience film"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] grid place-items-center bg-black/85 p-4 backdrop-blur-sm"
            onClick={() => setWatching(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.96, y: 12 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="emerald-edge relative w-full max-w-5xl overflow-hidden rounded-[1.75rem] bg-black"
              onClick={(e) => e.stopPropagation()}
            >
              <video
                autoPlay muted loop playsInline controls
                poster={HERO_VIDEO.poster}
                className="aspect-video w-full object-cover"
              >
                <source src={HERO_VIDEO.mobile} media="(max-width: 768px)" type="video/mp4" />
                <source src={HERO_VIDEO.desktop} type="video/mp4" />
              </video>
              <button
                onClick={() => setWatching(false)}
                aria-label="Close film"
                className="glass-dark absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
              >
                <X size={19} />
              </button>
              <p className="absolute bottom-4 left-5 text-sm font-semibold text-white [text-shadow:0_1px_10px_rgba(0,0,0,0.8)]">
                Downtown Dubai at dusk — our home since 1996
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* Working search: filters packages / prefills the enquiry.
   Date + travellers are preferences, never live availability. */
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
    "flex min-h-[56px] min-w-0 flex-1 items-center gap-3 rounded-full px-5 py-3 transition-colors hover:bg-white/10 focus-within:bg-white/10";
  const label = "block text-[11px] font-bold uppercase tracking-[0.16em] text-white/65";
  const input = "w-full min-w-0 bg-transparent text-base font-semibold text-white focus:outline-none md:text-[15px] [color-scheme:dark]";

  return (
    <div data-cta-hide>
    <form onSubmit={submit} className="glass-dark flex flex-col gap-1 rounded-[2rem] p-2 md:flex-row md:items-center md:rounded-full" aria-label="Search journeys">
      <label className={field}>
        <Plane size={20} className="shrink-0 text-[#2fe673]" strokeWidth={1.7} />
        <span className="min-w-0 flex-1">
          <span className={label}>Destination</span>
          <select value={destination} onChange={(e) => setDestination(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Destination">
            <option value="">Where to go?</option>
            {destinations.map((d) => (
              <option key={d.slug} value={d.slug}>{d.country} — {d.city}</option>
            ))}
          </select>
        </span>
        <ChevronDown size={15} className="shrink-0 text-white/60" aria-hidden />
      </label>
      <span className="hidden h-10 w-px bg-white/15 md:block" aria-hidden />
      <label className={field}>
        <CalendarDays size={20} className="shrink-0 text-[#2fe673]" strokeWidth={1.7} />
        <span className="min-w-0 flex-1">
          <span className={label}>Dates · preference</span>
          <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} aria-label="Preferred travel date" />
        </span>
      </label>
      <span className="hidden h-10 w-px bg-white/15 md:block" aria-hidden />
      <label className={field}>
        <Users size={20} className="shrink-0 text-[#2fe673]" strokeWidth={1.7} />
        <span className="min-w-0 flex-1">
          <span className={label}>Travelers · preference</span>
          <select value={travellers} onChange={(e) => setTravellers(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Preferred number of travellers">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>{n} {n === 1 ? "Traveler" : "Travelers"}</option>
            ))}
            <option value="7">7+ group</option>
          </select>
        </span>
        <ChevronDown size={15} className="shrink-0 text-white/60" aria-hidden />
      </label>
      <span className="hidden h-10 w-px bg-white/15 md:block" aria-hidden />
      <label className={field}>
        <Tag size={20} className="shrink-0 text-[#2fe673]" strokeWidth={1.7} />
        <span className="min-w-0 flex-1">
          <span className={label}>Budget</span>
          <select value={budget} onChange={(e) => setBudget(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Budget">
            <option value="">Any budget</option>
            <option value="700">Up to 700 AED</option>
            <option value="1100">Up to 1,100 AED</option>
            <option value="1200">Up to 1,200 AED</option>
          </select>
        </span>
        <ChevronDown size={15} className="shrink-0 text-white/60" aria-hidden />
      </label>
      <button type="submit" className="liquid-glass liquid-green flex min-h-[56px] shrink-0 items-center justify-center gap-2 rounded-full px-7 py-4 font-bold">
        <Search size={18} /> Search Journeys
      </button>
    </form>
    <p className="mt-3 text-center text-xs font-medium text-muted">
      Date and travellers are preferences — availability is confirmed on enquiry, not live-filtered here.
    </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Trust strip + glass stats bar (concept, under the search bar)      */
/* ------------------------------------------------------------------ */

export function TrustStrip() {
  const items = [
    { icon: Sparkles, title: "Curated Experiences", text: "Handpicked for you" },
    { icon: ShieldCheck, title: "Trusted Since 1996", text: "30+ years of expertise" },
    { icon: Headphones, title: "24/7 Travel Support", text: "Before, during and after your trip" },
    { icon: Gem, title: "Best Value Packages", text: "Premium experiences, great value" },
  ];
  return (
    <div className="grid grid-cols-1 gap-y-6 min-[480px]:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.08} className={i > 0 ? "lg:border-l lg:border-line" : ""}>
          <div className="flex items-start gap-3.5 px-1 lg:justify-center lg:px-5">
            <item.icon size={27} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="block font-display text-[17px] font-semibold text-ink">{item.title}</span>
              <span className="mt-0.5 block text-sm text-muted">{item.text}</span>
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export function StatsBar() {
  return (
    <Reveal>
      <div className="glass relative overflow-hidden rounded-[2rem] px-6 py-9 sm:px-10">
        <span className="pointer-events-none absolute inset-x-16 bottom-0 h-px bg-gradient-to-r from-transparent via-[#2fe673] to-transparent shadow-[0_0_18px_2px_rgba(47,230,115,0.7)]" aria-hidden />
        <dl className="grid grid-cols-2 gap-y-8 lg:grid-cols-4">
          {honestStats.map((stat, i) => (
            <div key={stat.label} className={`text-center ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
              <dd className="font-display text-5xl font-semibold text-ink sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="mt-2 text-[11px] font-bold uppercase tracking-[0.24em] text-muted">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </Reveal>
  );
}

/* ------------------------------------------------------------------ */
/* Top Destinations — featured card + side stack (concept). Clicking  */
/* a side card swaps the featured destination; auto-rotates every 7s, */
/* pausing on hover / focus / touch.                                  */
/* ------------------------------------------------------------------ */

const HOME_ORDER = ["dubai", "azerbaijan", "georgia", "abu-dhabi"];
const homeShowcase = HOME_ORDER.map((id) => showcaseDestinations.find((d) => d.id === id)!);

export function TopDestinations() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const featured = homeShowcase[active];
  const others = homeShowcase.filter((_, i) => i !== active);

  useEffect(() => {
    if (paused || reduce) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % homeShowcase.length), 7000);
    return () => clearTimeout(t);
  }, [paused, reduce, active]);

  const go = (dir: 1 | -1) =>
    setActive((a) => (a + dir + homeShowcase.length) % homeShowcase.length);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Top Destinations"
          title="Iconic destinations across the"
          accent="Middle East."
        />
        <Reveal delay={0.15} className="flex gap-3">
          <button
            onClick={() => go(-1)}
            aria-label="Previous destination"
            className="glass grid h-12 w-12 place-items-center rounded-full text-ink transition-transform hover:scale-105 active:scale-95"
          >
            <ArrowLeft size={19} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next destination"
            className="liquid-glass liquid-green grid h-12 w-12 place-items-center rounded-full"
          >
            <ArrowRight size={19} />
          </button>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_330px]">
        {/* Featured destination */}
        <div data-cursor="Explore" className="emerald-edge relative min-h-[480px] overflow-hidden rounded-[2rem] text-white">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={featured.id}
              initial={{ opacity: 0, scale: 1.07, clipPath: "inset(0 0 0 12%)" }}
              animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)" }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="absolute inset-0"
            >
              <Image src={featured.image} alt={featured.imageAlt} fill quality={90} sizes="(max-width:1024px) 100vw, 70vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#04120b]/92 via-[#04120b]/25 to-transparent" aria-hidden />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/55 via-transparent to-transparent" aria-hidden />
          <AnimatePresence mode="wait">
            <motion.div
              key={featured.id}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="absolute inset-x-0 bottom-0 p-7 sm:p-9"
            >
              <p className="glass-dark inline-flex rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.24em] text-white">
                Featured Destination
              </p>
              <h3 className="mt-4 font-display text-5xl font-semibold sm:text-6xl">{featured.name}</h3>
              <p className="mt-3 max-w-md leading-relaxed text-white/88">{featured.description}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/90">
                {featured.highlights.map((h) => (
                  <li key={h.label} className="flex items-center gap-2">
                    <span className="text-[#2fe673]"><HighlightIcon icon={h.icon} size={18} /></span>
                    {h.label}
                  </li>
                ))}
              </ul>
              <Magnetic className="mt-7">
                <Link href={featured.href} className="liquid-glass liquid-green group flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3 font-bold">
                  Explore {featured.name}
                  <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Side stack — click to swap featured */}
        <div className="grid gap-5 min-[560px]:grid-cols-3 lg:grid-cols-1" role="tablist" aria-label="Choose featured destination">
          {others.map((dest) => (
            <button
              key={dest.id}
              role="tab"
              aria-selected={false}
              aria-label={`Feature ${dest.name}`}
              onClick={() => setActive(homeShowcase.findIndex((d) => d.id === dest.id))}
              className="group relative min-h-[132px] overflow-hidden rounded-[1.5rem] text-left text-white transition-transform duration-500 hover:scale-[1.015] active:scale-[0.99] lg:min-h-0"
            >
              <Image src={dest.image} alt={dest.imageAlt} fill quality={80} sizes="(max-width:1024px) 50vw, 330px" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.07]" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/85 via-transparent to-transparent" aria-hidden />
              <span className="absolute bottom-4 left-5 font-display text-2xl font-semibold [text-shadow:0_1px_12px_rgba(0,0,0,0.6)]">
                {dest.name}
              </span>
              <span className="glass-dark absolute bottom-4 right-4 grid h-9 w-9 place-items-center rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden>
                <ArrowRight size={15} />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Progress segments */}
      <div className="mt-6 flex justify-center gap-2" role="tablist" aria-label="Featured destination progress">
        {homeShowcase.map((dest, i) => (
          <button
            key={dest.id}
            role="tab"
            aria-selected={i === active}
            aria-label={`Show ${dest.name}`}
            onClick={() => setActive(i)}
            className="flex h-11 items-center px-1"
          >
            <span className={`block h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-12 bg-[#2fe673] shadow-[0_0_12px_rgba(47,230,115,0.8)]" : "w-6 bg-muted/35"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Popular Packages — three photographic concept cards                */
/* ------------------------------------------------------------------ */

export function PopularPackages() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Popular Packages"
          title="Journeys travellers"
          accent="love most."
        />
        <Reveal delay={0.15}>
          <Link href="/packages" className="glass group flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
            View All Packages <ArrowRight size={17} className="text-accent transition-transform group-hover:translate-x-1" />
          </Link>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {packages.map((pkg, i) => (
          <Reveal key={pkg.slug} delay={i * 0.12} className="h-full">
            <article data-cursor="View" className="emerald-edge group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[1.75rem] text-white">
              <Image src={pkg.image} alt={pkg.imageAlt} fill quality={85} sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/95 via-[#04120b]/30 to-transparent" aria-hidden />
              <span className="glass-dark absolute left-4 top-4 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white">
                {pkg.durationBadge}
              </span>
              <div className="relative mt-auto p-6">
                <h3 className="font-display text-[1.7rem] font-semibold leading-tight">{pkg.displayTitle}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/85">{pkg.displaySummary}</p>
                <div className="mt-5 flex items-end justify-between gap-3">
                  <p className="flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm text-white/70">From</span>
                    <span className="font-display text-2xl font-semibold">{formatAed(pkg.priceAed)}</span>
                    {pkg.wasPriceAed && (
                      <span className="text-sm text-white/55 line-through">{formatAed(pkg.wasPriceAed)}</span>
                    )}
                  </p>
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
          </Reveal>
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">{PRICE_BASIS}</p>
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
    <div className="overflow-hidden border-y border-line py-5" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-8 pr-8">
        {row.map((item, i) => (
          <span key={i} className="flex items-center gap-8 whitespace-nowrap font-display text-xl font-medium text-ink/80">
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
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="font-display text-lg font-semibold text-ink">{faq.q}</span>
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
    { icon: Headphones, title: "24/7 support", text: "Real help at any hour, any day" },
    { icon: Sparkles, title: "Since 1996", text: "A leading UAE destination management company" },
    { icon: Plane, title: "10 branches", text: "Dubai HQ plus India, Sri Lanka & Philippines" },
  ];
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.1}>
          <div className="lift neu flex h-full items-start gap-4 rounded-3xl p-6">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent-strong">
              <item.icon size={22} strokeWidth={1.7} />
            </span>
            <span>
              <span className="block font-display text-lg font-semibold text-ink">{item.title}</span>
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
