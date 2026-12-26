"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Compass } from "lucide-react";
import Link from "next/link";
import { CalendarDays, Users, X } from "lucide-react";
import { destinations, packages } from "@/lib/data";
import { PackageCard, EASE } from "./ui";

export function PackagesExplorer({
  initialDestination = "",
  initialMaxPrice = "",
  initialDate = "",
  initialTravellers = "",
}: {
  initialDestination?: string;
  initialMaxPrice?: string;
  /** Enquiry preferences from hero search — NOT live availability filters. */
  initialDate?: string;
  initialTravellers?: string;
}) {
  const [destination, setDestination] = useState(initialDestination);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [date, setDate] = useState(initialDate);
  const [travellers, setTravellers] = useState(initialTravellers);
  const [sort, setSort] = useState<"featured" | "low" | "high">("featured");

  const results = useMemo(() => {
    let list = packages.filter(
      (p) =>
        (!destination || p.destinationSlug === destination) &&
        (!maxPrice || p.priceAed <= Number(maxPrice))
    );
    if (sort === "low") list = [...list].sort((a, b) => a.priceAed - b.priceAed);
    if (sort === "high") list = [...list].sort((a, b) => b.priceAed - a.priceAed);
    return list;
  }, [destination, maxPrice, sort]);

  const chip = (active: boolean) =>
    `min-h-[44px] rounded-full px-4 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 ${
      active ? "liquid-glass liquid-green" : "neu text-ink hover:text-accent-strong"
    }`;

  return (
    <div>
      <div className="glass sticky top-[5.5rem] sm:top-24 z-30 flex flex-wrap items-center gap-2 rounded-[1.75rem] p-3">
        <button onClick={() => setDestination("")} className={chip(destination === "")} aria-pressed={destination === ""}>
          All destinations
        </button>
        {destinations.map((d) => (
          <button key={d.slug} onClick={() => setDestination(d.slug)} className={chip(destination === d.slug)} aria-pressed={destination === d.slug}>
            {d.country}
          </button>
        ))}
        <span className="mx-1 hidden h-8 w-px bg-line sm:block" aria-hidden />
        {[
          { v: "", label: "Any budget" },
          { v: "700", label: "≤ 700 AED" },
          { v: "1100", label: "≤ 1,100 AED" },
          { v: "1200", label: "≤ 1,200 AED" },
        ].map((b) => (
          <button key={b.label} onClick={() => setMaxPrice(b.v)} className={chip(maxPrice === b.v)} aria-pressed={maxPrice === b.v}>
            {b.label}
          </button>
        ))}
        <label className="ml-auto flex min-h-[44px] items-center gap-2 rounded-full border border-line bg-surface px-4 py-2.5 text-base sm:text-sm font-semibold text-ink">
          <ArrowUpDown size={15} className="text-accent" />
          <span className="sr-only">Sort packages</span>
          <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="cursor-pointer bg-transparent focus:outline-none">
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </label>
      </div>

      {(destination || maxPrice || date || travellers) && (
        <div className="mt-6 flex flex-wrap items-center gap-2" aria-label="Your search preferences">
          <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Your preferences</span>
          {destination && (
            <span className="flex min-h-[36px] items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent-strong">
              {destinations.find((d) => d.slug === destination)?.country}
              <button onClick={() => setDestination("")} aria-label="Clear destination preference" className="grid h-6 w-6 place-items-center rounded-full hover:bg-surface"><X size={14} /></button>
            </span>
          )}
          {maxPrice && (
            <span className="flex min-h-[36px] items-center gap-1.5 rounded-full bg-accent-soft px-3.5 py-1.5 text-sm font-semibold text-accent-strong">
              Up to {Number(maxPrice).toLocaleString()} AED
              <button onClick={() => setMaxPrice("")} aria-label="Clear budget preference" className="grid h-6 w-6 place-items-center rounded-full hover:bg-surface"><X size={14} /></button>
            </span>
          )}
          {date && (
            <span className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink">
              <CalendarDays size={15} className="text-accent" /> {date}
              <button onClick={() => setDate("")} aria-label="Clear date preference" className="grid h-6 w-6 place-items-center rounded-full hover:bg-accent-soft"><X size={14} /></button>
            </span>
          )}
          {travellers && (
            <span className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm font-semibold text-ink">
              <Users size={15} className="text-accent" /> {travellers} traveller{travellers === "1" ? "" : "s"}
              <button onClick={() => setTravellers("")} aria-label="Clear travellers preference" className="grid h-6 w-6 place-items-center rounded-full hover:bg-accent-soft"><X size={14} /></button>
            </span>
          )}
        </div>
      )}

      <p className="mt-4 text-sm leading-relaxed text-muted" role="status">
        Showing {results.length} of {packages.length} packages
        {destination && <> in {destinations.find((d) => d.slug === destination)?.country}</>}
        {maxPrice && <> up to {Number(maxPrice).toLocaleString()} AED</>}.
        {(date || travellers) && (
          <> Date and traveller count are enquiry preferences, not live
          availability filtering — availability for your dates is confirmed
          when you enquire.</>
        )}
      </p>
      {(date || travellers) && (
        <Link
          href={`/contact?${new URLSearchParams({
            ...(destination ? { destination: destinations.find((d) => d.slug === destination)?.country ?? "" } : {}),
            ...(date ? { date } : {}),
            ...(travellers ? { travellers } : {}),
            ...(maxPrice ? { budget: `Up to ${Number(maxPrice).toLocaleString()} AED` } : {}),
          }).toString()}`}
          className="mt-4 inline-flex min-h-[44px] items-center rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
        >
          Enquire with these preferences
        </Link>
      )}

      <motion.div layout className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {results.map((pkg, i) => (
            <motion.div
              key={pkg.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.5, ease: EASE }}
            >
              <PackageCard pkg={pkg} index={i} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {results.length === 0 && (
        <div className="mt-10 rounded-[2rem] border border-dashed border-line bg-surface p-12 text-center">
          <Compass size={40} className="mx-auto text-accent" />
          <h3 className="mt-4 font-display text-2xl text-ink">No package matches — yet.</h3>
          <p className="mx-auto mt-2 max-w-md text-muted">
            We customise trips across the UAE, Asia, CIS, Europe and GCC.
            Tell us your budget and dates and we will build one for you.
          </p>
          <button
            onClick={() => { setDestination(""); setMaxPrice(""); setDate(""); setTravellers(""); }}
            className="mt-6 rounded-full bg-accent px-6 py-3 font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95"
          >
            Clear filters
          </button>
        </div>
      )}
    </div>
  );
}
