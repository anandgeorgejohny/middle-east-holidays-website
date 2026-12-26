import type { Metadata } from "next";
import { IMAGES } from "@/lib/data";
import { PageHero } from "@/components/ui";
import { PackagesExplorer } from "@/components/packages-explorer";

export const metadata: Metadata = {
  title: "Tour Packages",
  description: "Popular packages from Middle East Holidays: Azerbaijan (Baku) from 1,100 AED, Georgia (Tbilisi) from 1,200 AED, Dubai & Abu Dhabi from 666 AED.",
  openGraph: { title: "Tour Packages | Middle East Holidays", description: "Baku from 1,100 AED · Tbilisi from 1,200 AED · Dubai & Abu Dhabi from 666 AED." },
};

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<{ destination?: string; maxPrice?: string }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Popular packages"
        title="Journeys worth"
        accent="packing for."
        text="Filter by destination and budget. Every package can be private or group — and every price here is the real published price."
        image={IMAGES.bakuHero}
        imageAlt="Baku, Azerbaijan — Flame Towers above the Caspian Sea"
      />
      <section className="mx-auto max-w-7xl px-5 py-14">
        <PackagesExplorer initialDestination={sp.destination ?? ""} initialMaxPrice={sp.maxPrice ?? ""} />
      </section>
    </>
  );
}
