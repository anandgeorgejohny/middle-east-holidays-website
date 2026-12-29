"use client";

/**
 * Homepage sections — restrained professional system (2026-12-29).
 * Hero: full-bleed image + looping video (retained per correction,
 * scrim-protected, pauses offscreen/hidden, poster on save-data /
 * slow / reduced-motion), glass search module. No auto-rotation,
 * no magnetic/cursor effects.
 */
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, ArrowLeft, CalendarDays, ChevronDown, Gem, Headphones,
  Plane, Search, ShieldCheck, Sparkles, Tag, Users,
} from "lucide-react";
import {
  destinations, packages, faqs, IMAGES, HERO_VIDEO,
  showcaseDestinations, honestStats, PRICE_BASIS,
} from "@/lib/data";
import { Reveal, SectionHeading, Counter, HighlightIcon, PackageCard } from "./ui";

export function Hero() {
  return (
    <>
      <section className="relative" aria-label="Discover the Middle East">
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={IMAGES.dubaiFountain}
            alt="Dubai Fountain and Burj Khalifa at night"
            fill priority quality={90} sizes="100vw"
            className="hero-parallax object-cover"
          />
          <HeroVideo />
          <div className="absolute inset-0" style={{ background: "var(--hero-scrim)" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1215]/72 via-[#0f1215]/28 to-transparent" aria-hidden />
        </div>

        <div className="container-x relative pb-28 pt-16 sm:pb-32 sm:pt-24">
          <p className="eyebrow !text-white/85">Travel · Explore · Experience</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.6rem] font-bold leading-[1.05] text-white min-[400px]:text-6xl lg:text-7xl">
            Discover the Middle East like never before
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-white/90 sm:text-lg">
            Extraordinary destinations, curated tours and unforgettable
            experiences across the region — planned by a Dubai specialist
            team since 1996.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/destinations" className="btn-primary min-h-[48px] !px-6">
              Explore Destinations
              <ArrowRight size={17} aria-hidden />
            </Link>
            <Link href="/packages" className="btn-on-photo min-h-[48px] !px-6">
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Glass search module overlapping the hero's bottom edge */}
      <div className="container-x relative z-20 -mt-16 sm:-mt-14">
        <SearchBar />
      </div>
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
    "flex min-h-[56px] min-w-0 flex-1 items-center gap-3 rounded-[8px] px-4 py-2.5 transition-colors hover:bg-white/5 focus-within:bg-white/5";
  const label = "block text-[11px] font-semibold uppercase tracking-[0.14em] text-white/70";
  const input =
    "w-full min-w-0 bg-transparent text-base font-medium text-white focus:outline-none md:text-[15px] [color-scheme:dark]";

  return (
    <div data-cta-hide>
      <form
        onSubmit={submit}
        className="glass search-glass flex flex-col gap-1 rounded-[14px] p-2 md:flex-row md:items-center"
        aria-label="Search journeys"
      >
        <label className={field}>
          <Plane size={19} className="shrink-0 text-white/75" strokeWidth={1.7} aria-hidden />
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
        <span className="hidden h-10 w-px bg-white/12 md:block" aria-hidden />
        <label className={field}>
          <CalendarDays size={19} className="shrink-0 text-white/75" strokeWidth={1.7} aria-hidden />
          <span className="min-w-0 flex-1">
            <span className={label}>Dates · preference</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className={input} aria-label="Preferred travel date" />
          </span>
        </label>
        <span className="hidden h-10 w-px bg-white/12 md:block" aria-hidden />
        <label className={field}>
          <Users size={19} className="shrink-0 text-white/75" strokeWidth={1.7} aria-hidden />
          <span className="min-w-0 flex-1">
            <span className={label}>Travellers · preference</span>
            <select value={travellers} onChange={(e) => setTravellers(e.target.value)} className={`${input} cursor-pointer appearance-none`} aria-label="Preferred number of travellers">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>{n} {n === 1 ? "Traveller" : "Travellers"}</option>
              ))}
              <option value="7">7+ group</option>
            </select>
          </span>
          <ChevronDown size={15} className="shrink-0 text-white/60" aria-hidden />
        </label>
        <span className="hidden h-10 w-px bg-white/12 md:block" aria-hidden />
        <label className={field}>
          <Tag size={19} className="shrink-0 text-white/75" strokeWidth={1.7} aria-hidden />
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
        <button type="submit" className="btn-primary min-h-[52px] shrink-0 !px-6">
          <Search size={17} aria-hidden /> Search Journeys
        </button>
      </form>
      <p className="mt-3 text-center text-xs text-muted">
        Date and travellers are preferences — availability is confirmed on enquiry, not live-filtered here.
      </p>
    </div>
  );
}

/* Trust + stats: muted, low visual weight */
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
          <div className="flex items-start gap-3 px-1 lg:px-6">
            <item.icon size={22} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="block text-[15px] font-semibold text-ink">{item.title}</span>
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
      <dl className="grid grid-cols-2 gap-y-8 border-y border-line py-8 lg:grid-cols-4">
        {honestStats.map((stat, i) => (
          <div key={stat.label} className={`text-center ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
            <dd className="font-display text-4xl font-bold text-ink sm:text-5xl">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
            <dt className="mt-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">{stat.label}</dt>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

/* Top Destinations — manual tab/list + featured panel, no auto-rotate */
const HOME_ORDER = ["dubai", "azerbaijan", "georgia", "abu-dhabi"];
const homeShowcase = HOME_ORDER.map((id) => showcaseDestinations.find((d) => d.id === id)!);

export function TopDestinations() {
  const [active, setActive] = useState(0);
  const featured = homeShowcase[active];
  const go = (dir: 1 | -1) =>
    setActive((a) => (a + dir + homeShowcase.length) % homeShowcase.length);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="Top Destinations"
          title="Iconic destinations across the Middle East"
        />
        <div className="flex gap-2">
          <button onClick={() => go(-1)} aria-label="Previous destination" className="icon-btn !h-12 !w-12">
            <ArrowLeft size={18} aria-hidden />
          </button>
          <button onClick={() => go(1)} aria-label="Next destination" className="icon-btn !h-12 !w-12">
            <ArrowRight size={18} aria-hidden />
          </button>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-2" role="tablist" aria-label="Choose featured destination">
        {homeShowcase.map((dest, i) => (
          <button
            key={dest.id}
            role="tab"
            aria-selected={i === active}
            onClick={() => setActive(i)}
            className="chip"
          >
            {dest.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
        <article key={featured.id} className="tile group relative min-h-[440px] overflow-hidden !bg-[#0f1215]">
          <Image src={featured.image} alt={featured.imageAlt} fill quality={90} sizes="(max-width:1024px) 100vw, 70vw" className="tile-img object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0f1215]/92 via-[#0f1215]/30 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
            <p className="tag">Featured Destination</p>
            <h3 className="mt-3 font-display text-4xl font-bold sm:text-5xl">{featured.name}</h3>
            <p className="mt-2 max-w-md leading-relaxed text-white/90">{featured.description}</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-white/90">
              {featured.highlights.map((h) => (
                <li key={h.label} className="flex items-center gap-2">
                  <HighlightIcon icon={h.icon} size={17} />
                  {h.label}
                </li>
              ))}
            </ul>
            <Link href={featured.href} className="btn-primary mt-6 min-h-[48px] !px-6">
              Explore {featured.name}
              <ArrowRight size={16} aria-hidden />
            </Link>
          </div>
        </article>

        <div className="grid gap-4 min-[560px]:grid-cols-3 lg:grid-cols-1">
          {homeShowcase.map((dest, i) => (
            <button
              key={dest.id}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
              aria-label={`Feature ${dest.name}`}
              className={`tile group relative min-h-[120px] overflow-hidden text-left !bg-[#0f1215] lg:min-h-0 ${i === active ? "is-selected" : ""}`}
            >
              <Image src={dest.image} alt={dest.imageAlt} fill quality={80} sizes="(max-width:1024px) 50vw, 320px" className="tile-img object-cover" />
              <span className="absolute inset-0 bg-gradient-to-t from-[#0f1215]/88 via-transparent to-transparent" aria-hidden />
              <span className="absolute bottom-3.5 left-4 font-display text-xl font-bold text-white">
                {dest.name}
              </span>
              {i === active && (
                <span className="tag absolute right-3 top-3">Selected</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PopularPackages() {
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading eyebrow="Popular Packages" title="Journeys travellers love most" />
        <Link href="/packages" className="btn-secondary">
          View All Packages <ArrowRight size={16} aria-hidden />
        </Link>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {packages.map((pkg, i) => (
          <PackageCard key={pkg.slug} pkg={pkg} index={i} />
        ))}
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted">{PRICE_BASIS}</p>
    </div>
  );
}

/* Static facts strip (continuous marquee removed per 2026-12-29 note) */
export function Marquee() {
  const items = [
    "Azerbaijan · Baku", "Dubai & Abu Dhabi", "Georgia · Tbilisi", "Since 1996",
    "24/7 Support", "10 Branches", "Solo · Family · Group", "Packages from 666 AED",
  ];
  return (
    <div className="border-y border-line py-4">
      <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2">
        {items.map((item) => (
          <li key={item} className="font-mono text-[13px] uppercase tracking-[0.08em] text-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto max-w-3xl">
      <SectionHeading eyebrow="Good to know" title="Questions, answered honestly" align="center" />
      <div className="mt-10 space-y-3">
        {faqs.map((faq, i) => {
          const isOpen = open === i;
          return (
            <Reveal key={faq.q} delay={Math.min(i, 3) * 0.08}>
              <div className={`card overflow-hidden ${isOpen ? "!border-[color-mix(in_srgb,var(--color-accent)_40%,var(--color-border))]" : ""}`}>
                <button
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="font-display text-[17px] font-bold text-ink">{faq.q}</span>
                  <ChevronDown
                    size={19}
                    aria-hidden
                    className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">{faq.a}</p>
                )}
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
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {items.map((item, i) => (
        <Reveal key={item.title} delay={i * 0.08} className="h-full">
          <div className="tile flex h-full items-start gap-4 p-6">
            <item.icon size={24} strokeWidth={1.6} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="block font-display text-[17px] font-bold text-ink">{item.title}</span>
              <span className="mt-1 block text-sm leading-relaxed text-muted">{item.text}</span>
            </span>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

/**
 * Looping Dubai hero background video (Pexels 14918326).
 * Mobile-first: <=768px downloads ONLY the 720p file via the media
 * attribute; desktop gets 1080p. prefers-reduced-motion, Save-Data
 * or 2g/3g: poster image only. Pauses off-screen / hidden tab.
 * Decorative: aria-hidden, no controls, scrim sits above it.
 */
function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const conn = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    const slow = conn?.effectiveType
      ? ["slow-2g", "2g", "3g"].includes(conn.effectiveType)
      : false;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      conn?.saveData ||
      slow
    ) {
      setEnabled(false);
    }
  }, []);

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
      className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${ready ? "opacity-100" : "opacity-0"}`}
    >
      <source src={HERO_VIDEO.mobile} media="(max-width: 768px)" type="video/mp4" />
      <source src={HERO_VIDEO.desktop} type="video/mp4" />
    </video>
  );
}
