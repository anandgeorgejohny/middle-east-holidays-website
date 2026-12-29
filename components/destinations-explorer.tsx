"use client";

/**
 * Destinations page — restrained professional system (2026-12-29).
 * Static cinematic hero, solid search field, filter chips with accent
 * selected state, tile cards, manually-selected featured panel.
 * No auto-rotation. Four entries / three groups; Abu Dhabi explores
 * into the real Dubai & Abu Dhabi package.
 */
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  ArrowRight, Building2, ChevronRight, Gem, Headphones, Heart,
  LayoutGrid, Mountain, Plane, Search, Sparkles,
} from "lucide-react";
import { showcaseDestinations, type ShowcaseDestination } from "@/lib/data";
import { Reveal, HighlightIcon } from "./ui";
import { Tilt } from "./tilt";

const FILTERS = [
  { id: "all", label: "All Destinations" },
  { id: "UAE", label: "UAE" },
  { id: "Azerbaijan", label: "Azerbaijan" },
  { id: "Georgia", label: "Georgia" },
] as const;

const countFor = (id: string) =>
  id === "all" ? showcaseDestinations.length : showcaseDestinations.filter((d) => d.group === id).length;

export function DestinationsExplorer() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("all");
  const [featuredId, setFeaturedId] = useState("georgia");
  const [favourites, setFavourites] = useState<string[]>([]);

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
  const hero = showcaseDestinations[0];

  return (
    <>
      <section className="relative overflow-hidden" aria-label="Our destinations">
        <div className="absolute inset-0">
          <Image src={hero.image} alt={hero.imageAlt} fill priority quality={90} sizes="100vw" className="hero-parallax object-cover" />
          <div className="absolute inset-0" style={{ background: "var(--hero-scrim)" }} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1215]/72 via-[#0f1215]/28 to-transparent" aria-hidden />
        </div>

        <div className="container-x relative pb-16 pt-16 sm:pb-20 sm:pt-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-sm font-medium text-white/85">
            <Link href="/" className="transition-colors hover:text-white">Home</Link>
            <ChevronRight size={15} className="text-white/60" aria-hidden />
            <span aria-current="page" className="text-white">Destinations</span>
          </nav>

          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] text-white sm:text-5xl">
            Our Destinations
          </h1>
          <p className="mt-4 max-w-xl leading-relaxed text-white/90 sm:text-lg">
            Discover extraordinary places across the Middle East and beyond.
            From modern marvels to timeless landscapes, your next journey
            starts here.
          </p>

          <div className="mt-8 max-w-md" data-cta-hide>
            <label className="glass search-glass flex items-center gap-3 rounded-[10px] px-4 py-1">
              <Search size={18} className="shrink-0 text-white/75" aria-hidden />
              <span className="sr-only">Search destinations</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations, experiences…"
                className="min-h-[46px] min-w-0 flex-1 bg-transparent text-base text-white placeholder:text-white/65 focus:outline-none sm:text-[15px]"
              />
            </label>
          </div>

          <p className="mt-6 flex items-center gap-2.5 text-sm font-medium text-white/90">
            <LayoutGrid size={18} className="text-accent" aria-hidden />
            <span className="font-mono text-base font-semibold text-white">{showcaseDestinations.length}</span>
            Featured Destinations
          </p>
        </div>
      </section>

      <section className="container-x section-pad !pt-12">
        <h2 className="sr-only">Browse destinations</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter destinations">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              aria-pressed={filter === f.id}
              className="chip"
            >
              {f.label} <span className="font-mono text-[13px] text-muted">({countFor(f.id)})</span>
            </button>
          ))}
        </div>

        <p className="mt-5 text-sm text-muted" role="status">
          Showing {filtered.length} of {showcaseDestinations.length} destinations
          {query.trim() && <> matching “{query.trim()}”</>}
        </p>

        {filtered.length === 0 ? (
          <div className="card mx-auto mt-10 max-w-xl p-10 text-center">
            <Search size={32} className="mx-auto text-accent" aria-hidden />
            <h3 className="mt-4 font-display text-2xl font-bold text-ink">No destination matches — yet.</h3>
            <p className="mx-auto mt-2 max-w-md text-muted">
              We also arrange travel across Asia, the CIS, Europe and the GCC.
              Clear the search, or ask us and we will plan it for you.
            </p>
            <button
              onClick={() => { setQuery(""); setFilter("all"); }}
              className="btn-primary mt-6 min-h-[48px] !px-6"
            >
              Clear search &amp; filters
            </button>
          </div>
        ) : (
          <>
            {grid.length > 0 && (
              <div className={`mt-8 grid gap-6 ${grid.length === 1 ? "mx-auto max-w-xl" : grid.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
                {grid.map((dest, i) => (
                  <DestinationShowcaseCard
                    key={dest.id}
                    dest={dest}
                    index={i}
                    favourite={favourites.includes(dest.id)}
                    onToggleFavourite={() => toggleFavourite(dest.id)}
                  />
                ))}
              </div>
            )}

            {featured && (
              <div className="mt-10">
                <div className="flex flex-wrap gap-2" role="tablist" aria-label="Choose featured destination">
                  {filtered.map((dest) => (
                    <button
                      key={dest.id}
                      role="tab"
                      aria-selected={dest.id === featured.id}
                      onClick={() => setFeaturedId(dest.id)}
                      className="chip"
                    >
                      {dest.name}
                    </button>
                  ))}
                </div>

                <article key={featured.id} className="tile group relative mt-4 min-h-[440px] overflow-hidden !bg-[#0f1215]">
                  <Image src={featured.image} alt={featured.imageAlt} fill quality={90} sizes="100vw" className="tile-img object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0f1215]/85 via-[#0f1215]/35 to-transparent" aria-hidden />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f1215]/80 via-transparent to-transparent" aria-hidden />
                  <div className="absolute bottom-0 left-0 max-w-xl p-6 text-white sm:p-10">
                    <p className="tag">
                      <Mountain size={13} aria-hidden /> {featured.group}
                    </p>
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
              </div>
            )}
          </>
        )}

        <Reveal className="mt-14">
          <div className="grid gap-y-8 border-y border-line py-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Plane, title: "Multiple Destinations", text: "Explore the region's top places" },
              { icon: Sparkles, title: "Curated Experiences", text: "Handpicked for every traveller" },
              { icon: Gem, title: "Best Travel Packages", text: "Great value, remarkable experiences" },
              { icon: Headphones, title: "24/7 Support", text: "We're here whenever you need us" },
            ].map((item, i) => (
              <div key={item.title} className={`px-2 text-center lg:px-6 ${i > 0 ? "lg:border-l lg:border-line" : ""}`}>
                <item.icon size={24} strokeWidth={1.6} className="mx-auto text-accent" aria-hidden />
                <h3 className="mt-3 text-[15px] font-semibold text-ink">{item.title}</h3>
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
  dest, index, favourite, onToggleFavourite,
}: {
  dest: ShowcaseDestination;
  index: number;
  favourite: boolean;
  onToggleFavourite: () => void;
}) {
  return (
    <Reveal delay={index * 0.08} className="h-full">
     <Tilt>
      <article className="tile group flex h-full flex-col overflow-hidden">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Image
            src={dest.image} alt={dest.imageAlt} fill quality={85}
            sizes="(max-width:768px) 100vw, 33vw"
            className="tile-img object-cover"
          />
          <span className="tag absolute left-3 top-3">
            <Building2 size={13} aria-hidden /> {dest.group}
          </span>
          <button
            onClick={onToggleFavourite}
            aria-pressed={favourite}
            aria-label={favourite ? `Remove ${dest.name} from favourites` : `Save ${dest.name} as favourite`}
            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-[8px] border border-white/20 bg-[#0f1215]/72 text-white transition-colors hover:border-white/45"
          >
            <Heart size={18} className={favourite ? "fill-[#18a44b] text-[#18a44b]" : ""} aria-hidden />
          </button>
        </div>
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <h3 className="font-display text-2xl font-bold text-ink">{dest.name}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">{dest.description}</p>
          <ul className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4 text-center">
            {dest.highlights.map((h) => (
              <li key={h.label} className="flex flex-col items-center gap-1.5">
                <span className="text-accent"><HighlightIcon icon={h.icon} size={19} /></span>
                <span className="text-xs font-medium leading-tight text-secondary">{h.label}</span>
              </li>
            ))}
          </ul>
          <Link href={dest.href} className="btn-secondary mt-5 min-h-[48px] w-full">
            Explore {dest.name}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </div>
      </article>
     </Tilt>
    </Reveal>
  );
}
