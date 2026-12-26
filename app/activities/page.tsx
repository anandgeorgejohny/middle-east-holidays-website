import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { activities, IMAGES } from "@/lib/data";
import { PageHero, ActivityCard, SectionHeading, Reveal } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/activities" },
  title: "Activities",
  description: "Popular Dubai activities with Middle East Holidays: Ain Dubai Observation Wheel and Atlantis Aquaventure Waterpark, from 666 AED.",
  openGraph: { url: "/activities", title: "Activities | Middle East Holidays", description: "Ain Dubai and Atlantis Aquaventure, from 666 AED." },
};

export default function ActivitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Popular activities"
        breadcrumb="Experiences"
        title="Dubai, from"
        accent="every angle."
        text="Quality activities at great prices — book last minute, skip lines and explore easier with our home team in Deira."
        image={IMAGES.ainDubai}
        imageAlt="Ain Dubai observation wheel and Dubai skyline"
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHeading
          eyebrow="Bookable experiences"
          title="Popular Dubai"
          accent="activities."
          text="From prices in AED — final quote depends on travel dates, availability and group size. Duration, entry, transfers and cancellation are confirmed in your personalised quote."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {activities.map((a, i) => (
            <ActivityCard key={a.slug} activity={a} index={i} />
          ))}
        </div>
        <Reveal className="mt-16">
          <div className="glass rounded-[2rem] p-8 sm:p-10">
            <SectionHeading eyebrow="Make a trip of it" title="Pair activities with" accent="a full package." text="Our Dubai & Abu Dhabi package starts from 666 AED — add Ain Dubai or Atlantis and let us handle the rest." />
            <Link href="/packages/dubai-and-abu-dhabi" className="group mt-6 inline-flex items-center gap-2 liquid-glass liquid-green rounded-full px-6 py-3.5 font-bold transition-transform hover:scale-[1.04] active:scale-95">
              View Dubai &amp; Abu Dhabi package <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
