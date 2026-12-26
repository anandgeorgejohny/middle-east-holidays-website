import type { Metadata } from "next";
import { IMAGES, packages, PRICE_BASIS, formatAed } from "@/lib/data";
import { PageHero, SectionHeading, Reveal } from "@/components/ui";
import { PackagesExplorer } from "@/components/packages-explorer";

export const metadata: Metadata = {
  alternates: { canonical: "/packages" },
  title: "Tour Packages",
  description: "Popular packages from Middle East Holidays: Azerbaijan (Baku) from 1,100 AED, Georgia (Tbilisi) from 1,200 AED, Dubai & Abu Dhabi from 666 AED.",
  openGraph: { url: "/packages", title: "Tour Packages | Middle East Holidays", description: "Baku from 1,100 AED · Tbilisi from 1,200 AED · Dubai & Abu Dhabi from 666 AED." },
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; maxPrice?: string; date?: string; travellers?: string }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Popular packages"
        breadcrumb="Packages"
        title="Extraordinary journeys,"
        accent="thoughtfully curated."
        text="Explore unforgettable escapes across Dubai, Abu Dhabi, Azerbaijan and Georgia. Find a journey that fits your interests, schedule and travel style."
        image={IMAGES.bakuHero}
        imageAlt="Baku, Azerbaijan — Flame Towers above the Caspian Sea"
      />
      <section className="mx-auto max-w-7xl px-5 py-14">
        <SectionHeading
          eyebrow="All packages"
          title="Compare our"
          accent="signature journeys."
          text="Destination and budget filter the list. Date and travellers are enquiry preferences — availability is confirmed personally, never guessed."
        />
        <div className="mt-10">
          <PackagesExplorer
            initialDestination={sp.destination ?? ""}
            initialMaxPrice={sp.maxPrice ?? ""}
            initialDate={sp.date ?? ""}
            initialTravellers={sp.travellers ?? ""}
          />
        </div>

        <div className="mt-20">
          <SectionHeading
            eyebrow="Side by side"
            title="Package"
            accent="comparison."
            text={PRICE_BASIS}
          />
          <Reveal className="mt-10">
            <div className="glass overflow-x-auto rounded-[2rem]">
              <table className="w-full min-w-[720px] text-left text-sm">
                <caption className="sr-only">
                  Comparison of the three signature packages: duration, flight, hotel, transfers, visa, meals and cancellation
                </caption>
                <thead>
                  <tr className="border-b border-line">
                    <th scope="col" className="px-6 py-4 font-semibold text-muted">Field</th>
                    {packages.map((p) => (
                      <th key={p.slug} scope="col" className="px-6 py-4">
                        <span className="block font-display text-lg font-semibold text-ink">{p.displayTitle}</span>
                        <span className="text-xs font-semibold text-muted">from {formatAed(p.priceAed)}</span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {([
                    ["Duration", "duration"],
                    ["Flight", "flight"],
                    ["Hotel / nights", "hotel"],
                    ["Transfers", "transfers"],
                    ["Visa", "visa"],
                    ["Meals", "meals"],
                    ["Cancellation", "cancellation"],
                  ] as const).map(([label, key]) => (
                    <tr key={key} className="border-b border-line last:border-0">
                      <th scope="row" className="px-6 py-4 font-semibold text-ink">{label}</th>
                      {packages.map((p) => (
                        <td key={p.slug} className="px-6 py-4 leading-relaxed text-muted">{p.comparison[key]}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              Fields marked &ldquo;Confirmed in your personalised quote&rdquo; are
              not specified in the published offer — we confirm them for your
              dates and group size before you commit to anything.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
