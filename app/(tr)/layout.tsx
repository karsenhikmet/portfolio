import type { Metadata, Viewport } from "next";
import { yazi } from "@/app/fonts";
import { ADRES, icerik } from "@/lib/icerik";
import "@/app/globals.css";

const t = icerik.tr;

export const metadata: Metadata = {
  metadataBase: new URL(ADRES),
  title: t.baslik,
  description: t.aciklama,
  alternates: { canonical: "/", languages: { tr: "/", en: "/en", "x-default": "/" } },
  openGraph: { title: t.baslik, description: t.aciklama, url: "/", type: "website", siteName: "Hikmet Karsen", images: { url: "/opengraph-image.jpg", width: 1200, height: 630 } },
  twitter: { card: "summary_large_image" },
  verification: { other: { "msvalidate.01": "165715D1E441FA6E49E48CDB53789A4D" } }, // Bing Webmaster Tools
};

export const viewport: Viewport = { themeColor: "#e4ebec" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={yazi}>
      <body>{children}</body>
    </html>
  );
}
