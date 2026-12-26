import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gem, ShieldCheck, HeartHandshake } from "lucide-react";
import { SITE, differentiators, honestStats, destinations, IMAGES } from "@/lib/data";
import { PageHero, Reveal, SectionHeading, Counter, DestinationCard } from "@/components/ui";
import { TrustRow } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "About Us",
  description: "Middle East Holidays was established in 1996 as a destination management company in the UAE. Dubai-based, serving Asia, CIS, Europe and GCC with 24/7 support.",
  openGraph: { url: "/about", title: "About Middle East Holidays", description: "A Dubai-based DMC since 1996 — best quality services, travellers security, 24/7 support." },
};

const diffIcons = [Gem, ShieldCheck, HeartHandshake];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={`About us · Since ${SITE.established}`}
        breadcrumb="About"
        title="Seasoned travellers,"
        accent="planning for you."
        text="Our success stems from a passion for travel and a commitment to understanding our clients' needs — solo, family and group."
        image={IMAGES.desert}
        imageAlt="Golden desert dunes near Dubai at sunset"
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Our story" title="Dubai is home." accent="The region is our craft." />
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
              <p>
                Middle East Holidays was established in {SITE.established} to cater to the growing
                demand for destination management services in the UAE. Over the years, we have
                become one of the leading Destination Management Companies (DMCs) in the region,
                proudly serving countless visitors from around the world with memorable, seamless
                travel experiences.
              </p>
              <p>
                Dubai, UAE is our home and base of operations. Our deep-rooted presence in the
                Middle East gives us unparalleled insight across the region — and beyond it, we
                serve destinations across Asia, the Commonwealth of Independent States (CIS),
                Europe and the GCC, staying current so our clients always receive the highest
                quality services.
              </p>
              <p>
                Whether it is an intimate getaway or a large group tour, first-hand experience
                plus a skilled team means your journey is planned by people who have walked it.
              </p>
            </div>
            <Link href="/contact" className="group mt-8 inline-flex items-center gap-2 liquid-glass liquid-green rounded-full px-6 py-3.5 font-bold transition-transform hover:scale-[1.04] active:scale-95">
              Start planning with us <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="zoom-img emerald-edge relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image src={IMAGES.dubai} alt="Dubai skyline and Burj Khalifa, UAE" fill quality={85} sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              <span className="glass-dark absolute bottom-5 left-5 rounded-full px-4 py-2 text-sm font-semibold text-white">
                {SITE.legalName} · Deira, Dubai
              </span>
            </div>
          </Reveal>
        </div>

        <div className="glass mt-20 grid grid-cols-2 gap-8 rounded-[2rem] px-6 py-12 lg:grid-cols-4">
          {honestStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="font-display text-5xl text-ink"><Counter value={stat.value} suffix={stat.suffix} /></p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>

        <div id="why" className="mt-20 scroll-mt-28">
          <SectionHeading eyebrow="What makes us different" title="The Middle East Holidays" accent="promise." align="center" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {differentiators.map((d, i) => {
              const Icon = diffIcons[i];
              return (
                <Reveal key={d.title} delay={i * 0.12}>
                  <article className="lift group h-full rounded-[1.75rem] border border-line bg-surface p-8">
                    <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent-strong transition-all duration-500 group-hover:-rotate-6 group-hover:bg-accent group-hover:text-[#04240f]">
                      <Icon size={26} />
                    </span>
                    <h3 className="mt-5 font-display text-2xl text-ink">{d.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted">{d.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        <div className="mt-20"><TrustRow /></div>

        <div className="mt-20">
          <SectionHeading eyebrow="Signature destinations" title="Where we" accent="take you." />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {destinations.map((d, i) => (
              <DestinationCard key={d.slug} dest={d} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
