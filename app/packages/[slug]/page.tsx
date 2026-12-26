import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, XCircle, MapPin, Clock, MessageCircle } from "lucide-react";
import { packages, destinations, formatAed, whatsappLink, PRICE_BASIS } from "@/lib/data";
import { Reveal, SectionHeading, PackageCard, PriceTag } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) return { title: "Package not found" };
  return {
    title: `${pkg.title} Package — from ${formatAed(pkg.priceAed)}`,
    description: pkg.summary,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      url: `/packages/${pkg.slug}`,
      title: `${pkg.title} | Middle East Holidays`,
      description: pkg.summary,
      images: [pkg.image],
    },
  };
}

export default async function PackagePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = packages.find((p) => p.slug === slug);
  if (!pkg) notFound();
  const dest = destinations.find((d) => d.slug === pkg.destinationSlug);
  const others = packages.filter((p) => p.slug !== slug);

  return (
    <>
      {/* Cinematic package hero */}
      <section className="relative overflow-hidden">
        <Image src={pkg.image} alt={pkg.imageAlt} fill priority quality={90} sizes="100vw" className="kenburns object-cover" />
        <div className="absolute inset-0" style={{ background: "var(--hero-overlay)" }} />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-40 sm:pt-48">
          <Reveal>
            <p className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.26em] text-white/85">
              <Link href="/packages" className="hover:text-white">Packages</Link>
              <span aria-hidden>/</span>
              {dest && <Link href={`/destinations/${dest.slug}`} className="hover:text-white">{dest.country}</Link>}
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[1.02] text-white sm:text-6xl">{pkg.title}</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">{pkg.summary}</p>
            <div className="glass-dark mt-8 inline-flex flex-wrap items-center gap-x-6 gap-y-3 rounded-3xl px-6 py-4 text-white">
              <PriceTag price={pkg.priceAed} was={pkg.wasPriceAed} light />
              <span className="flex items-center gap-1.5 text-sm"><MapPin size={16} /> {pkg.city}</span>
              <span className="flex items-center gap-1.5 text-sm"><Clock size={16} /> {pkg.durationLabel}</span>
              <a
                href={whatsappLink(`Hello Middle East Holidays, I'm interested in the ${pkg.title} package (from ${pkg.priceAed} AED).`)}
                target="_blank" rel="noreferrer"
                className="flex min-h-[44px] items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95"
              >
                <MessageCircle size={16} /> Ask on WhatsApp
              </a>
              <p className="w-full text-xs leading-relaxed text-white/80">
                {PRICE_BASIS}
                {!pkg.itinerary && (
                  <> Duration, inclusions and the final price for this
                  customised trip are confirmed in your personalised quote.</>
                )}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14">
        <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_1fr]">
          <div>
            {/* Itinerary (only Baku publishes one — others are honest about it) */}
            {pkg.itinerary ? (
              <SectionHeading eyebrow="Day by day" title="Your" accent="itinerary." />
            ) : (
              <SectionHeading
                eyebrow="Personalised planning"
                title="Your personalised"
                accent="itinerary."
                text="This is a customised trip, not a fixed published schedule — we build the day-by-day plan around your dates, group and interests, and share it with your personalised quote."
              />
            )}
            {pkg.itinerary ? (
              <ol className="relative mt-10 space-y-0 border-l-2 border-dashed border-line pl-0">
                {pkg.itinerary.map((day, i) => (
                  <Reveal key={day.day} delay={i * 0.1}>
                    <li className="relative flex gap-5 pb-8 pl-8 last:pb-0">
                      <span className="absolute -left-[13px] top-1 grid h-6 w-6 place-items-center rounded-full bg-accent text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                      <div className="lift w-full rounded-3xl border border-line bg-surface p-6">
                        <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent-strong">{day.day}</p>
                        <h3 className="mt-1 font-display text-2xl text-ink">{day.title}</h3>
                      </div>
                    </li>
                  </Reveal>
                ))}
              </ol>
            ) : (
              <Reveal className="mt-8">
                <div className="rounded-[2rem] border border-dashed border-accent bg-accent-soft p-8">
                  <h3 className="font-display text-2xl text-ink">Tailored to you, not templated.</h3>
                  <p className="mt-2 leading-relaxed text-muted">{pkg.itineraryNote}</p>
                </div>
              </Reveal>
            )}

            {/* Inclusions / exclusions + standardised comparison fields */}
            <div className="mt-14">
              <SectionHeading
                eyebrow="Price & scope"
                title="What's included,"
                accent="what's not."
                text={PRICE_BASIS}
              />
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <Reveal>
                <div className="h-full rounded-[2rem] border border-line bg-surface p-7">
                  <h3 className="font-display text-2xl text-ink">Inclusions</h3>
                  <ul className="mt-4 space-y-3">
                    {pkg.inclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted">
                        <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="h-full rounded-[2rem] border border-line bg-surface p-7">
                  <h3 className="font-display text-2xl text-ink">Exclusions</h3>
                  <ul className="mt-4 space-y-3">
                    {pkg.exclusions.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-muted">
                        <XCircle size={19} className="mt-0.5 shrink-0 text-gold" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <Reveal className="mt-6">
              <div className="rounded-[2rem] border border-line bg-surface p-7">
                <h3 className="font-display text-2xl text-ink">At a glance</h3>
                <dl className="mt-5 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
                  {([
                    ["Duration", pkg.comparison.duration],
                    ["Flight", pkg.comparison.flight],
                    ["Hotel / nights", pkg.comparison.hotel],
                    ["Transfers", pkg.comparison.transfers],
                    ["Visa", pkg.comparison.visa],
                    ["Meals", pkg.comparison.meals],
                    ["Cancellation", pkg.comparison.cancellation],
                  ] as const).map(([label, value]) => (
                    <div key={label} className="flex items-start justify-between gap-4 border-b border-line pb-3">
                      <dt className="shrink-0 font-semibold text-ink">{label}</dt>
                      <dd className="text-right leading-relaxed text-muted">{value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  Anything marked &ldquo;Confirmed in your personalised
                  quote&rdquo; is not specified in the published offer — we
                  confirm it for your dates and group size before you commit.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Sticky enquiry */}
          <div className="lg:sticky lg:top-28">
            <Reveal delay={0.1}>
              <h2 className="mb-5 font-display text-3xl text-ink">
                Enquire about <em className="text-gradient not-italic">this trip</em>
              </h2>
              <EnquiryForm prefill={{ packageSlug: pkg.slug, destination: dest?.country }} />
            </Reveal>
          </div>
        </div>

        <div className="mt-24">
          <SectionHeading eyebrow="More journeys" title="You may also" accent="love." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((p, i) => (
              <PackageCard key={p.slug} pkg={p} index={i} />
            ))}
          </div>
          <Reveal className="mt-10 text-center">
            <Link href="/packages" className="group inline-flex items-center gap-2 rounded-full border border-line bg-surface px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.04] active:scale-95">
              View all packages <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
