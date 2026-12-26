import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    // Best-quality tiers used across the site (hero 90, cards 85, thumbs 80).
    qualities: [80, 85, 90],
    // Mobile-first payloads: phones pick 640/750/828w variants via
    // next/image `sizes`; 2400w is only fetched by large desktop heroes.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 2400],
    imageSizes: [256, 384, 512],
    formats: ["image/avif", "image/webp"],
  },
  // pg is a native-ish server dependency; keep it external to the bundle.
  serverExternalPackages: ["pg"],
};

export default nextConfig;
