import Link from "next/link";
import { Compass, ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center px-5 pb-24 pt-44 text-center">
      <span className="grid h-20 w-20 place-items-center rounded-[14px] bg-accent-soft text-accent-strong">
        <Compass size={38} />
      </span>
      <p className="eyebrow mt-8">404 · Off the map</p>
      <h1 className="mt-4 font-display text-5xl font-bold leading-tight text-ink sm:text-6xl">
        This route doesn&apos;t exist — yet.
      </h1>
      <p className="mt-5 max-w-md leading-relaxed text-muted">
        The page you are looking for has wandered off. Let us take you somewhere
        better: Baku, Tbilisi or Dubai.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <Link href="/" className="flex items-center gap-2 btn-primary min-h-[52px] px-6 py-3.5 font-bold transition-transform">
          Back home <ArrowRight size={17} />
        </Link>
        <Link href="/packages" className="btn-secondary min-h-[52px] !px-6">
          Browse packages
        </Link>
      </div>
    </section>
  );
}
