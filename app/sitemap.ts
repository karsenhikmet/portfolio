import type { MetadataRoute } from "next";
import { ADRES } from "@/lib/icerik";
import { PROJE_ADLARI, projeYolu } from "@/lib/projeler";

export default function sitemap(): MetadataRoute.Sitemap {
  // İçerik değişince bu tarihi elle güncelle; her yayında değişen tarihe Google güvenmiyor
  const ciftler = [{ tr: ADRES, en: `${ADRES}/en` }, ...PROJE_ADLARI.map((ad) => ({ tr: ADRES + projeYolu("tr", ad), en: ADRES + projeYolu("en", ad) }))];
  return ciftler.flatMap((languages) => Object.values(languages).map((url) => ({ url, lastModified: "2026-12-30", alternates: { languages } })));
}
