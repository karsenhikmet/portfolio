import type { MetadataRoute } from "next";
import { ADRES } from "@/lib/icerik";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${ADRES}/sitemap.xml` };
}
