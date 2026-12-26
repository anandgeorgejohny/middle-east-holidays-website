"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sun, Moon, Menu, X, Phone, Mail, MapPin, MessageCircle, ArrowUpRight, Send, Check,
} from "lucide-react";
import { SITE, whatsappLink } from "@/lib/data";
import { logoLight, logoDark } from "@/lib/logo";

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */

export function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const current = document.documentElement.dataset.theme;
    setTheme(current === "dark" ? "dark" : "light");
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
      className="neu relative grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full text-ink transition-transform duration-300 hover:scale-105 active:scale-95"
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
          {dark ? <Sun size={18} className="text-gold" /> : <Moon size={18} className="text-teal" />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}

/* Logo: embedded data URIs (see lib/logo.ts) — swaps with the theme. */
export function Logo({ className = "h-10" }: { className?: string }) {
  const { theme } = useTheme();
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={theme === "dark" ? logoDark : logoLight}
      alt="Middle East Holidays"
      className={`${className} w-auto object-contain`}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Header                                                              */
/* ------------------------------------------------------------------ */

const NAV = [
  { href: "/", label: "Home" },
  { href: "/destinations", label: "Destinations" },
  { href: "/packages", label: "Packages" },
  { href: "/activities", label: "Activities" },
  { href: "/about", label: "About" },
  { href: "/branches", label: "Branches" },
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
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-2.5 transition-all duration-500 ${
          scrolled ? "glass" : "border border-transparent bg-transparent"
        }`}
      >
        <Link href="/" aria-label="Middle East Holidays — home" className="shrink-0">
          <Logo className="h-9 sm:h-11" />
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
                className={`relative rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                  active ? "text-accent-strong" : "text-ink/80 hover:text-ink"
                }`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent-soft"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link
            href="/contact"
            className="liquid-glass liquid-green group hidden min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold sm:flex"
            style={{ color: "var(--bg)" }}
          >
            Plan my trip
            <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="grid h-11 w-11 place-items-center rounded-full border border-line bg-surface text-ink lg:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Mobile menu — bottom-sheet feel */}
      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="glass mx-auto mt-2 max-w-7xl rounded-3xl p-3 lg:hidden"
          >
            {NAV.map((item, i) => (
              <motion.div
                key={item.href}
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.04 * i, duration: 0.3 }}
              >
                <Link
                  href={item.href}
                  className="flex items-center justify-between rounded-2xl px-4 py-3 font-display text-xl text-ink transition-colors hover:bg-accent-soft"
                >
                  {item.label}
                  <ArrowUpRight size={18} className="text-accent" />
                </Link>
              </motion.div>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2">
              <a href={SITE.hq.phoneHref} className="flex items-center justify-center gap-2 rounded-2xl border border-line bg-surface px-4 py-3 text-sm font-semibold text-ink">
                <Phone size={16} /> Call us
              </a>
              <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 rounded-2xl bg-accent px-4 py-3 text-sm font-semibold text-white">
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
/* Footer + newsletter                                                 */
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
      <p className="flex items-center gap-2 text-sm font-medium text-accent-strong">
        <Check size={16} /> You&apos;re on the list — travel inspiration coming your way.
      </p>
    );

  return (
    <div data-cta-hide>
    <form method="post" action="/api/newsletter" onSubmit={submit} className={`flex ${compact ? "" : "max-w-md"} overflow-hidden rounded-full border border-line bg-surface p-1.5 shadow-sm focus-within:border-accent`}>
      <label htmlFor="newsletter-email" className="sr-only">Email for travel inspiration</label>
      <input
        id="newsletter-email"
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email for travel inspiration"
        className="min-h-[44px] min-w-0 flex-1 bg-transparent px-3 text-base text-ink placeholder:text-muted focus:outline-none sm:text-sm"
      />
      <button
        type="submit"
        disabled={state === "sending"}
        className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95 disabled:opacity-60"
      >
        {state === "sending" ? "Joining…" : <>Join <Send size={14} /></>}
      </button>
    </form>
    {state === "error" && (
      <p role="alert" className="mt-2 text-sm font-medium text-red-600 dark:text-red-300">
        Subscription failed — please check your email and try again.
      </p>
    )}
    </div>
  );
}

export function Footer() {
  return (
    <footer data-cta-hide className="relative mt-24 border-t border-line bg-base2">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
        <div>
          <Logo className="h-14" />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
            {SITE.legalName} — a Dubai-based destination management company
            established in {SITE.established}, serving the {SITE.regions.join(", ")}.
          </p>
          <p className="mt-4 flex items-start gap-2 text-sm text-muted">
            <MapPin size={16} className="mt-0.5 shrink-0 text-accent" /> {SITE.hq.address}
          </p>
        </div>

        <nav aria-label="Explore">
          <h3 className="font-display text-lg text-ink">Explore</h3>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            {NAV.slice(1).map((i) => (
              <li key={i.href}><Link className="link-underline inline-block py-1.5 transition-colors hover:text-accent-strong" href={i.href}>{i.label}</Link></li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="font-display text-lg text-ink">Signature trips</h3>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            <li><Link className="inline-block py-1.5 hover:text-accent-strong" href="/packages/azerbaijan-baku">Azerbaijan (Baku) — from 1,100 AED</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-accent-strong" href="/packages/georgia-tbilisi">Georgia (Tbilisi) — from 1,200 AED</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-accent-strong" href="/packages/dubai-and-abu-dhabi">Dubai &amp; Abu Dhabi — from 666 AED</Link></li>
            <li><Link className="inline-block py-1.5 hover:text-accent-strong" href="/activities">Dubai activities</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-ink">Talk to a travel expert</h3>
          <ul className="mt-3 space-y-1 text-sm text-muted">
            <li><a className="flex items-center gap-2 py-1.5 hover:text-accent-strong" href={SITE.hq.phoneHref}><Phone size={15} className="text-accent" /> {SITE.hq.phoneDisplay}</a></li>
            <li><a className="flex items-center gap-2 py-1.5 hover:text-accent-strong" href={whatsappLink("Hello Middle East Holidays!")} target="_blank" rel="noreferrer"><MessageCircle size={15} className="text-accent" /> WhatsApp {SITE.hq.whatsappDisplay}</a></li>
            <li><a className="flex items-center gap-2 py-1.5 hover:text-accent-strong" href={`mailto:${SITE.hq.email}`}><Mail size={15} className="text-accent" /> {SITE.hq.email}</a></li>
          </ul>
          <div className="mt-6"><NewsletterForm compact /></div>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-5 py-5 text-xs text-muted">
          <p>© {new Date().getFullYear()} Middle East Holidays · {SITE.legalName}. All rights reserved.</p>
          <p>Since {SITE.established} · Dubai · 10 branches · 24/7 support</p>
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
    // Wait a frame so the new route's sections are in the DOM.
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
      <a href={whatsappLink("Hello Middle East Holidays, I'd like to plan a trip.")} target="_blank" rel="noreferrer" tabIndex={tab} className="liquid-glass liquid-green flex min-h-[48px] items-center justify-center gap-1.5 rounded-full py-3 text-sm font-semibold">
        <MessageCircle size={16} /> WhatsApp
      </a>
      <Link href="/contact" tabIndex={tab} className="glass flex min-h-[48px] items-center justify-center gap-1.5 rounded-full py-3 text-sm font-semibold text-ink">
        <Send size={16} /> Enquire
      </Link>
    </div>
  );
}
