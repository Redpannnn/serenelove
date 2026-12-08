import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Catatan: TIDAK pakai output: "export" (app punya API route dinamis)
     dan tidak pakai output: "standalone" (deploy ke Cloudflare Pages). */
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
};

export default nextConfig;
