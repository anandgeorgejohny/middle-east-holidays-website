import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Header, Footer, MobileCta } from "@/components/shell";
import { SITE } from "@/lib/data";
import "./globals.css";

/* Typography (2026-12-29 note): Satoshi display (Fontshare, swap),
   Inter body/UI, JetBrains Mono for prices/labels. */
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", display: "swap" });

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

/* No-flash theme init: dark is the default (2026-12-29 note);
   a stored preference always wins over the default. */
const themeScript = `(function(){try{var t=localStorage.getItem('mett-theme');if(t!=='dark'&&t!=='light'){t='dark';}document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='dark';}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link rel="preconnect" href="https://cdn.fontshare.com" crossOrigin="anonymous" />
        <link href="https://api.fontshare.com/v2/css?f[]=satoshi@500,700,900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-base font-sans text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[9px] focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-[#0f1215]">
          Skip to content
        </a>
        <Header />
        <main id="main" className="pb-[calc(env(safe-area-inset-bottom,0px)+6rem)] lg:pb-0">{children}</main>
        <Footer />
        <MobileCta />
        <div className="h-24 lg:hidden" style={{ height: "calc(env(safe-area-inset-bottom, 0px) + 5.5rem)" }} aria-hidden />
      </body>
    </html>
  );
}
