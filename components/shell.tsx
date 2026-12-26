"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sun, Moon, Menu, X, Phone, Mail, MapPin, MessageCircle, ArrowRight,
  Search, Send, Check, Plane,
} from "lucide-react";
import { SITE, whatsappLink, IMAGES } from "@/lib/data";
import { logoLight, logoDark } from "@/lib/logo";
import { Reveal } from "./ui";
import { Magnetic } from "./materials";

/* ------------------------------------------------------------------ */
/* Theme — dark charcoal/emerald is the concept default; a stored     */
/* preference always wins (see no-flash script in app/layout.tsx).    */
/* ------------------------------------------------------------------ */

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "light" ? "light" : "dark");
  }, []);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("mett-theme", next); } catch { /* private mode */ }
    setTheme(next);
  };
  return { theme, toggle };
}

function ThemeToggle({ onDark = false }: { onDark?: boolean }) {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className={`glass relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 ${onDark ? "text-white" : "text-ink"}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ y: 14, opacity: 0, rotate: 60 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: -14, opacity: 0, rotate: -60 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid place-items-center"
        >
          {dark ? <Sun size={18} className="text-[#2fe673]" /> : <Moon size={18} className="text-accent-strong" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* Real brand logo (embedded data URIs, see lib/logo.ts). The concept's
   text logo is illustrative — this is their actual mark. `forceDark`
   pins the off-white variant over photography / the dark footer. */
export function Logo({ className = "h-10", forceDark = false }: { className?: string; forceDark?: boolean }) {
  const { theme } = useTheme();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={forceDark || theme === "dark" ? logoDark : logoLight}
      alt="Middle East Holidays"
      className={`${className} w-auto object-contain`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Header — floating liquid-glass capsule navigation (concept)        */
/* ------------------------------------------------------------------ */

const NAV = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/activities", label: "Experiences" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  /* Over the dark hero the bar is transparent with white text; once
     scrolled it becomes a more opaque glass capsule in theme colours. */
  const onDark = !scrolled || theme === "dark";

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-[1400px] items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled ? "glass" : "border border-transparent bg-transparent"
        }`}
      >
        <Link href="/" aria-label="Middle East Holidays — home" className="shrink-0 pl-1">
          <Logo className="h-9 sm:h-11" forceDark={onDark} />
        </Link>

        <nav
          aria-label="Primary"
          className={`hidden items-center gap-1 rounded-full p-1.5 lg:flex ${
            scrolled ? "" : "glass-dark"
          }`}
        >
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[44px] items-center rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "text-[#2fe673]"
                    : onDark
                      ? "text-white/85 hover:text-white"
                      : "text-ink/75 hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full border border-[#2fe673]/60 bg-[#2fe673]/15 shadow-[0_0_22px_-6px_rgba(47,230,115,0.8)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Magnetic className="hidden sm:block">
            <Link
              href="/destinations"
              aria-label="Search destinations"
              className={`glass grid h-11 w-11 place-items-center rounded-full transition-transform hover:scale-105 active:scale-95 ${onDark ? "text-white" : "text-ink"}`}
            >
              <Search size={18} />
            </Link>
          </Magnetic>
          <ThemeToggle onDark={onDark} />
          <Magnetic className="hidden md:block">
            <Link
              href="/contact"
              className="liquid-glass liquid-green group flex min-h-[44px] items-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-bold"
            >
              Book a Journey
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Magnetic>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className={`glass grid h-11 w-11 place-items-center rounded-full lg:hidden ${onDark ? "text-white" : "text-ink"}`}
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — glass sheet */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-[1400px] rounded-[1.75rem] p-3 lg:hidden"
          >
            {[...NAV, { href: "/branches", label: "Branches" }].map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.3 }}
              >
                <Link
                  href={item.href}
                  className="flex min-h-[48px] items-center justify-between rounded-2xl px-4 py-3 font-display text-xl font-semibold text-ink transition-colors hover:bg-accent-soft"
                >
                  {item.label}
                  <ArrowRight size={18} className="text-accent" />
                </Link>
              </motion.div>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={SITE.hq.phoneHref} className="flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink">
                <Phone size={16} /> Call us
              </a>
              <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" className="liquid-glass liquid-green flex min-h-[48px] items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-bold">
                <MessageCircle size={16} /> WhatsApp
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/* Footer + newsletter — concept: dunes + skyline band, dark wave,    */
/* five columns, contact strip, emerald sign-off. Real contact data   */
/* only; no payment badges, no invented socials/phone/email.          */
/* ------------------------------------------------------------------ */

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done")
    return (
      <p className="flex items-center gap-2 text-sm font-medium text-[#2fe673]" role="status">
        <Check size={16} /> You&apos;re on the list — travel inspiration coming your way.
      </p>
    );

  return (
    <div data-cta-hide>
    <form method="post" action="/api/newsletter" onSubmit={submit} className={`glass-dark flex ${compact ? "" : "max-w-md"} items-center gap-1 rounded-full p-1.5 focus-within:border-[#2fe673]/70`}>
      <Mail size={17} className="ml-3 shrink-0 text-white/70" aria-hidden />
      <label htmlFor="newsletter-email" className="sr-only">Email for travel inspiration</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="min-h-[44px] min-w-0 flex-1 bg-transparent px-2 text-base text-white placeholder:text-white/55 focus:outline-none sm:text-sm"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        aria-label="Subscribe to travel inspiration"
        className="liquid-glass liquid-green grid h-11 w-11 shrink-0 place-items-center rounded-full disabled:opacity-60"
      >
        {state === "sending" ? <span className="text-xs font-bold">…</span> : <ArrowRight size={18} />}
      </button>
    </form>
    {state === "error" && (
      <p role="alert" className="mt-2 text-sm font-medium text-red-300">
        Subscription failed — please check your email and try again.
      </p>
    )}
    </div>
  );
}

const FOOTER_COLS: { title: string; links: { label: string; href: string; external?: boolean }[] }[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Destinations", href: "/destinations" },
      { label: "Packages", href: "/packages" },
      { label: "Experiences", href: "/activities" },
      { label: "Branches", href: "/branches" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Branches", href: "/branches" },
      { label: "Why Choose Us", href: "/about#why" },
      { label: "FAQs", href: "/contact#faq" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "/contact" },
      { label: "FAQs", href: "/contact#faq" },
      { label: "Booking Support", href: whatsappLink("Hello Middle East Holidays, I need booking support."), external: true },
      { label: "Travel Requirements", href: "/contact" },
    ],
  },
];

export function Footer() {
  return (
    <footer data-cta-hide className="relative mt-24 overflow-hidden bg-[#07120d] text-white">
      {/* Desert dunes + Dubai skyline band with dark SVG wave transition */}
      <div className="relative h-[300px] sm:h-[400px]" aria-hidden>
        <Image
          src={IMAGES.dubai}
          alt=""
          fill quality={85} sizes="100vw"
          className="object-cover object-[62%_center]"
        />
        <div className="absolute inset-y-0 left-0 w-[72%] [mask-image:linear-gradient(to_right,black_52%,transparent_96%)]">
          <Image
            src={IMAGES.desert}
            alt=""
            fill quality={85} sizes="72vw"
            className="object-cover object-[30%_78%]"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#07120d]/55 via-transparent to-transparent" />
        <svg
          className="absolute inset-x-0 bottom-0 h-[46%] w-full"
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          aria-hidden
        >
          <path
            d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95 L1440,220 L0,220 Z"
            fill="#07120d"
          />
          <path
            d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95"
            fill="none" stroke="rgba(47,230,115,0.35)" strokeWidth="1.5"
          />
          <path
            className="wave-light"
            d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95"
            fill="none" stroke="#2fe673" strokeWidth="2.5" strokeLinecap="round"
          />
          <path
            d="M0,185 C300,120 560,215 900,160 C1150,120 1300,175 1440,150"
            fill="none" stroke="rgba(47,230,115,0.16)" strokeWidth="1.5"
          />
        </svg>
      </div>

      <div className="relative bg-gradient-to-b from-[#07120d] to-[#0b1a13]">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-14 pt-4 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr]">
          <Reveal>
            <Logo className="h-14" forceDark />
            <p className="mt-5 max-w-xs leading-relaxed text-white/75">
              Your trusted travel partner for extraordinary journeys across
              the Middle East and beyond.
            </p>
            <p className="mt-3 text-sm text-white/55">
              {SITE.legalName} · since {SITE.established}
            </p>
            <div className="mt-6 flex gap-3">
              <Magnetic>
                <a
                  href={whatsappLink("Hello Middle East Holidays!")}
                  target="_blank" rel="noreferrer"
                  aria-label={`WhatsApp ${SITE.hq.whatsappDisplay}`}
                  className="glass-dark grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:text-[#2fe673]"
                >
                  <MessageCircle size={18} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={SITE.hq.phoneHref}
                  aria-label={`Call ${SITE.hq.phoneDisplay}`}
                  className="glass-dark grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:text-[#2fe673]"
                >
                  <Phone size={18} />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href={`mailto:${SITE.hq.email}`}
                  aria-label={`Email ${SITE.hq.email}`}
                  className="glass-dark grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:text-[#2fe673]"
                >
                  <Mail size={18} />
                </a>
              </Magnetic>
            </div>
          </Reveal>

          {FOOTER_COLS.map((col, i) => (
            <Reveal key={col.title} delay={0.08 * (i + 1)}>
              <nav aria-label={col.title}>
                <h3 className="font-display text-lg font-semibold text-white">{col.title}</h3>
                <ul className="mt-4 space-y-1 text-[15px] text-white/72">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.external ? (
                        <a
                          href={link.href} target="_blank" rel="noreferrer"
                          className="link-underline inline-block py-1.5 transition-colors hover:text-[#2fe673]"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="link-underline inline-block py-1.5 transition-colors hover:text-[#2fe673]"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </nav>
            </Reveal>
          ))}

          <Reveal delay={0.32}>
            <h3 className="font-display text-lg font-semibold text-white">Stay in the loop</h3>
            <p className="mt-4 leading-relaxed text-white/75">
              Get travel inspiration, exclusive offers and the latest packages.
            </p>
            <div className="mt-5"><NewsletterForm compact /></div>
          </Reveal>
        </div>

        {/* Contact strip — real HQ details */}
        <div className="border-t border-white/10">
          <div className="mx-auto grid max-w-7xl gap-4 px-5 py-7 text-[15px] sm:grid-cols-3">
            <p className="flex items-start gap-2.5">
              <MapPin size={18} className="mt-0.5 shrink-0 text-[#2fe673]" aria-hidden />
              <span>
                <span className="font-semibold">Head Office – Dubai, UAE</span>
                <span className="block text-sm text-white/60">{SITE.hq.address}</span>
              </span>
            </p>
            <a href={SITE.hq.phoneHref} className="flex min-h-[44px] items-center gap-2.5 font-medium transition-colors hover:text-[#2fe673]">
              <Phone size={18} className="shrink-0 text-[#2fe673]" aria-hidden /> {SITE.hq.phoneDisplay}
            </a>
            <a href={`mailto:${SITE.hq.email}`} className="flex min-h-[44px] items-center gap-2.5 break-all font-medium transition-colors hover:text-[#2fe673]">
              <Mail size={18} className="shrink-0 text-[#2fe673]" aria-hidden /> {SITE.hq.email}
            </a>
          </div>
        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm text-white/65">
            <p>© {new Date().getFullYear()} Middle East Holidays. All rights reserved.</p>
            <p className="flex items-center gap-2">
              Designed for curious travellers
              <svg width="52" height="18" viewBox="0 0 52 18" fill="none" aria-hidden className="overflow-visible">
                <path className="plane-trail" d="M2 15 C16 4 30 3 44 7" stroke="#2fe673" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
              <Plane size={17} className="-ml-3 rotate-45 text-[#2fe673]" aria-hidden />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

/**
 * Sticky mobile quick-action bar — designed to NEVER obscure content
 * (audit P1, 390x844 overlap):
 *  - hidden until the user scrolls past the hero (~600px), so it can
 *    never cover the hero search controls near the top of the page;
 *  - auto-hides (slides down + pointer-events-none + removed from tab
 *    order) whenever a [data-cta-hide] region intersects the viewport —
 *    hero search, enquiry/newsletter forms, contact cards and footer;
 *  - main has mobile bottom padding and the layout keeps a safe-area
 *    spacer, so end-of-page content always clears the bar.
 */
export function MobileCta() {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const intersecting = useRef(new Set<Element>());

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    intersecting.current.clear();
    setBlocked(false);
    let observer: IntersectionObserver | null = null;
    const raf = requestAnimationFrame(() => {
      const targets = document.querySelectorAll("[data-cta-hide]");
      if (!targets.length) return;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) intersecting.current.add(entry.target);
            else intersecting.current.delete(entry.target);
          }
          setBlocked(intersecting.current.size > 0);
        },
        { threshold: 0 }
      );
      targets.forEach((t) => observer!.observe(t));
    });
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
    };
  }, [pathname]);

  const visible = pastHero && !blocked;
  const tab = visible ? 0 : -1;
  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-3 z-50 grid grid-cols-3 gap-2 transition-all duration-500 ease-out motion-reduce:transition-none lg:hidden ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-[180%] opacity-0"
      }`}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
    >
      <a href={SITE.hq.phoneHref} tabIndex={tab} className="glass flex min-h-[48px] items-center justify-center gap-1.5 rounded-full py-3 text-sm font-semibold text-ink">
        <Phone size={16} /> Call
      </a>
      <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" tabIndex={tab} className="liquid-glass liquid-green flex min-h-[48px] items-center justify-center gap-1.5 rounded-full py-3 text-sm font-bold">
        <MessageCircle size={16} /> WhatsApp
      </a>
      <Link href="/contact" tabIndex={tab} className="glass flex min-h-[48px] items-center justify-center gap-1.5 rounded-full py-3 text-sm font-semibold text-ink">
        <Send size={16} /> Enquire
      </Link>
    </div>
  );
}
