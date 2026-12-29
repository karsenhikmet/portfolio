import type { Metadata, Viewport } from "next";
import { yazi } from "@/app/fonts";
import { ADRES, icerik } from "@/lib/icerik";
import "@/app/globals.css";

const t = icerik.en;

export const metadata: Metadata = {
  metadataBase: new URL(ADRES),
  title: t.baslik,
  description: t.aciklama,
  alternates: { canonical: "/en", languages: { tr: "/", en: "/en", "x-default": "/" } },
  openGraph: { title: t.baslik, description: t.aciklama, url: "/en", type: "website", siteName: "Hikmet Karsen", images: { url: "/opengraph-image.jpg", width: 1200, height: 630 } },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f3c9a4" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={yazi}>
      <body>{children}</body>
    </html>
  );
}
