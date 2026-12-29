import Link from "next/link";
import { icerik, type Dil } from "@/lib/icerik";

// ev: yolculuğun adresi. Ana sayfada boş, alt sayfalarda "/" ya da "/en"
export default function Ust({ dil, ev = "", oteki }: { dil: Dil; ev?: string; oteki: string }) {
  const t = icerik[dil];
  const kod = dil === "tr" ? "en" : "tr";
  return (
    <nav className="ust" aria-label={t.hat.menu}>
      <a className="ust-ev" href={ev || "#kalkis"} aria-label="Hikmet Karsen">
        <picture>
          <img src="/dolmus-ikon.svg" alt="" width={38} height={38} />
        </picture>
      </a>
      <a href={`${ev}#ord`}>{t.hat.projeler}</a>
      <a href={`${ev}#siteler`}>{t.hat.siteler}</a>
      <a className="ust-iletisim" href="#iletisim">{t.hat.iletisim}</a>
      <Link className="dil" href={oteki} hrefLang={kod} lang={kod} aria-label={t.menu.dil}>{kod.toUpperCase()}</Link>
    </nav>
  );
}
