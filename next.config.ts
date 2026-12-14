import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Free-licence photos served from the Pexels CDN (see heroImages in
    // lib/tours.ts). Swap these for files in /public/images/tours later if
    // you prefer to host the photos yourself.
    remotePatterns: [
      { protocol: "https", hostname: "images.pexels.com", pathname: "/photos/**" },
    ],
  },
};

export default nextConfig;
