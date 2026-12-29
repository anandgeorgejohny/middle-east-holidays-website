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

      {/* Trust strip + muted stats (under the search bar) */}
      <section className="container-x pt-12">
        <TrustStrip />
        <div className="mt-10">
          <StatsBar />
        </div>
      </section>

      {/* Top destinations — featured card + side stack */}
      <section id="destinations" className="container-x section-pad scroll-mt-24">
        <TopDestinations />
      </section>

      {/* Popular packages */}
      <section className="container-x section-pad !pt-0">
        <PopularPackages />
      </section>

      <Marquee />

      {/* Four pillars */}
      <section className="container-x section-pad ">
        <SectionHeading
          eyebrow="Why travel with us"
          title="Exploring,"
          accent="made effortless."
          text="Nearly half a million attractions, hotels & more — with a team that has planned journeys from Dubai since 1996."
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar, i) => {
            const Icon = pillarIcons[i];
            return (
              <Reveal key={pillar.title} delay={i * 0.08}>
                <article className="tile group h-full p-7">
                  <span className="grid h-14 w-14 place-items-center rounded-[10px] bg-accent-soft text-accent-strong transition-colors duration-300 group-hover:bg-accent group-hover:text-[#0f1215]">
                    <Icon size={26} strokeWidth={1.7} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-ink">{pillar.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pillar.text}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Activities */}
      <section className="container-x section-pad !pt-0">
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
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f1215]/85 via-[#0f1215]/60 to-[#0f1215]/35" aria-hidden />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--color-bg)] to-transparent" aria-hidden />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-bg)] to-transparent" aria-hidden />
        <div className="container-x relative py-16 lg:py-24">
          <Reveal>
            <p className="eyebrow !text-white/85">
              What makes us different
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
              An angel team, wherever you roam.
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {differentiators.map((d, i) => {
              const Icon = diffIcons[i];
              return (
                <Reveal key={d.title} delay={i * 0.08}>
                  <article className="h-full rounded-[14px] border border-white/12 bg-[#171b20]/92 rounded-[14px] p-7 text-white">
                    <Icon size={28} strokeWidth={1.6} className="text-accent" />
                    <h3 className="mt-4 font-display text-2xl font-bold">{d.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/80">{d.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Branches teaser */}
      <section className="container-x section-pad ">
        <Reveal>
          <div className="card overflow-hidden rounded-[14px] p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="max-w-xl">
                <h2 className="font-display text-3xl font-bold text-ink sm:text-4xl">
                  One team, ten branches.
                </h2>
                <p className="mt-3 leading-relaxed text-muted">
                  From our Deira, Dubai headquarters to {branches.slice(1).map((b) => b.city.split(",")[0]).join(", ")} —
                  walk in, call, or message us. We speak your language of travel.
                </p>
              </div>
              <Link href="/branches" className="btn-primary flex min-h-[52px] items-center gap-2 px-6 py-3.5 font-bold">
                Find your branch <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section id="faq" className="container-x section-pad scroll-mt-24">
        <Faq />
      </section>

      {/* Enquiry */}
      <section id="enquire" className="container-x section-pad scroll-mt-24">
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="lg:sticky lg:top-32">
            <SectionHeading
              eyebrow="Start your journey"
              title="Tell us where"
              accent="your heart points."
              text={`Share a few details and our ${SITE.legalName} team will craft your trip — or reach us instantly on WhatsApp at ${SITE.hq.whatsappDisplay}.`}
            />
            <Reveal delay={0.2} className="mt-8 hidden overflow-hidden rounded-[14px] lg:block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[14px]">
                <Image src={IMAGES.dubaiFountain} alt="Dubai Fountain and Burj Khalifa at night" fill quality={85} sizes="(max-width:1024px) 100vw, 40vw" className="object-cover" />
                <span className="tag absolute bottom-4 left-4">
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
