import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/cv-online",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;