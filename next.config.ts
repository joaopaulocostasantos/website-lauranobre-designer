import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    // Allow external image domains here if needed
    remotePatterns: [],
  },
  // Needed for static export of specific pages if desired
  // output: "standalone",
};

export default nextConfig;
