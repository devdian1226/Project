import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/surat-lamaran-kerja",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;