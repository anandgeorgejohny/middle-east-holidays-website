import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Building2 } from "lucide-react";
import { branches, SITE, whatsappLink, IMAGES } from "@/lib/data";
import { PageHero, Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  alternates: { canonical: "/branches" },
  title: "Our Branches",
  description: "Middle East Holidays branches: Dubai HQ (Deira), Colombo, Manila, Bangalore, Perinthalmanna, Calicut, Chennai, Vadakkancherry, Mangalore and Mumbai.",
  openGraph: { url: "/branches", title: "Branches | Middle East Holidays", description: "10 branches — Dubai HQ plus India, Sri Lanka and Philippines." },
};

const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, "")}`;

export default function BranchesPage() {
  return (
    <>
      <PageHero
        eyebrow="Middle East branches"
        breadcrumb="Branches"
        title="Close to you,"
        accent="wherever you are."
        text="Ten branches across the UAE, India, Sri Lanka and the Philippines — walk in, call, or message us on WhatsApp."
        image={IMAGES.dubaiHero}
        imageAlt="Dubai skyline with the Burj Khalifa at dusk"
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <SectionHeading eyebrow="Find us" title="Every branch," accent="one team." text={`Head office: ${SITE.hq.address} · ${SITE.hq.phoneDisplay} · WhatsApp ${SITE.hq.whatsappDisplay}`} />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch, i) => (
            <Reveal key={branch.slug} delay={(i % 3) * 0.1}>
              <article data-cursor="Visit" className={`lift tile-spotlight relative flex h-full flex-col overflow-hidden rounded-[1.75rem] p-7 ${branch.isHQ ? "border border-accent bg-accent-soft" : "neu"}`}>
                <div className="flex items-start justify-between gap-3">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-surface text-accent-strong shadow-sm">
                    <Building2 size={22} />
                  </span>
                  {branch.isHQ && (
                    <span className="rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#04240f]">Head office</span>
                  )}
                </div>
                <h3 className="mt-4 font-display text-2xl text-ink">{branch.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-muted">{branch.city} · {branch.country}</p>
                <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-muted">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-accent" /> {branch.address}
                </p>
                <div className="mt-2 text-sm">
                  {branch.phones.map((phone) => (
                    <a key={phone} href={telHref(phone)} className="-mx-2 flex min-h-[44px] items-center gap-2 rounded-xl px-2 py-2 font-medium text-ink transition-colors hover:bg-accent-soft hover:text-accent-strong">
                      <Phone size={15} className="shrink-0 text-accent" /> {phone}
                    </a>
                  ))}
                  <a href={`mailto:${branch.email}`} className="-mx-2 flex min-h-[44px] items-center gap-2 break-all rounded-xl px-2 py-2 font-medium text-ink transition-colors hover:bg-accent-soft hover:text-accent-strong">
                    <Mail size={15} className="shrink-0 text-accent" /> {branch.email}
                  </a>
                </div>
                <div className="mt-auto flex gap-2 pt-6">
                  <a href={telHref(branch.phones[0])} className="flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-transform hover:scale-[1.03] active:scale-95">
                    <Phone size={15} /> Call
                  </a>
                  <a href={`mailto:${branch.email}?subject=${encodeURIComponent("Travel enquiry — Middle East Holidays " + branch.city)}`} className="liquid-glass liquid-green flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold">
                    <Mail size={15} /> Email
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14">
          <div className="glass flex flex-wrap items-center justify-between gap-6 rounded-[2rem] p-8 sm:p-10">
            <div>
              <h2 className="font-display text-3xl text-ink">Prefer WhatsApp?</h2>
              <p className="mt-2 max-w-lg text-muted">Message our Dubai team at {SITE.hq.whatsappDisplay} — we reply personally, 24/7.</p>
            </div>
            <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" className="liquid-glass liquid-green flex min-h-[52px] items-center gap-2 rounded-full px-6 py-3.5 font-semibold">
              <MessageCircle size={18} /> Chat now
            </a>
          </div>
        </Reveal>
      </section>
    </>
  );
}
