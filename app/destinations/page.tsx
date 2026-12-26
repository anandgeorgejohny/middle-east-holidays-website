import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DestinationsExplorer } from "@/components/destinations-explorer";
import { SectionHeading, Reveal } from "@/components/ui";
import { TrustRow } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Destinations",
  description: "Top destinations for your next vacation with Middle East Holidays: Dubai, Abu Dhabi, Azerbaijan (Baku) and Georgia — special tours since 1996.",
  openGraph: { url: "/destinations", title: "Destinations | Middle East Holidays", description: "Dubai, Abu Dhabi, Azerbaijan and Georgia — discover each with our special tours." },
};

export default function DestinationsPage() {
  return (
    <>
      <DestinationsExplorer />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <Reveal>
          <div className="glass rounded-[2rem] p-8 sm:p-10">
            <SectionHeading
              eyebrow="Beyond the signatures"
              title="Dreaming of"
              accent="somewhere else?"
              text="As a destination management company we also arrange travel across Asia, the CIS, Europe and the GCC — solo, family and group. Ask us; if we can plan it beautifully, we will."
            />
            <Link href="/contact" className="liquid-glass liquid-green group mt-7 inline-flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3.5 font-bold">
              Plan my trip <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
        <div className="mt-12"><TrustRow /></div>
      </section>
    </>
  );
}
