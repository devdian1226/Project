/** @type {import('next').NextConfig} */
const nextConfig = {
  // Wajib untuk Cloudflare Pages / static export.
  // Karena ini static, middleware TIDAK berjalan dan tidak ada redirect server-side.
  output: "export",

  // Gambar lokal/eksternal tidak diproses oleh Next Image Server saat export.
  images: {
    unoptimized: true,
  },

  // Tidak ada aturan redirect di sini — sengaja, supaya /toolku tetap di domain sendiri.
  // async redirects() { return [] },
};

export default nextConfig;
