import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Fase 1 deploy: situs statis penuh ke document root Nginx.
  // Naik ke `next start` + API saat backend Rust siap.
  output: "export",
};

export default nextConfig;
