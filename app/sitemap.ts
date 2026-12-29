import type { MetadataRoute } from "next";
import { ADRES } from "@/lib/icerik";

const languages = { tr: ADRES, en: `${ADRES}/en` };

export default function sitemap(): MetadataRoute.Sitemap {
  // İçerik değişince bu tarihi elle güncelle; her yayında değişen tarihe Google güvenmiyor
  return Object.values(languages).map((url) => ({ url, lastModified: "2026-12-30", alternates: { languages } }));
}
