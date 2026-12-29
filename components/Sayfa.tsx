import Link from "next/link";
import type { CSSProperties } from "react";
import { ADRES, EPOSTA, GITHUB, icerik, type Dil, type SahneId } from "@/lib/icerik";
import Yolculuk from "./Yolculuk";

// Resim ölçüleri: yüklenirken sayfa zıplamasın
const olcu: Record<string, [number, number]> = {
  ozalper: [1378, 704],
  karsen: [1457, 827],
  cezeri: [1389, 770],
  wammtt: [1389, 772],
  mdc: [1376, 540],
};

// Yolculuktaki sıra. t: sahnenin kaydırma çizelgesindeki yeri (lib/yolculuk.ts, 0-31)
const sira: { id: SahneId | "okul"; t: number }[] = [
  { id: "ord", t: 8.9 }, { id: "otel", t: 12.4 }, { id: "okul", t: 16.5 }, { id: "taksi", t: 19 },
  { id: "taletrails", t: 21.7 }, { id: "relief", t: 24.3 }, { id: "musait", t: 26.7 },
];

// Çizim katmanı: g büyük ve küçük boyu olan, s tek boy görsel. Kaynağı lib/yolculuk.ts ekrana göre seçer
function C({ id, g, s }: { id: string; g?: string; s?: string }) {
  return (
    <picture>
      <img id={id} data-g={g} data-t={s} alt="" />
    </picture>
  );
}

export default function Sayfa({ dil }: { dil: Dil }) {
  const t = icerik[dil];
  const y = t.yolculuk;
  const oteki = dil === "tr" ? "en" : "tr";
  const s = Object.fromEntries(t.sahneler.map((x) => [x.id, x])) as Record<SahneId, (typeof t.sahneler)[number]>;

  // Arama motorları ve yapay zekâ aramaları için kimlik bilgisi
  const kimlik = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: dil === "tr" ? ADRES : `${ADRES}/en`,
    inLanguage: dil,
    dateCreated: "2026-12-25T10:00:00+03:00",
    dateModified: "2026-12-30T01:30:00+03:00",
    mainEntity: {
      "@type": "Person",
      name: "Hikmet Karsen",
      url: ADRES,
      jobTitle: t.kimlik.meslek,
      knowsAbout: t.kimlik.konular,
      description: t.aciklama,
      email: EPOSTA,
      image: `${ADRES}/opengraph-image.jpg`,
      sameAs: [GITHUB],
      homeLocation: { "@type": "City", name: "Diyarbakır" },
    },
    // Projeler sayfadaki sırayla; "SoftwareApplication" fiyat ve puan istediği için genel tür kullanıldı
    hasPart: sira
      .map(({ id }) => (id === "okul" ? { name: t.simdi.baslik, description: t.simdi.metin } : { name: s[id].ad, description: s[id].metin }))
      .map((p) => ({ "@type": "CreativeWork", ...p, creator: { "@type": "Person", name: "Hikmet Karsen", url: ADRES } })),
  };

  const proje = (no: string, id: SahneId) => (
    <section id={no}>
      <h2>{s[id].ad}</h2>
      <p>{s[id].kisa}</p>
      <p className="durum">{s[id].durum}</p>
    </section>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(kimlik).replace(/</g, "\\u003c") }} />
      <a className="atla" href="#siteler">{t.menu.atla}</a>
      <nav className="ust" aria-label={t.hat.menu}>
        <a className="ust-ev" href="#kalkis" aria-label="Hikmet Karsen">
          <picture>
            <img src="/dolmus-ikon.svg" alt="" width={38} height={38} />
          </picture>
        </a>
        <a href="#ord">{t.hat.projeler}</a>
        <a href="#siteler">{t.hat.siteler}</a>
        <a className="ust-iletisim" href="#iletisim">{t.hat.iletisim}</a>
        <Link className="dil" href={t.menu.dilHref} hrefLang={oteki} lang={oteki} aria-label={t.menu.dil}>{oteki.toUpperCase()}</Link>
      </nav>

      {/* Alttan üste: son durak, oyun, relief, masal, taksi, okul, otel, kafe, kabin, açılış */}
      <div id="sahne" aria-hidden="true">
        <div className="sc" id="s7"><C id="istanbul" g="istanbul" /><C id="arka" g="arka" /></div>
        <div className="sc" id="s10" style={{ background: "none" }}><C id="eo1" s="ekran-oyun-1" /><C id="eo2" s="ekran-oyun-2" /><C id="oyun" g="oyun-s" /><div className="zem" id="z10" /></div>
        <div className="sc" id="s9"><C id="er1" s="ekran-relief-1" /><C id="er2" s="ekran-relief-2" /><C id="relief-fon" g="relief-s" /><div className="zem" id="z9" /></div>
        <div className="sc" id="s8"><C id="em" s="ekran-masal" /><C id="masal" g="masal-s" /><div className="zem" id="z8" /></div>
        <div className="sc" id="s6"><C id="malatya" g="malatya" /><C id="taksi-arac" g="taksi" /><C id="k1" s="jant2" /><C id="k2" s="jant2" /><div id="yagmur" /><div className="zem" id="z6" /></div>
        <div className="sc" id="s5"><C id="ogece" g="okul-gece" /><C id="osabah" g="okul-sabah" /><div className="zem" id="z5" /></div>
        <div className="sc" id="s4"><C id="osonuk" g="otel-sonuk" /><C id="otel-isik" g="otel" /><div className="zem" id="z4" /></div>
        <div className="sc" id="s3">
          <C id="sokak" g="sur" /><C id="gecen" g="dolmus" /><C id="kafe" g="kafe" />
          <C id="o1" s="ord-1" /><C id="o2" s="ord-2" /><C id="o3" s="ord-3" /><div className="zem" id="z3" />
        </div>
        <div className="sc" id="s2"><C id="yol" g="yol" /><C id="kapi" g="kapi" /><C id="nazar" s="nazar" /><C id="kabin" g="kabin" /></div>
        <div className="sc" id="s1">
          <div id="on">
            <C id="sur" g="sur" />
            <div id="isim"><span>HİKMET</span> <span>KARSEN</span></div>
            <C id="suron" g="sur-on" /><C id="dolmus" g="dolmus" /><C id="j1" s="jant" /><C id="j2" s="jant" /><C id="ot" g="ot" />
          </div>
          <C id="teker" g="teker" /><C id="gobek" g="gobek" />
        </div>
        <C id="silen" g="dolmus" />
        <div id="silecek" />
        <div id="sayfa" />
        <div id="golge" />
      </div>

      <div id="iz">
        {[{ id: "kalkis", t: 0 }, ...sira].map((d) => <span key={d.id} id={d.id} style={{ "--t": d.t } as CSSProperties} />)}
      </div>

      <main>
        <div id="yazi">
          <section id="y1">
            <h1 className="gizli">Hikmet Karsen</h1>
            <p className="buyuk">{y.slogan}</p>
            <p className="ipucu">{y.kaydir}</p>
          </section>
          <section id="y2"><h2>{y.koltuk}</h2><p>{y.giris}</p></section>
          <section id="y3">
            <h2>{s.ord.ad}</h2>
            <p>{s.ord.kisa}</p>
            <ol>{y.ord.map((x) => <li key={x}>{x}</li>)}</ol>
          </section>
          {proje("y4", "otel")}
          <section id="y5"><h2>{t.simdi.baslik}</h2><p>{t.simdi.metin}</p></section>
          {proje("y6", "taksi")}
          {proje("y8", "taletrails")}
          {proje("y9", "relief")}
          {proje("y10", "musait")}
          <section id="y7">
            <h2>{t.hat.son}</h2>
            <p>{y.son}</p>
            <p><a href={`mailto:${EPOSTA}`}>{EPOSTA}</a></p>
          </section>
        </div>
        <Yolculuk />

        <section className="sistemler">
          <h2>{t.hakkinda.baslik}</h2>
          <div>{t.hakkinda.metin.map((p) => <p key={p}>{p}</p>)}</div>
        </section>

        <section id="siteler" className="siteler" aria-labelledby="siteler-ad">
          <div className="siteler-bas">
            <h2 id="siteler-ad">{t.siteler.baslik}</h2>
            <p>{t.siteler.giris}</p>
          </div>
          <ul>
            {t.siteler.liste.map((x) => (
              <li key={x.id} className={`site site-${x.id}`}>
                <a href={x.adres} target="_blank" rel="noopener">
                  <picture>
                    <img src={`/site/${x.id}.webp`} alt={x.alt} width={olcu[x.id][0]} height={olcu[x.id][1]} loading="lazy" decoding="async" />
                  </picture>
                  <div>
                    <h3>{x.ad}</h3>
                    <p>{x.metin}</p>
                    <span className="ac">{t.siteler.ac}</span>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer id="iletisim" className="son">
        <h2>{t.iletisim.baslik}</h2>
        <p>{t.iletisim.metin}</p>
        <a className="eposta" href={`mailto:${EPOSTA}`}>{EPOSTA}</a>
        <a className="github" href={GITHUB} target="_blank" rel="me noopener">GitHub</a>
      </footer>
    </>
  );
}
