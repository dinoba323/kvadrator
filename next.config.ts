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
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
