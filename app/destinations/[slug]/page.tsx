import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { destinations, packages, activities } from "@/lib/data";
import { PageHero, PackageCard, ActivityCard, SectionHeading, Reveal, DestinationCard } from "@/components/ui";

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) return { title: "Destination not found" };
  return {
    title: `${dest.country} Tours`,
    description: dest.blurb,
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: { url: `/destinations/${dest.slug}`, title: `${dest.country} | Middle East Holidays`, description: dest.blurb, images: [dest.image] },
  };
}

export default async function DestinationPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const dest = destinations.find((d) => d.slug === slug);
  if (!dest) notFound();

  const destPackages = packages.filter((p) => p.destinationSlug === slug);
  const destActivities = slug === "dubai" ? activities : [];
  const others = destinations.filter((d) => d.slug !== slug);

  return (
    <>
      <PageHero
        eyebrow={`${dest.city} · Signature destination`}
        title={dest.country}
        accent="awaits."
        text={dest.headline}
        image={dest.image}
        imageAlt={dest.imageAlt}
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <h2 className="font-display text-4xl leading-tight text-ink">
              Discover {dest.country} <em className="text-gradient not-italic">with our special tours</em>
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">{dest.longBlurb}</p>
            <Link
              href={`/contact?destination=${encodeURIComponent(dest.country)}`}
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-semibold text-white transition-transform hover:scale-[1.04] active:scale-95"
            >
              Plan my {dest.country} trip
              <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="rounded-[2rem] border border-line bg-surface p-7">
              <h3 className="font-display text-2xl text-ink">Highlights</h3>
              <ul className="mt-4 space-y-3">
                {dest.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-muted">
                    <CheckCircle2 size={19} className="mt-0.5 shrink-0 text-accent" /> {h}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {destPackages.length > 0 && (
          <div className="mt-20">
            <SectionHeading eyebrow="Packages" title={`${dest.country} journeys,`} accent="ready to book." />
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {destPackages.map((pkg, i) => (
                <PackageCard key={pkg.slug} pkg={pkg} index={i} />
              ))}
            </div>
          </div>
        )}

        {destActivities.length > 0 && (
          <div className="mt-20">
            <SectionHeading eyebrow="Activities" title="Add the" accent="icons." />
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {destActivities.map((a, i) => (
                <ActivityCard key={a.slug} activity={a} index={i} />
              ))}
            </div>
          </div>
        )}

        <div className="mt-20">
          <SectionHeading eyebrow="Keep exploring" title="Other" accent="signatures." />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {others.map((d, i) => (
              <DestinationCard key={d.slug} dest={d} index={i} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
