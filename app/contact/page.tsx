import type { Metadata } from "next";
import { MapPin, Phone, Mail, MessageCircle, Clock3 } from "lucide-react";
import { SITE, whatsappLink, IMAGES } from "@/lib/data";
import { PageHero, Reveal } from "@/components/ui";
import { EnquiryForm } from "@/components/enquiry-form";
import { Faq } from "@/components/home";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact & Enquire",
  description: "Let's connect and talk about your travel dreams. Middle East Holidays, Al Dar Building, Deira, Dubai — +971 4 222 2299, WhatsApp +971 52 633 6559, 24/7 support.",
  openGraph: { url: "/contact", title: "Contact | Middle East Holidays", description: "Plan your travel dreams with our Dubai team — 24/7 support." },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{
    destination?: string; package?: string; activity?: string;
    date?: string; travellers?: string; budget?: string;
  }>;
}) {
  const sp = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        breadcrumb="Contact"
        title="Let's talk about"
        accent="your travel dreams."
        text="Talk about and plan what your travel dreams are this year — we will help you make them come true."
        image={IMAGES.tbilisiHero}
        imageAlt="Tbilisi, Georgia — Narikala Fortress and old town rooftops"
      />
      <section className="mx-auto max-w-7xl px-5 py-16">
        <div data-cta-hide className="grid items-start gap-12 lg:grid-cols-[1fr_1.35fr]">
          <div className="space-y-4 lg:sticky lg:top-28">
            <Reveal>
              <div className="glass rounded-[2rem] p-7">
                <h2 className="font-display text-2xl text-ink">{SITE.legalName}</h2>
                <ul className="mt-5 space-y-4 text-muted">
                  <li className="flex items-start gap-3"><MapPin size={19} className="mt-0.5 shrink-0 text-accent" /> {SITE.hq.address}</li>
                  <li><a href={SITE.hq.phoneHref} className="-mx-2 flex min-h-[44px] items-center gap-3 rounded-xl px-2 py-2 font-medium text-ink hover:bg-accent-soft hover:text-accent-strong"><Phone size={19} className="shrink-0 text-accent" /> {SITE.hq.phoneDisplay}</a></li>
                  <li>
                    <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" className="-mx-2 flex min-h-[44px] items-center gap-3 rounded-xl px-2 py-2 font-medium text-ink hover:bg-accent-soft hover:text-accent-strong">
                      <MessageCircle size={19} className="shrink-0 text-accent" /> WhatsApp {SITE.hq.whatsappDisplay}
                    </a>
                  </li>
                  <li><a href={`mailto:${SITE.hq.email}`} className="-mx-2 flex min-h-[44px] items-center gap-3 break-all rounded-xl px-2 py-2 font-medium text-ink hover:bg-accent-soft hover:text-accent-strong"><Mail size={19} className="shrink-0 text-accent" /> {SITE.hq.email}</a></li>
                  <li className="flex items-center gap-3"><Clock3 size={19} className="text-accent" /> Support available 24/7</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <a
                href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")}
                target="_blank" rel="noreferrer"
                className="liquid-glass liquid-green flex min-h-[52px] items-center justify-center gap-2 rounded-full px-6 py-4 font-bold transition-transform hover:scale-[1.02] active:scale-95"
              >
                <MessageCircle size={19} /> Message us on WhatsApp
              </a>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <EnquiryForm
              prefill={{
                destination: sp.destination,
                packageSlug: sp.package,
                activity: sp.activity,
                travelDate: sp.date,
                travellers: sp.travellers,
                budget: sp.budget,
              }}
            />
          </Reveal>
        </div>
        <div id="faq" className="mt-24 scroll-mt-28"><Faq /></div>
      </section>
    </>
  );
}
