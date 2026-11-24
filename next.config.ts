import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Used by the deploy workflow: a self-contained server in .next/standalone.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  async headers() {
    return [
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "no-store" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
  turbopack: {
    root: path.resolve(__dirname),
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
