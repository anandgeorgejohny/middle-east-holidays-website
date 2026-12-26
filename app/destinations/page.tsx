import type { Metadata } from "next";
import { destinations, IMAGES } from "@/lib/data";
import { PageHero, DestinationCard, SectionHeading, Reveal } from "@/components/ui";
import { TrustRow } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Destinations",
  description: "Top destinations for your next vacation with Middle East Holidays: Azerbaijan (Baku), Dubai and Georgia (Tbilisi) — special tours since 1996.",
  openGraph: { url: "/destinations", title: "Destinations | Middle East Holidays", description: "Azerbaijan, Dubai and Georgia — discover each with our special tours." },
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Top destinations"
        title="Where to"
        accent="next?"
        text="Three signature destinations, one promise: seamless journeys planned by a Dubai-based team since 1996, across the UAE, Asia, CIS, Europe and GCC."
        image={IMAGES.dubaiHero}
        imageAlt="Dubai skyline with the Burj Khalifa at dusk"
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHeading
          eyebrow="Signature destinations"
          title="Azerbaijan, Dubai"
          accent="and Georgia."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.slug} dest={d} index={i} tall />
          ))}
        </div>
        <Reveal className="mt-16">
          <SectionHeading eyebrow="Beyond the signatures" title="Dreaming of" accent="somewhere else?" text="As a destination management company we also arrange travel across Asia, the CIS, Europe and the GCC — solo, family and group. Ask us; if we can plan it beautifully, we will." />
        </Reveal>
        <div className="mt-12"><TrustRow /></div>
      </section>
    </>
  );
}
