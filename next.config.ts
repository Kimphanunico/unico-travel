import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Free-licence photos served from the Pexels and Unsplash CDNs (see
    // heroImages in lib/tours.ts), plus photos supplied by our partner
    // Vespa Adventures (used with their permission). Swap these for files in
    // /public/images/tours later if you prefer to host the photos yourself.
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" },
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/photo-*" },
      { protocol: "https", hostname: "vespaadv.sgp1.cdn.digitaloceanspaces.com", pathname: "/banner/**" },
      { protocol: "https", hostname: "vespaadventures.com", pathname: "/themes/trizen/images/home/**" },
    ],
  },
};

export default nextConfig;
