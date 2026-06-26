import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
  },
  poweredByHeader: false,
  compress: true,
  experimental: {
    cpus: 2,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
