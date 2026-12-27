import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Build plain files into out/, so the site runs without a server.
  output: "export",
  // The image optimizer needs a server.
  images: { unoptimized: true },
};

export default nextConfig;
