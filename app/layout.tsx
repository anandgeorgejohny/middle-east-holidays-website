import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Manrope } from "next/font/google";
import { Header, Footer, MobileCta } from "@/components/shell";
import { CursorMount } from "@/components/cursor-mount";
import { SITE } from "@/lib/data";
import "./globals.css";

/* Concept typography: Instrument Sans headings + Manrope body. */
const instrument = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  alternates: { canonical: "/" },
  title: {
    default: "Middle East Holidays — Find Your Special Tour Today",
    template: "%s | Middle East Holidays",
  },
  description:
    "Middle East Holidays (Mett Tourism LLC), Dubai's destination management company since 1996. Signature tours to Azerbaijan (Baku), Georgia (Tbilisi) and Dubai & Abu Dhabi from 666 AED, with 24/7 support and 10 branches.",
  keywords: [
    "Middle East Holidays", "Mett Tourism", "Dubai tours", "Baku package",
    "Tbilisi package", "Azerbaijan tour", "Georgia tour", "Dubai Abu Dhabi package",
    "destination management company UAE",
  ],
  openGraph: {
    type: "website",
    siteName: "Middle East Holidays",
    title: "Middle East Holidays — Find Your Special Tour Today",
    description:
      "Signature journeys to Azerbaijan, Georgia and the Emirates since 1996. Packages from 666 AED, 24/7 support, 10 branches.",
    url: SITE.url,
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover", // enables env(safe-area-inset-*) for the mobile CTA
};

/* No-flash theme init: dark charcoal/emerald is the concept default;
   a stored preference always wins over the default. */
const themeScript = `(function(){try{var t=localStorage.getItem('mett-theme');if(t!=='dark'&&t!=='light'){t='dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${instrument.variable} ${manrope.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="bg-base font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-[#04240f]">
          Skip to content
        </a>
        <Header />
        <main id="main" className="pb-[calc(env(safe-area-inset-bottom,0px)+6rem)] lg:pb-0">{children}</main>
        <Footer />
        <MobileCta />
        <CursorMount />
        <div className="h-24 lg:hidden" style={{ height: "calc(env(safe-area-inset-bottom, 0px) + 5.5rem)" }} aria-hidden />
      </body>
    </html>
  );
}
