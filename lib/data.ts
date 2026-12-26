/**
 * Single source of truth for all site content.
 * Every fact here comes from the company's live site (mettholidays.ae),
 * verified 2026-12-26. Nothing is invented — no testimonials, ratings,
 * traveller counts or awards. To add a destination/package/activity,
 * add an entry below; pages, API routes and the sitemap pick it up.
 */

/**
 * Single canonical origin for metadataBase, canonicals, robots and sitemap.
 * Defaults to the live Vercel host; when the custom domain
 * (mettholidays.ae) goes live, set NEXT_PUBLIC_SITE_URL to it in Vercel
 * so every indexing signal moves to that host together.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://middle-east-holidays-website.vercel.app"
).replace(/\/$/, "");

export const SITE = {
  name: "Middle East Holidays",
  legalName: "Mett Tourism LLC",
  tagline: "Find your special tour today",
  established: 1996,
  url: SITE_URL,
  hq: {
    address: "Al Dar Building, M Floor Office No. M22, Deira, Dubai, UAE",
    phoneDisplay: "+971 4 222 2299",
    phoneHref: "tel:+97142222299",
    whatsappDisplay: "+971 52 633 6559",
    whatsappNumber: "971526336559",
    email: "info@mettholidays.ae",
    // The old site footer listed an operations address on a misspelled,
    // non-resolving domain variant (audit 2026-12-26). Until the owner
    // confirms a real operations mailbox, operations enquiries go to the
    // working info@ address — do not reintroduce the broken domain.
    operationsEmail: "info@mettholidays.ae",
  },
  regions: ["UAE", "Asia", "CIS", "Europe", "GCC"],
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${SITE.hq.whatsappNumber}?text=${encodeURIComponent(message)}`;

/**
 * Verified Unsplash imagery (see docs/IMAGE_URLS.md).
 * Best-quality sources: heroes/full-bleed w=2400&q=85, large cards
 * w=1600&q=85, thumbnails w=800&q=80. These URLs are the SOURCE;
 * next/image + `sizes` serve phones ~640-828w variants automatically,
 * so mobile never downloads the 2400w file.
 */
const img = (id: string, w = 1600, q = 85) =>
  `https://images.unsplash.com/${id}?q=${q}&w=${w}&auto=format&fit=crop`;

export const IMAGES = {
  dubaiHero: img("photo-1744094994762-510ada8cd1ef", 2400), // Burj Khalifa, Downtown Dubai
  dubai: img("photo-1652707228067-25672fa0b082", 2400), // Burj Khalifa + skyline at dusk (footer band / hero poster)
  bakuHero: img("photo-1744791986127-db0986bf3606", 2400), // Flame Towers, Baku
  baku: img("photo-1746382319834-9d45f941df44", 1600), // Baku Old City, Maiden Tower
  tbilisiHero: img("photo-1707833634540-f4c92117d68c", 2400), // Narikala Fortress, Tbilisi
  tbilisi: img("photo-1716671225845-d15fe51ae099", 1600), // Tbilisi Old Town sulphur baths
  abuDhabi: img("photo-1619729239841-d7354ebf9bb3", 1600), // Sheikh Zayed Grand Mosque
  ainDubai: img("photo-1721974303220-57d1d812ed2a", 1600), // Ain Dubai over Bluewaters
  atlantis: img("photo-1724528074528-4e9402289d24", 1600), // Atlantis The Palm
  desert: img("photo-1576159470850-494c8b17aca0", 2400), // Dubai desert dunes (full-bleed band)
  // Concept redesign imagery (curl-verified 200 image/jpeg at w=2400, 2026-12-27):
  dubaiFountain: img("photo-1702257795777-89c06fad8124", 2400), // Dubai Fountain + Burj Khalifa at night
  gergeti: img("photo-1563284223-333497472e88", 2400), // Gergeti Trinity Church, Kazbegi (Iman Gozal / Unsplash)
  abuDhabiHero: img("photo-1619729239841-d7354ebf9bb3", 2400), // Sheikh Zayed Grand Mosque, hero tier
};

/**
 * Looping hero background video — Pexels 14918326, "Time Lapse of a
 * Sunset Sky over Downtown Dubai" (Burj Khalifa at dusk, 11s, 24fps).
 * Pexels License: free for commercial use, attribution not required.
 * Source page: https://www.pexels.com/video/14918326/
 * Direct files curl-verified 200 video/mp4 on 2026-12-26.
 * Mobile load strategy: phones (<=768px) get the 720p file (4.4MB),
 * desktop the 1080p file (8.5MB); Save-Data / 2g-3g / reduced-motion
 * get the poster image only. See components/home.tsx.
 */
export const HERO_VIDEO = {
  desktop:
    "https://videos.pexels.com/video-files/14918326/14918326-hd_1920_1080_24fps.mp4", // 1920x1080, 8.5MB
  mobile:
    "https://videos.pexels.com/video-files/14918326/14918326-hd_1280_720_24fps.mp4", // 1280x720, 4.4MB
  poster: IMAGES.dubai,
};

export interface Destination {
  slug: string;
  country: string;
  city: string;
  headline: string;
  blurb: string;
  longBlurb: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export const destinations: Destination[] = [
  {
    slug: "dubai",
    country: "Dubai",
    city: "Dubai & Abu Dhabi",
    headline: "Our home. Your playground.",
    blurb: "Discover Dubai with our special tours — from the Burj Khalifa to Abu Dhabi day trips, planned by the team that lives here.",
    longBlurb:
      "Dubai, UAE is our home and base of operations. Since 1996 we have helped visitors experience the Emirates the seamless way — iconic landmarks, world-class attractions and Abu Dhabi excursions, with our angel team on hand around the clock.",
    image: IMAGES.dubaiHero,
    imageAlt: "Dubai skyline with the Burj Khalifa at dusk",
    highlights: ["Dubai & Abu Dhabi package from 666 AED", "Ain Dubai Observation Wheel", "Atlantis Aquaventure Waterpark", "24/7 on-ground support from our Deira HQ"],
  },
  {
    slug: "azerbaijan",
    country: "Azerbaijan",
    city: "Baku",
    headline: "Where fire meets the Caspian.",
    blurb: "Discover Azerbaijan with our special tours — Baku's Flame Towers, Gabala, Shahdag, Apsheron and ancient Gobustan in one journey.",
    longBlurb:
      "Our signature Azerbaijan journey pairs Baku's futuristic skyline and old city with mountain escapes to Gabala or Shahdag, the Apsheron Peninsula and the rock art of Gobustan — with flights, stays, transfers and a driver-cum-guide arranged for you.",
    image: IMAGES.bakuHero,
    imageAlt: "Baku, Azerbaijan — Flame Towers above the Caspian Sea",
    highlights: ["4-day Baku itinerary, published day by day", "Gabala or Shahdag mountain tour", "Apsheron & Gobustan tour", "Private or group package options"],
  },
  {
    slug: "georgia",
    country: "Georgia",
    city: "Tbilisi",
    headline: "Old town soul, mountain air.",
    blurb: "Discover Georgia with our special tours — Tbilisi's old town, Narikala Fortress views and warm Caucasus hospitality.",
    longBlurb:
      "Georgia is one of our three signature destinations. Start in Tbilisi, where cobbled old-town lanes meet the Narikala Fortress above the Mtkvari River, and let our team shape the rest of the journey around your dates and travel style.",
    image: IMAGES.gergeti,
    imageAlt: "Gergeti Trinity Church beneath snow-capped Caucasus peaks, Georgia",
    highlights: ["Tbilisi package from 1,200 AED", "Solo, family and group travel", "Customised itineraries on enquiry", "24/7 support throughout your trip"],
  },
];

export interface TourPackage {
  slug: string;
  destinationSlug: string;
  title: string;
  city: string;
  priceAed: number;
  wasPriceAed?: number;
  durationLabel: string;
  summary: string;
  image: string;
  imageAlt: string;
  inclusions: string[];
  exclusions: string[];
  /** Concept card naming/copy (real title/summary kept for detail pages). */
  displayTitle: string;
  displaySummary: string;
  /** Honest duration badge: only Baku publishes a fixed duration. */
  durationBadge: string;
  itinerary?: { day: string; title: string }[];
  itineraryNote?: string;
  /** Standardised comparison fields — honest values only, never invented. */
  comparison: PackageComparison;
}

export interface PackageComparison {
  duration: string;
  flight: string;
  hotel: string;
  transfers: string;
  visa: string;
  meals: string;
  cancellation: string;
}

/** Shown wherever a from-price appears. */
export const PRICE_BASIS =
  "From price in AED — final quote depends on travel dates, availability and group size.";

/** Honest value for anything the published offer does not specify. */
export const QUOTE_CONFIRMED = "Confirmed in your personalised quote";

const quoteComparison = (duration: string): PackageComparison => ({
  duration,
  flight: QUOTE_CONFIRMED,
  hotel: QUOTE_CONFIRMED,
  transfers: QUOTE_CONFIRMED,
  visa: QUOTE_CONFIRMED,
  meals: QUOTE_CONFIRMED,
  cancellation: QUOTE_CONFIRMED,
});

const bakuInclusions = [
  "Flight",
  "Accommodation with breakfast",
  "Driver-cum-guide",
  "Private package or group package (option)",
  "Airport transfers",
  "Full sightseeing as per itinerary",
  "Transportation",
];
const bakuExclusions = ["Lunch and dinner", "Personal expenses", "Entry tickets"];

export const packages: TourPackage[] = [
  {
    slug: "azerbaijan-baku",
    destinationSlug: "azerbaijan",
    title: "Azerbaijan (Baku)",
    city: "Baku",
    priceAed: 1100,
    wasPriceAed: 1200,
    durationLabel: "4 days",
    displayTitle: "Azerbaijan Getaway",
    displaySummary: "Discover Baku's modern charm, rich culture and stunning landscapes.",
    durationBadge: "4 Days · 3 Nights",
    summary:
      "Baku city tour, a Gabala or Shahdag mountain day, Apsheron & Gobustan — flights, hotel with breakfast, transfers and a driver-cum-guide included.",
    image: IMAGES.bakuHero,
    imageAlt: "Baku Flame Towers, Azerbaijan",
    inclusions: bakuInclusions,
    exclusions: bakuExclusions,
    itinerary: [
      { day: "Day 01", title: "Arrival day + Baku city tour" },
      { day: "Day 02", title: "Gabala or Shahdag tour" },
      { day: "Day 03", title: "Apsheron and Gobustan tour" },
      { day: "Day 04", title: "Check out + departure" },
    ],
    comparison: {
      duration: "4 days (published itinerary)",
      flight: "Included",
      hotel: "Accommodation with breakfast included",
      transfers: "Airport transfers + transportation included",
      visa: QUOTE_CONFIRMED,
      meals: "Breakfast included; lunch & dinner excluded",
      cancellation: QUOTE_CONFIRMED,
    },
  },
  {
    slug: "georgia-tbilisi",
    destinationSlug: "georgia",
    title: "Georgia (Tbilisi)",
    city: "Tbilisi",
    priceAed: 1200,
    durationLabel: "Customised",
    displayTitle: "Georgia Explorer",
    displaySummary: "Experience Georgia's mountains, history and warm hospitality.",
    durationBadge: "Personalised duration",
    summary:
      "Tbilisi and beyond, shaped around your dates — old town, Narikala views and Caucasus hospitality with our team planning every step.",
    image: IMAGES.gergeti,
    imageAlt: "Gergeti Trinity Church and Caucasus mountains, Georgia",
    inclusions: ["Customised planning with our travel team", "Solo, family or group arrangements", "24/7 support during your trip"],
    exclusions: ["Confirmed with your personalised quote"],
    itineraryNote:
      "Every Georgia trip is tailored, so we share the full day-by-day itinerary with your personalised quote on enquiry — no generic template.",
    comparison: quoteComparison("Customised — confirmed in your personalised quote"),
  },
  {
    slug: "dubai-and-abu-dhabi",
    destinationSlug: "dubai",
    title: "Dubai and Abu Dhabi",
    city: "Dubai & Abu Dhabi",
    priceAed: 666,
    durationLabel: "Customised",
    displayTitle: "Dubai & Abu Dhabi",
    displaySummary: "The perfect mix of modern marvels, cultural icons and world-class experiences.",
    durationBadge: "Personalised duration",
    summary:
      "The Emirates' two great cities in one trip, run by our Dubai home team — landmarks, attractions and Abu Dhabi highlights, stress-free.",
    image: IMAGES.abuDhabiHero,
    imageAlt: "Sheikh Zayed Grand Mosque, Abu Dhabi, UAE",
    inclusions: ["Customised planning with our Dubai team", "Solo, family or group arrangements", "24/7 support during your trip"],
    exclusions: ["Confirmed with your personalised quote"],
    itineraryNote:
      "Tell us your dates and interests and we will share the full day-by-day itinerary with your personalised quote on enquiry.",
    comparison: quoteComparison("Customised — confirmed in your personalised quote"),
  },
];

export interface Activity {
  slug: string;
  title: string;
  city: string;
  priceAed: number;
  blurb: string;
  image: string;
  imageAlt: string;
  /** Standardised detail fields — honest values only, never invented. */
  details: { label: string; value: string }[];
}

const activityDetails = [
  { label: "Duration", value: QUOTE_CONFIRMED },
  { label: "Entry / tickets", value: QUOTE_CONFIRMED },
  { label: "Transfers", value: QUOTE_CONFIRMED },
  { label: "Cancellation", value: QUOTE_CONFIRMED },
];

export const activities: Activity[] = [
  {
    slug: "ain-dubai-observation-wheel",
    title: "Ain Dubai Observation Wheel",
    city: "Dubai",
    priceAed: 666,
    blurb: "See Dubai from the world's largest observation wheel on Bluewaters Island — skyline, Palm and Gulf in one slow, spectacular rotation.",
    image: IMAGES.ainDubai,
    imageAlt: "Ain Dubai observation wheel and Dubai skyline",
    details: activityDetails,
  },
  {
    slug: "atlantis-aquaventure-waterpark",
    title: "Atlantis Aquaventure Waterpark",
    city: "Dubai",
    priceAed: 666,
    blurb: "Slides, river rides and beach time at Atlantis, The Palm — one of Dubai's most-loved family days out.",
    image: IMAGES.atlantis,
    imageAlt: "Atlantis The Palm resort and Aquaventure Waterpark, Dubai",
    details: activityDetails,
  },
];

/**
 * The four showcase destinations in the concept design (Dubai and Abu
 * Dhabi are separate cards across three destination groups). Abu Dhabi
 * has no standalone destination page — it explores into the real
 * Dubai & Abu Dhabi package. Highlight icons are mapped in components.
 */
export interface ShowcaseDestination {
  id: string;
  name: string;
  group: "UAE" | "Azerbaijan" | "Georgia";
  description: string;
  image: string;
  imageAlt: string;
  href: string;
  highlights: { icon: string; label: string }[];
}

export const showcaseDestinations: ShowcaseDestination[] = [
  {
    id: "dubai",
    name: "Dubai",
    group: "UAE",
    description:
      "A world of iconic landmarks, luxury shopping, family attractions and unforgettable experiences.",
    image: IMAGES.dubaiFountain,
    imageAlt: "Dubai Fountain and Burj Khalifa at night",
    href: "/destinations/dubai",
    highlights: [
      { icon: "landmark", label: "Iconic Landmarks" },
      { icon: "shopping", label: "World-class Shopping" },
      { icon: "beach", label: "Beaches & Resorts" },
    ],
  },
  {
    id: "abu-dhabi",
    name: "Abu Dhabi",
    group: "UAE",
    description:
      "A perfect blend of rich heritage, stunning architecture and modern attractions.",
    image: IMAGES.abuDhabiHero,
    imageAlt: "Sheikh Zayed Grand Mosque, Abu Dhabi",
    href: "/packages/dubai-and-abu-dhabi",
    highlights: [
      { icon: "culture", label: "Cultural Sites" },
      { icon: "sparkles", label: "Theme Parks" },
      { icon: "beach", label: "Beaches" },
    ],
  },
  {
    id: "azerbaijan",
    name: "Azerbaijan",
    group: "Azerbaijan",
    description:
      "A land of modern cities, rich culture and breathtaking natural beauty.",
    image: IMAGES.bakuHero,
    imageAlt: "Baku Flame Towers, Azerbaijan",
    href: "/destinations/azerbaijan",
    highlights: [
      { icon: "city", label: "City Life" },
      { icon: "nature", label: "Nature" },
      { icon: "heritage", label: "Heritage" },
    ],
  },
  {
    id: "georgia",
    name: "Georgia",
    group: "Georgia",
    description:
      "Discover picturesque mountains, historic towns and world-famous hospitality.",
    image: IMAGES.gergeti,
    imageAlt: "Gergeti Trinity Church beneath Caucasus peaks, Georgia",
    href: "/destinations/georgia",
    highlights: [
      { icon: "mountain", label: "Mountains" },
      { icon: "culture", label: "Culture" },
      { icon: "heart", label: "Hospitality" },
    ],
  },
];

export const pillars = [
  { title: "Discover the possibilities", text: "With nearly half a million attractions, hotels & more, you're sure to find joy." },
  { title: "Enjoy deals & delights", text: "Quality activities. Great prices. Plus, earn credits to save more." },
  { title: "Exploring made easy", text: "Book last minute, skip lines & get free cancellation for easier exploring." },
  { title: "Travel you can trust", text: "Reliable customer support — we're with you at every step." },
];

export const differentiators = [
  {
    title: "Best Quality Services",
    text: "We believe in offering services that match or exceed customers' expectations — doing everything within our capacity to make your experience a dream come true.",
  },
  {
    title: "Travellers Security",
    text: "Our angel team members are constantly available to guide and support you, wherever you are. For us, our clients' safety is of utmost priority.",
  },
  {
    title: "24/7 Support",
    text: "No matter the type of query you may have, at any time of day, we are available 24/7 to support our valuable clients.",
  },
];

export interface Branch {
  slug: string;
  city: string;
  country: string;
  name: string;
  address: string;
  phones: string[];
  email: string;
  isHQ?: boolean;
}

/** From mettholidays.ae/contact-us (verified 2026-12-26; spacing tidied only). */
export const branches: Branch[] = [
  { slug: "dubai", city: "Dubai", country: "UAE", name: "Dubai — Mett Tourism LLC (HQ)", address: "Al Dar Building, M Floor Office No. M22, Deira, Dubai", phones: ["+971 4 222 2299", "+971 52 633 6559"], email: "info@mettholidays.ae", isHQ: true },
  { slug: "sri-lanka", city: "Colombo", country: "Sri Lanka", name: "Sri Lanka", address: "Manning Place, Galle Road, Colombo, Sri Lanka", phones: ["9656866666"], email: "visaassistance01@gmail.com" },
  { slug: "philippines", city: "Makati, Manila", country: "Philippines", name: "Philippines", address: "Gil J. Puyat Ave, Makati, Manila, Philippines", phones: ["+639281955053"], email: "info@mett.ae" },
  { slug: "bangalore", city: "Bangalore", country: "India", name: "Bangalore", address: "Floor 3, Ewa Mall, Brigade Road, Bangalore, India", phones: ["8041 237 967", "8971 444 666"], email: "info@mett.ae" },
  { slug: "perinthalmanna", city: "Perinthalmanna", country: "India", name: "Perinthalmanna", address: "1st Floor, Ayesh Complex, Calicut Road, Kerala, India", phones: ["+91 9606225666"], email: "info@mett.ae" },
  { slug: "calicut", city: "Calicut", country: "India", name: "Calicut", address: "3rd Floor, Emerald Mall, Mavoor Road, Calicut, India", phones: ["8041 237 967", "8971 444 666"], email: "info@mett.ae" },
  { slug: "chennai", city: "Chennai", country: "India", name: "Chennai", address: "Ground Floor, Prince Plaza, Pantheon Road, Egmore, Chennai, India", phones: ["0444356606666", "98413686666"], email: "info@mett.ae" },
  { slug: "vadakkancherry", city: "Vadakkancherry, Palakkad", country: "India", name: "Vadakkancherry", address: "2nd Floor, Sha Tower, Vadakkancherry, Palakkad, India", phones: ["9605667680"], email: "info@mett.ae" },
  { slug: "mangalore", city: "Mangalore", country: "India", name: "Mangalore", address: "G14 Ground Floor, Mangalore Building, Kankanady, Mangaluru, India", phones: ["+91 8244252966"], email: "info@mett.ae" },
  { slug: "mumbai", city: "Mumbai", country: "India", name: "Mumbai", address: "308, Banarasi Heritage, Near Fashion Factory Outlet, Mindspace, Malad West, Mumbai 400064, India", phones: ["+91 9699212222"], email: "info@mett.ae" },
];

export const faqs = [
  {
    q: "How do I book a package?",
    a: "Send an enquiry from this site, message us on WhatsApp at +971 52 633 6559, or call +971 4 222 2299. Our team will confirm availability for your dates and share a personalised quote.",
  },
  {
    q: "What is included in the Azerbaijan (Baku) package?",
    a: "Flight, accommodation with breakfast, a driver-cum-guide, airport transfers, full sightseeing as per the itinerary and transportation. Lunch and dinner, personal expenses and entry tickets are excluded. Private and group options are both available.",
  },
  {
    q: "Can I choose a private or a group tour?",
    a: "Yes — the Baku package offers private or group options, and across all destinations we plan solo, family and group travel. Tell us your preference in your enquiry.",
  },
  {
    q: "What support do I get during my trip?",
    a: "Our angel team is available to guide and support you wherever you are, and our support desk runs 24/7 — before, during and after your journey.",
  },
  {
    q: "Which destinations and regions do you cover?",
    a: "Our signature destinations are Azerbaijan (Baku), Dubai and Georgia (Tbilisi), and as a destination management company established in 1996 we serve the UAE, Asia, CIS, Europe and the GCC.",
  },
  {
    q: "Where are your offices?",
    a: "Our head office is in Deira, Dubai, with branches in Colombo, Manila, Bangalore, Perinthalmanna, Calicut, Chennai, Vadakkancherry, Mangalore and Mumbai. See the Branches page for addresses and contact details.",
  },
];

export const honestStats = [
  { value: new Date().getFullYear() - SITE.established, suffix: "+", label: "Years since 1996" },
  { value: branches.length, suffix: "", label: "Branches worldwide" },
  { value: 3, suffix: "", label: "Signature destinations" },
  { value: 24, suffix: "/7", label: "Support, every day" },
];

export const formatAed = (n: number) => `${n.toLocaleString("en-US")} AED`;
