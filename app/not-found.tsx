import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-24 pt-44 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-full bg-accent-soft text-accent-strong">
        <Compass size={38} />
      </span>
      <p className="mt-8 text-xs font-bold uppercase tracking-[0.3em] text-accent-strong">404 · Off the map</p>
      <h1 className="mt-4 font-display text-5xl leading-tight text-ink sm:text-6xl">
        This route doesn&apos;t <em className="text-gradient">exist — yet.</em>
      </h1>
      <p className="mt-5 max-w-md leading-relaxed text-muted">
        The page you are looking for has wandered off. Let us take you somewhere
        better: Baku, Tbilisi or Dubai.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="flex items-center gap-2 liquid-glass liquid-green min-h-[52px] rounded-full px-6 py-3.5 font-bold transition-transform hover:scale-[1.04] active:scale-95">
          Back home <ArrowRight size={17} />
        </Link>
        <Link href="/packages" className="glass flex min-h-[52px] items-center rounded-full px-6 py-3.5 font-semibold text-ink transition-transform hover:scale-[1.04] active:scale-95">
          Browse packages
        </Link>
      </div>
    </section>
  );
}
