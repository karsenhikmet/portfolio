import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Yolculuk görselleri uzaklaşınca bırakılıp geri dönünce önbellekten alınır
  headers: async () => [{ source: "/d/:dosya*", headers: [{ key: "Cache-Control", value: "public, max-age=604800" }] }],
};

export default nextConfig;
