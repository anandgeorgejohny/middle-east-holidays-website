import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Compass, Gem, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import {
  destinations, packages, activities, pillars, differentiators,
  honestStats, branches, SITE, IMAGES,
} from "@/lib/data";
import { Hero, DestinationExplorer, Marquee, Faq, TrustRow } from "@/components/home";
import { PackagesCarousel } from "@/components/carousel";
import { Reveal, SectionHeading, ActivityCard, Counter } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

const pillarIcons = [Compass, Gem, Sparkles, HeartHandshake];
const diffIcons = [Gem, ShieldCheck, HeartHandshake];

export default function HomePage() {
  return (
    <>
      <Hero />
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
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-accent-soft text-accent-strong transition-all duration-500 group-hover:-rotate-6 group-hover:bg-accent group-hover:text-white">
                    <Icon size={26} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl leading-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Destination explorer */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Top destinations"
            title="Three signatures,"
            accent="one promise."
            text="Azerbaijan, Dubai and Georgia — the journeys our travellers ask for by name. Hover or tap to explore each one."
          />
          <Reveal delay={0.15}>
            <Link href="/destinations" className="group flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
              All destinations <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <DestinationExplorer />
        </div>
      </section>

      {/* Honest stats band */}
      <section className="border-y border-line bg-base2">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 py-14 lg:grid-cols-4">
          {honestStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="neu rounded-[1.75rem] px-4 py-8 text-center">
              <p className="font-display text-5xl text-ink sm:text-6xl">
                <Counter value={stat.value} suffix={stat.suffix} />
              </p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-muted">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Packages */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Popular packages"
            title="Journeys travellers"
            accent="love most."
            text="Real packages, real prices — from 666 AED. Every trip can be private or group, solo, family or celebration."
          />
          <Reveal delay={0.15}>
            <Link href="/packages" className="group flex items-center gap-2 rounded-full border border-line bg-surface px-5 py-3 font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
              All packages <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12">
          <PackagesCarousel />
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
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/25" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-5 py-24">
          <Reveal>
            <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-white/80">
              <span className="h-px w-10 bg-accent" aria-hidden /> What makes us different
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-white sm:text-5xl">
              An angel team, <em style={{ color: "#5ee59a" }}>wherever you roam.</em>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {differentiators.map((d, i) => {
              const Icon = diffIcons[i];
              return (
                <Reveal key={d.title} delay={i * 0.12}>
                  <article className="glass-dark h-full rounded-[1.75rem] p-7 text-white">
                    <Icon size={28} style={{ color: "#5ee59a" }} />
                    <h3 className="mt-4 font-display text-2xl">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{d.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust row + branches teaser */}
      <section className="mx-auto max-w-7xl px-5 py-20">
        <TrustRow />
        <Reveal className="mt-14">
          <div className="overflow-hidden rounded-[2rem] border border-line bg-surface p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl text-ink sm:text-4xl">
                  One team, <em className="text-gradient not-italic">ten branches.</em>
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  From our Deira, Dubai headquarters to {branches.slice(1).map((b) => b.city.split(",")[0]).join(", ")} —
                  walk in, call, or message us. We speak your language of travel.
                </p>
              </div>
              <Link href="/branches" className="group flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 font-semibold transition-transform hover:scale-[1.04] active:scale-95" style={{ color: "var(--bg)", background: "var(--ink)" }}>
                Find your branch <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-7xl px-5 pb-20">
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
              <div className="zoom-img relative aspect-[4/3]">
                <Image src={destinations[0].image} alt={destinations[0].imageAlt} fill quality={85} sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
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
