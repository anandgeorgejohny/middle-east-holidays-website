"use client";

/**
 * Site shell — restrained professional system (2026-12-29 note).
 * Header: floating glass nav capsule (radius 16px; glass allowed
 * here, search module and modals). Footer: clean dark surface with
 * animated wave transition (subtle emerald light, reduced-motion off).
 * Mobile CTA behaviour preserved from the audit fix.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  Sun, Moon, Menu, X, Phone, Mail, MapPin, MessageCircle, ArrowRight,
  Search, Send, Check,
} from "lucide-react";
import Image from "next/image";
import { SITE, whatsappLink, IMAGES } from "@/lib/data";
import { logoLight, logoDark } from "@/lib/logo";
import { Reveal } from "./ui";

/* Theme — dark-first; a stored preference always wins. */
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

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const dark = theme === "dark";
  return (
    <button
      onClick={toggle}
      aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
      aria-pressed={dark}
      className="icon-btn shrink-0"
    >
      {dark ? <Sun size={18} aria-hidden /> : <Moon size={18} aria-hidden />}
    </button>
  );
}

/* Real brand logo, unchanged. Clear space ≥0.5× triangle height is
   provided by the padding at each usage site. Black+green on light,
   reversed off-white+green on dark. */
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

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="sticky top-3 z-50 px-3 sm:px-5">
      <div className={`site-header mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-3 py-2 sm:px-4 ${scrolled ? "is-scrolled" : ""}`}>
        <Link href="/" aria-label="Middle East Holidays — home" className="shrink-0 p-1.5">
          <Logo className="h-9 sm:h-10" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => {
            const active =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[44px] items-center rounded-[8px] px-3.5 py-2 text-sm transition-colors ${
                  active
                    ? "bg-accent-soft font-semibold text-ink shadow-[inset_0_-2px_0_var(--color-accent)]"
                    : "font-medium text-secondary hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/destinations" aria-label="Search destinations" className="icon-btn hidden sm:grid">
            <Search size={18} aria-hidden />
          </Link>
          <ThemeToggle />
          <Link href="/contact" className="btn-primary hidden md:inline-flex">
            Book a Journey
            <ArrowRight size={16} aria-hidden />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="icon-btn lg:hidden"
          >
            {open ? <X size={19} aria-hidden /> : <Menu size={19} aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label="Mobile" className="glass mx-auto mt-2 max-w-[1280px] rounded-[14px] lg:hidden">
          <div className="px-4 py-3">
            {[...NAV, { href: "/branches", label: "Branches" }].map((item) => {
              const active =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-[48px] items-center justify-between rounded-[8px] px-3 py-3 text-base ${
                    active ? "bg-accent-soft font-semibold text-ink" : "font-medium text-secondary"
                  }`}
                >
                  {item.label}
                  <ArrowRight size={16} className="text-muted" aria-hidden />
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 pb-2">
              <a href={SITE.hq.phoneHref} className="btn-secondary">
                <Phone size={16} aria-hidden /> Call us
              </a>
              <a
                href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")}
                target="_blank" rel="noreferrer"
                className="btn-primary"
              >
                <MessageCircle size={16} aria-hidden /> WhatsApp
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

/* Newsletter — existing API, method=post, radius-8 input + accent button */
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
      <p className="flex items-center gap-2 text-sm font-medium text-ink" role="status">
        <Check size={16} className="text-accent" aria-hidden /> You&apos;re on the list — travel inspiration coming your way.
      </p>
    );

  return (
    <div data-cta-hide>
      <form
        method="post" action="/api/newsletter" onSubmit={submit}
        className={`flex ${compact ? "" : "max-w-md"} items-stretch gap-2`}
      >
        <label htmlFor="newsletter-email" className="sr-only">Email for travel inspiration</label>
        <input
          id="newsletter-email"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="input min-w-0 flex-1"
        />
        <button
          type="submit"
          disabled={state === "sending"}
          aria-label="Subscribe to travel inspiration"
          className="btn-primary shrink-0 !px-4"
        >
          {state === "sending" ? "…" : <ArrowRight size={18} aria-hidden />}
        </button>
      </form>
      {state === "error" && (
        <p role="alert" className="mt-2 text-sm font-medium text-error">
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

/* Footer: clean dark surface + animated wave, real contacts only */
export function Footer() {
  return (
    <footer data-cta-hide className="mt-20 bg-surface text-ink">
      {/* Desert + skyline band with animated wave into the footer surface */}
      <div className="relative h-[240px] overflow-hidden bg-base sm:h-[320px]" aria-hidden>
        <Image src={IMAGES.dubai} alt="" fill quality={85} sizes="100vw" className="object-cover object-[62%_center]" />
        <div className="absolute inset-y-0 left-0 w-[72%] [mask-image:linear-gradient(to_right,black_52%,transparent_96%)]">
          <Image src={IMAGES.desert} alt="" fill quality={85} sizes="72vw" className="object-cover object-[30%_78%]" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0f1215]/45 via-transparent to-transparent" />
        <svg className="absolute inset-x-0 bottom-0 h-[52%] w-full" viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden>
          <path d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95 L1440,220 L0,220 Z" fill="var(--color-surface)" />
          <path d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95" fill="none" stroke="rgba(24,164,75,0.28)" strokeWidth="1.5" />
          <path className="wave-light" d="M0,150 C240,70 420,190 720,120 C1020,50 1200,150 1440,95" fill="none" stroke="#18a44b" strokeWidth="2" strokeLinecap="round" />
          <path d="M0,185 C300,120 560,215 900,160 C1150,120 1300,175 1440,150" fill="none" stroke="rgba(24,164,75,0.14)" strokeWidth="1.5" />
        </svg>
      </div>
      <div className="container-x grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1.5fr] lg:gap-8">
        <Reveal>
          <div className="p-1.5 -m-1.5 inline-block">
            <Logo className="h-12" />
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            Your trusted travel partner for extraordinary journeys across
            the Middle East and beyond.
          </p>
          <p className="mt-2 text-sm text-muted">
            {SITE.legalName} · since {SITE.established}
          </p>
          <div className="mt-5 flex gap-2">
            <a
              href={whatsappLink("Hello Middle East Holidays!")}
              target="_blank" rel="noreferrer"
              aria-label={`WhatsApp ${SITE.hq.whatsappDisplay}`}
              className="icon-btn"
            >
              <MessageCircle size={18} aria-hidden />
            </a>
            <a href={SITE.hq.phoneHref} aria-label={`Call ${SITE.hq.phoneDisplay}`} className="icon-btn">
              <Phone size={18} aria-hidden />
            </a>
            <a href={`mailto:${SITE.hq.email}`} aria-label={`Email ${SITE.hq.email}`} className="icon-btn">
              <Mail size={18} aria-hidden />
            </a>
          </div>
        </Reveal>

        {FOOTER_COLS.map((col, i) => (
          <Reveal key={col.title} delay={0.08 * (i + 1)}>
            <nav aria-label={col.title}>
              <h3 className="font-display text-base font-bold text-ink">{col.title}</h3>
              <ul className="mt-3 text-[15px] text-muted">
                {col.links.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a href={link.href} target="_blank" rel="noreferrer" className="link-underline inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-ink">
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="link-underline inline-flex min-h-[44px] items-center py-1 transition-colors hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          </Reveal>
        ))}

        <Reveal delay={0.24}>
          <h3 className="font-display text-base font-bold text-ink">Stay in the loop</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Get travel inspiration, exclusive offers and the latest packages.
          </p>
          <div className="mt-4"><NewsletterForm compact /></div>
        </Reveal>
      </div>

      <div className="border-t border-line">
        <div className="container-x grid gap-4 py-6 text-[15px] sm:grid-cols-3">
          <p className="flex items-start gap-2.5">
            <MapPin size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
            <span>
              <span className="font-semibold">Head Office – Dubai, UAE</span>
              <span className="block text-sm text-muted">{SITE.hq.address}</span>
            </span>
          </p>
          <a href={SITE.hq.phoneHref} className="flex min-h-[44px] items-center gap-2.5 font-medium transition-colors hover:text-ink">
            <Phone size={18} className="shrink-0 text-accent" aria-hidden /> {SITE.hq.phoneDisplay}
          </a>
          <a href={`mailto:${SITE.hq.email}`} className="flex min-h-[44px] items-center gap-2.5 break-all font-medium transition-colors hover:text-ink">
            <Mail size={18} className="shrink-0 text-accent" aria-hidden /> {SITE.hq.email}
          </a>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="container-x flex flex-wrap items-center justify-between gap-3 py-5 text-sm text-muted">
          <p>© {new Date().getFullYear()} Middle East Holidays. All rights reserved.</p>
          <p>Designed for curious travellers</p>
        </div>
      </div>
    </footer>
  );
}

/**
 * Sticky mobile quick-action bar — never obscures content (audit P1):
 * hidden until past the hero, auto-hides over [data-cta-hide] regions,
 * removed from tab order while hidden, safe-area aware.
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
      className={`fixed inset-x-3 z-50 grid grid-cols-3 gap-2 transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none lg:hidden ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-[180%] opacity-0"
      }`}
      style={{ bottom: "calc(env(safe-area-inset-bottom, 0px) + 0.75rem)" }}
    >
      <a href={SITE.hq.phoneHref} tabIndex={tab} className="btn-secondary min-h-[48px] shadow-lg">
        <Phone size={16} aria-hidden /> Call
      </a>
      <a
        href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")}
        target="_blank" rel="noreferrer" tabIndex={tab}
        className="btn-primary min-h-[48px] shadow-lg"
      >
        <MessageCircle size={16} aria-hidden /> WhatsApp
      </a>
      <Link href="/contact" tabIndex={tab} className="btn-secondary min-h-[48px] shadow-lg">
        <Send size={16} aria-hidden /> Enquire
      </Link>
    </div>
  );
}
