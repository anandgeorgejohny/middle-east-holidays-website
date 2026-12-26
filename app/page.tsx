import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Gem, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import {
  activities, pillars, differentiators, branches, SITE, IMAGES,
} from "@/lib/data";
import {
  Hero, TrustStrip, StatsBar, TopDestinations, PopularPackages, Marquee, Faq,
} from "@/components/home";
import { Reveal, SectionHeading, ActivityCard } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

const pillarIcons = [Compass, Gem, Sparkles, HeartHandshake];
const diffIcons = [Gem, ShieldCheck, HeartHandshake];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Trust strip + glass stats bar (concept, under the search bar) */}
      <section className="mx-auto max-w-7xl px-5 pt-12">
        <TrustStrip />
        <div className="mt-10">
          <StatsBar />
        </div>
      </section>

      {/* Top destinations — featured card + side stack */}
      <section id="destinations" className="mx-auto max-w-7xl scroll-mt-28 px-5 py-20">
        <TopDestinations />
      </section>

      {/* Popular packages — photographic concept cards */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <PopularPackages />
      </section>

      <Marquee />

      {/* Four pillars */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <SectionHeading
          eyebrow="Why travel with us"
          title="Exploring,"
          accent="made effortless."
          text="Nearly half a million attractions, hotels & more — with a team that has planned journeys from Dubai since 1996."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <article className="lift neu group h-full rounded-[1.75rem] p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent-strong transition-all duration-500 group-hover:-rotate-6 group-hover:bg-accent group-hover:text-[#04240f]">
                    <Icon size={26} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold leading-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Activities */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <SectionHeading
          eyebrow="Popular activities"
          title="Dubai days,"
          accent="done properly."
          text="Add the icons to your Emirates trip — booked and supported by our home team in Deira."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {activities.map((activity, i) => (
            <ActivityCard key={activity.slug} activity={activity} index={i} />
          ))}
        </div>
      </section>

      {/* Why us / differentiators over imagery */}
      <section className="relative overflow-hidden">
        <Image src={IMAGES.desert} alt="Golden desert dunes near Dubai at sunset" fill quality={85} sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#04120b]/85 via-[#04120b]/60 to-[#04120b]/30" aria-hidden />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--bg)] to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--bg)] to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-24">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.32em] text-[#2fe673]">
              What makes us different
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl">
              An angel team, <em className="text-[#2fe673]">wherever you roam.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {differentiators.map((d, i) => {
              const Icon = diffIcons[i];
              return (
                <Reveal key={d.title} delay={i * 0.12}>
                  <article className="glass-dark h-full rounded-[1.75rem] p-7 text-white">
                    <Icon size={28} strokeWidth={1.6} className="text-[#2fe673]" />
                    <h3 className="mt-4 font-display text-2xl font-semibold">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{d.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Branches teaser */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <Reveal>
          <div className="glass overflow-hidden rounded-[2rem] p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
                  One team, <em className="text-gradient">ten branches.</em>
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  From our Deira, Dubai headquarters to {branches.slice(1).map((b) => b.city.split(",")[0]).join(", ")} —
                  walk in, call, or message us. We speak your language of travel.
                </p>
              </div>
              <Link href="/branches" className="liquid-glass liquid-green group flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3.5 font-bold">
                Find your branch <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-20">
        <Faq />
      </section>

      {/* Enquiry */}
      <section id="enquire" className="mx-auto max-w-7xl scroll-mt-28 px-5 pb-8">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Start your journey"
              title="Tell us where"
              accent="your heart points."
              text={`Share a few details and our ${SITE.legalName} team will craft your trip — or reach us instantly on WhatsApp at ${SITE.hq.whatsappDisplay}.`}
            />
            <Reveal delay={0.2} className="mt-8 hidden overflow-hidden rounded-[2rem] lg:block">
              <div className="zoom-img emerald-edge relative aspect-[4/3] overflow-hidden rounded-[2rem]">
                <Image src={IMAGES.dubaiFountain} alt="Dubai Fountain and Burj Khalifa at night" fill quality={85} sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
                <span className="glass-dark absolute bottom-4 left-4 rounded-full px-4 py-2 text-sm font-semibold text-white">
                  Dubai · our home since {SITE.established}
                </span>
              </div>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <EnquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
