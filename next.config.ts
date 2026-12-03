import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // bez okrugle "N" oznake Next.js-a u uglu stranice tokom razvoja (greške se i dalje prikazuju)
  devIndicators: false,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Tailwind ide kroz postcss.config.mjs. Produkcijski build je s Webpackom (package.json): Turbopack za CSS
  // pokreće zaseban Node proces, što okruženje za build na Hostingeru ne dozvoljava.
};

export default nextConfig;
