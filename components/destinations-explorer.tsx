"use client";

/**
 * Destinations page (concept): cinematic rotating hero with live glass
 * search + floating count card, spring filter pills, photographic
 * destination cards with favourite hearts, an auto-rotating full-width
 * featured panel (progress + pause + manual switchers) and a trust bar.
 * Four destination entries across three groups; Abu Dhabi explores
 * into the real Dubai & Abu Dhabi package.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight, Building2, ChevronRight, Flame, Gem, Headphones, Heart,
  LayoutGrid, Mountain, Pause, Plane, Play, Search, Sparkles,
} from "lucide-react";
import { showcaseDestinations, type ShowcaseDestination } from "@/lib/data";
import { EASE, Reveal, HighlightIcon } from "./ui";
import { Magnetic } from "./materials";

const FILTERS = [
  { id: "all", label: "All Destinations", icon: LayoutGrid },
  { id: "UAE", label: "UAE", icon: Building2 },
  { id: "Azerbaijan", label: "Azerbaijan", icon: Flame },
  { id: "Georgia", label: "Georgia", icon: Mountain },
] as const;

const countFor = (id: string) =>
  id === "all" ? showcaseDestinations.length : showcaseDestinations.filter((d) => d.group === id).length;

export function DestinationsExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [featuredId, setFeaturedId] = useState("georgia");
  const [paused, setPaused] = useState(false);
  const [heroIndex, setHeroIndex] = useState(0);
  const [favourites, setFavourites] = useState<string[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("mett-favourites") ?? "[]");
      if (Array.isArray(saved)) setFavourites(saved.filter((x) => typeof x === "string"));
    } catch { /* private mode */ }
  }, []);

  const toggleFavourite = (id: string) =>
    setFavourites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try { localStorage.setItem("mett-favourites", JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return showcaseDestinations.filter((d) => {
      if (filter !== "all" && d.group !== filter) return false;
      if (!q) return true;
      const haystack = [d.name, d.group, d.description, ...d.highlights.map((h) => h.label)]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query, filter]);

  const featured = filtered.find((d) => d.id === featuredId) ?? filtered[0];
  const grid = featured ? filtered.filter((d) => d.id !== featured.id) : [];

  /* Cinematic hero rotation (8s crossfade + slow zoom) */
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(
      () => setHeroIndex((i) => (i + 1) % showcaseDestinations.length),
      8000
    );
    return () => clearInterval(t);
  }, [reduce]);

  /* Featured panel auto-rotation among the filtered destinations */
  useEffect(() => {
    if (paused || reduce || filtered.length < 2 || !featured) return;
    const t = setTimeout(() => {
      const idx = filtered.findIndex((d) => d.id === featured.id);
      setFeaturedId(filtered[(idx + 1) % filtered.length].id);
    }, 7000);
    return () => clearTimeout(t);
  }, [paused, reduce, filtered, featured]);

  return (
    <>
      {/* Cinematic hero */}
      <section className="relative overflow-hidden" aria-label="Our destinations">
        <div className="absolute inset-0">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={showcaseDestinations[heroIndex].id}
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.6, ease: EASE }}
              className="absolute inset-0"
            >
              <Image
                src={showcaseDestinations[heroIndex].image}
                alt={showcaseDestinations[heroIndex].imageAlt}
                fill priority={heroIndex === 0} quality={90} sizes="100vw"
                className="kenburns object-cover"
              />
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/75 via-[#04120b]/25 to-transparent" aria-hidden />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pb-28 pt-36 sm:pt-44">
          <motion.nav
            initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: EASE }}
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-sm font-medium text-white/85"
          >
            <Link href="/" className="transition-colors hover:text-[#2fe673]">Home</Link>
            <ChevronRight size={15} className="text-white/60" aria-hidden />
            <span aria-current="page" className="text-white">Destinations</span>
          </motion.nav>

          <motion.h1
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.1, ease: EASE }}
            className="mt-4 font-display text-5xl font-semibold leading-[1.02] text-white sm:text-7xl"
          >
            Our <em className="text-[#2fe673]">Destinations</em>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            className="mt-5 max-w-xl leading-relaxed text-white/88 sm:text-lg"
          >
            Discover extraordinary places across the Middle East and beyond.
            From modern marvels to timeless landscapes, your next journey
            starts here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.3, ease: EASE }}
            className="mt-8 max-w-md"
            data-cta-hide
          >
            <label className="glass-dark flex items-center gap-3 rounded-full px-5 py-1.5 focus-within:border-[#2fe673]/70">
              <Search size={18} className="shrink-0 text-[#2fe673]" aria-hidden />
              <span className="sr-only">Search destinations</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, experiences…"
                className="min-h-[44px] min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/60 focus:outline-none sm:text-[15px]"
              />
            </label>
          </motion.div>

          {/* Floating glass count card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.4, ease: EASE }}
            className="glass-dark floaty absolute right-5 top-40 hidden items-center gap-4 rounded-[1.5rem] px-6 py-5 text-white md:flex"
          >
            <LayoutGrid size={30} strokeWidth={1.6} className="text-[#2fe673]" aria-hidden />
            <span>
              <span className="block font-display text-4xl font-semibold leading-none">
                {showcaseDestinations.length}
              </span>
              <span className="mt-1 block text-sm text-white/75">Featured Destinations</span>
            </span>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pb-4">
        {/* Filter pills */}
        <div className="flex flex-wrap justify-center gap-3" role="group" aria-label="Filter destinations">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={active}
                className={`relative flex min-h-[52px] items-center gap-2.5 rounded-full px-6 py-3 font-semibold transition-colors ${
                  active ? "text-[#04240f]" : "glass text-ink hover:text-accent-strong"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="dest-filter-pill"
                    className="liquid-glass liquid-green absolute inset-0 -z-10 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <f.icon size={18} strokeWidth={1.8} aria-hidden />
                {f.label} ({countFor(f.id)})
              </button>
            );
          })}
        </div>

        <p className="mt-6 text-center text-sm text-muted" role="status">
          Showing {filtered.length} of {showcaseDestinations.length} destinations
          {query.trim() && <> matching “{query.trim()}”</>}
        </p>

        {filtered.length === 0 ? (
          <div className="glass mx-auto mt-10 max-w-xl rounded-[2rem] p-10 text-center">
            <Search size={36} className="mx-auto text-accent" aria-hidden />
            <h2 className="mt-4 font-display text-2xl font-semibold text-ink">No destination matches — yet.</h2>
            <p className="mx-auto mt-2 max-w-md text-muted">
              We also arrange travel across Asia, the CIS, Europe and the GCC.
              Clear the search, or ask us and we will plan it beautifully.
            </p>
            <button
              onClick={() => { setQuery(""); setFilter("all"); }}
              className="liquid-glass liquid-green mt-6 min-h-[48px] rounded-full px-6 py-3 font-bold"
            >
              Clear search & filters
            </button>
          </div>
        ) : (
          <>
            {/* Destination cards */}
            {grid.length > 0 && (
              <motion.div layout className={`mt-10 grid gap-6 ${grid.length === 1 ? "mx-auto max-w-xl" : grid.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                <AnimatePresence mode="popLayout">
                  {grid.map((dest) => (
                    <motion.div
                      key={dest.id}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.5, ease: EASE }}
                    >
                      <DestinationShowcaseCard
                        dest={dest}
                        favourite={favourites.includes(dest.id)}
                        onToggleFavourite={() => toggleFavourite(dest.id)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}

            {/* Auto-rotating featured panel */}
            {featured && (
              <div
                className="emerald-edge group relative mt-8 min-h-[460px] overflow-hidden rounded-[2rem] text-white"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
              >
                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={featured.id}
                    initial={{ opacity: 0, scale: 1.07, clipPath: "inset(0 0 0 10%)" }}
                    animate={{ opacity: 1, scale: 1, clipPath: "inset(0 0 0 0%)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.9, ease: EASE }}
                    className="absolute inset-0"
                  >
                    <Image src={featured.image} alt={featured.imageAlt} fill quality={90} sizes="100vw" className="object-cover" />
                  </motion.div>
                </AnimatePresence>
                <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/85 via-[#04120b]/35 to-transparent" aria-hidden />
                <div className="absolute inset-0 bg-gradient-to-t from-[#04120b]/80 via-transparent to-transparent" aria-hidden />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={featured.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    transition={{ duration: 0.55, ease: EASE }}
                    className="absolute bottom-0 left-0 max-w-xl p-7 pb-24 sm:p-10 sm:pb-24"
                  >
                    <p className="glass-dark inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white">
                      <Mountain size={14} className="text-[#2fe673]" aria-hidden /> {featured.group}
                    </p>
                    <h2 className="mt-4 font-display text-5xl font-semibold sm:text-6xl">{featured.name}</h2>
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
                      <Link href={featured.href} className="liquid-glass liquid-green group/btn flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3 font-bold">
                        Explore {featured.name}
                        <ArrowRight size={17} className="transition-transform group-hover/btn:translate-x-1" />
                      </Link>
                    </Magnetic>
                  </motion.div>
                </AnimatePresence>

                {/* Manual switchers + pause + progress */}
                <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-2 p-5 sm:px-10">
                  <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose featured destination">
                    {filtered.map((dest) => (
                      <button
                        key={dest.id}
                        role="tab"
                        aria-selected={dest.id === featured.id}
                        onClick={() => setFeaturedId(dest.id)}
                        className={`min-h-[44px] rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                          dest.id === featured.id
                            ? "bg-[#2fe673] text-[#04240f]"
                            : "glass-dark text-white hover:text-[#2fe673]"
                        }`}
                      >
                        {dest.name}
                      </button>
                    ))}
                  </div>
                  {filtered.length > 1 && (
                    <button
                      onClick={() => setPaused((p) => !p)}
                      aria-label={paused ? "Resume featured rotation" : "Pause featured rotation"}
                      aria-pressed={paused}
                      className="glass-dark ml-auto grid h-11 w-11 place-items-center rounded-full text-white transition-transform hover:scale-105 active:scale-95"
                    >
                      {paused ? <Play size={16} className="ml-0.5" /> : <Pause size={16} />}
                    </button>
                  )}
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/20" aria-hidden>
                    {!paused && !reduce && filtered.length > 1 && (
                      <motion.div
                        key={featured.id}
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 7, ease: "linear" }}
                        className="h-full rounded-full bg-[#2fe673] shadow-[0_0_12px_rgba(47,230,115,0.9)]"
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </>
        )}

        {/* Bottom trust bar */}
        <Reveal className="mt-10">
          <div className="glass grid gap-y-8 rounded-[2rem] px-6 py-9 sm:grid-cols-2 sm:px-10 lg:grid-cols-4">
            {[
              { icon: Plane, title: "Multiple Destinations", text: "Explore the region's top places" },
              { icon: Sparkles, title: "Curated Experiences", text: "Handpicked for every traveller" },
              { icon: Gem, title: "Best Travel Packages", text: "Great value, remarkable experiences" },
              { icon: Headphones, title: "24/7 Support", text: "We're here whenever you need us" },
            ].map((item, i) => (
              <div key={item.title} className={`text-center ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
                <item.icon size={30} strokeWidth={1.5} className="mx-auto text-accent" aria-hidden />
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-1 text-sm text-muted">{item.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  );
}

function DestinationShowcaseCard({
  dest, favourite, onToggleFavourite,
}: {
  dest: ShowcaseDestination;
  favourite: boolean;
  onToggleFavourite: () => void;
}) {
  return (
    <article data-cursor="Explore" className="emerald-edge group relative flex h-full min-h-[540px] flex-col overflow-hidden rounded-[1.75rem] text-white">
      <Image
        src={dest.image} alt={dest.imageAlt} fill quality={85}
        sizes="(max-width:768px) 100vw, 33vw"
        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.05]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-[#04120b]/96 via-[#04120b]/30 to-[#04120b]/5 transition-opacity duration-500" aria-hidden />
      <span className="glass-dark absolute left-4 top-4 flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-white">
        <Building2 size={13} className="text-[#2fe673]" aria-hidden /> {dest.group}
      </span>
      <motion.button
        whileTap={{ scale: 0.82 }}
        transition={{ type: "spring", stiffness: 500, damping: 18 }}
        onClick={onToggleFavourite}
        aria-pressed={favourite}
        aria-label={favourite ? `Remove ${dest.name} from favourites` : `Save ${dest.name} as favourite`}
        className="glass-dark absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full text-white transition-transform hover:scale-110"
      >
        <Heart size={19} className={favourite ? "fill-[#2fe673] text-[#2fe673]" : ""} />
      </motion.button>

      <div className="relative mt-auto p-6">
        <h3 className="font-display text-4xl font-semibold transition-transform duration-500 group-hover:-translate-y-1">
          {dest.name}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-white/85">{dest.description}</p>
        <ul className="mt-5 grid grid-cols-3 gap-2 text-center">
          {dest.highlights.map((h) => (
            <li key={h.label} className="flex flex-col items-center gap-1.5">
              <span className="text-[#2fe673]"><HighlightIcon icon={h.icon} size={21} /></span>
              <span className="text-xs font-medium leading-tight text-white/90">{h.label}</span>
            </li>
          ))}
        </ul>
        <Link
          href={dest.href}
          className="glass-dark mt-6 flex min-h-[52px] items-center justify-center gap-2 rounded-full px-5 py-3 font-semibold text-white transition-all duration-300 hover:border-[#2fe673]/70 hover:shadow-[0_0_26px_-6px_rgba(47,230,115,0.9)]"
        >
          Explore <span className="text-[#2fe673]">{dest.name}</span>
          <ArrowRight size={17} aria-hidden />
        </Link>
      </div>
    </article>
  );
}
