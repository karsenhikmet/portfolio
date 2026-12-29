import type { Metadata } from "next";
import Link from "next/link";
import { ADRES, EPOSTA, GITHUB, type Dil } from "@/lib/icerik";
import { PROJE_ADLARI, projeler, projeYolu, type ProjeAdi } from "@/lib/projeler";
import Ust from "./Ust";

export function projeMeta(dil: Dil, ad: ProjeAdi): Metadata {
  const p = projeler[dil].projeler[ad];
  const baslik = `${p.ad} | Hikmet Karsen`;
  return {
    title: baslik,
    description: p.ozet,
    alternates: { canonical: projeYolu(dil, ad), languages: { tr: projeYolu("tr", ad), en: projeYolu("en", ad), "x-default": projeYolu("tr", ad) } },
    openGraph: { title: baslik, description: p.ozet, url: projeYolu(dil, ad), type: "article", siteName: "Hikmet Karsen", images: { url: `/p/${ad}.webp`, width: 1920 } },
  };
}

function Sekil({ tur, s, alt }: { tur: string; s: Record<string, string>; alt: string }) {
  if (tur === "fiyat")
    return (
      <figure className="sekil s-ekran">
        <picture>
          <img src="/p/ord-ekran-3.webp" alt={alt} width={1200} height={900} loading="lazy" decoding="async" />
        </picture>
      </figure>
    );
  return (
    <figure className={`sekil s-${tur}`} role="img" aria-label={alt}>
      <div aria-hidden="true">{icerikler[tur](s)}</div>
    </figure>
  );
}

const icerikler: Record<string, (s: Record<string, string>) => React.ReactNode> = {
  yaris: (s) => (
    <>
      <p className="ust-yazi">{s.istek}</p>
      <div className="noktalar">{Array.from({ length: 50 }, (_, i) => <i key={i} className={i === 27 ? "evet" : ""} />)}</div>
      <p className="sonuc"><b>{s.kabul}</b><span>{s.ret}</span></p>
    </>
  ),
  defter: (s) => (
    <>
      <p className="ust-yazi">{s.ornek}</p>
      <dl>
        <div className="yanlis"><dt>{s.oda}</dt><dd>2.400,00</dd></div>
        <div><dt>{s.ters}</dt><dd>−2.400,00</dd></div>
        <div><dt>{s.dogru}</dt><dd>2.100,00</dd></div>
        <div className="toplam"><dt>{s.bakiye}</dt><dd>2.100,00</dd></div>
      </dl>
    </>
  ),
  duvar: (s) => (
    <>
      <p className="ust-yazi">{s.soran}</p>
      <div className="iki">
        <div className="acik"><b>{s.otelA}</b><i /><i /><i /><span>{s.gorur}</span></div>
        <div className="kapali"><b>{s.otelB}</b><i /><i /><i /><span>{s.bos}</span></div>
      </div>
    </>
  ),
  tekrar: (s) => (
    <>
      <div className="taraflar"><b>{s.cihaz}</b><b>{s.sunucu}</b></div>
      <ol>
        <li className="saga">{s.gonder}</li>
        <li className="orada">{s.kaydet}</li>
        <li className="kopuk">{s.kopuk}</li>
        <li className="saga">{s.yine}</li>
        <li className="sola">{s.ayni}</li>
      </ol>
      <p className="sonuc"><b>{s.mutfak}</b></p>
    </>
  ),
  cihaz: (s) => (
    <>
      <p className="ust-yazi">{s.iptal}</p>
      <div className="tablet"><span>{s.menuYok}</span><span>{s.siparisYok}</span></div>
    </>
  ),
  kart: (s) => (
    <>
      <p className="ust-yazi">{s.uydurma}</p>
      <dl>
        <div className="bas"><dt>{s.okuyucu}</dt><dd>{s.saklanan}</dd></div>
        <div><dt><small>{s.onluk}</small>2712847316</dt><dd>A1B2C3D4</dd></div>
        <div><dt><small>{s.tersOnluk}</small>3569595041</dt><dd>A1B2C3D4</dd></div>
        <div><dt><small>{s.onalti}</small>a1b2c3d4</dt><dd>A1B2C3D4</dd></div>
      </dl>
    </>
  ),
  kirma: (s) => (
    <div className="iki">
      <div className="acik"><b>{s.var}</b><em>✓</em><span>{s.yesil}</span></div>
      <div className="kirik"><b>{s.yok}</b><em>!</em><span>{s.kirmizi}</span></div>
    </div>
  ),
  kesinti: (s) => (
    <>
      <div className="iki">
        <div className="kapali"><b>{s.kapi}</b><i /><i /><i /><span>{s.bekler}</span></div>
        <div className="acik"><b>{s.gelince}</b><i /><i /><i /><span>{s.yollar}</span></div>
      </div>
      <p className="sonuc"><span>{s.liste}</span><b>{s.kesinDegil}</b></p>
    </>
  ),
};

export default function Proje({ dil, ad }: { dil: Dil; ad: ProjeAdi }) {
  const t = projeler[dil];
  const p = t.projeler[ad];
  const ev = dil === "tr" ? "/" : "/en";
  const veri = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: p.ad,
    description: p.ozet,
    inLanguage: dil,
    url: ADRES + projeYolu(dil, ad),
    image: `${ADRES}/p/${ad}.webp`,
    datePublished: "2026-12-30",
    author: { "@type": "Person", name: "Hikmet Karsen", url: ADRES },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(veri).replace(/</g, "\\u003c") }} />
      <Ust dil={dil} ev={ev} oteki={projeYolu(dil === "tr" ? "en" : "tr", ad)} />
      <main className={`proje proje-${ad}`}>
        <header>
          <picture>
            <source media="(max-width: 700px)" srcSet={`/p/${ad}-k.webp`} />
            <img src={`/p/${ad}.webp`} alt="" fetchPriority="high" />
          </picture>
          <div>
            <h1>{p.ad}</h1>
            <p>{p.ozet}</p>
          </div>
        </header>
        <p className="sorun">{p.sorun}</p>

        <section className="zorlar" aria-label={t.zor}>
          {p.zorlar.map((z) => (
            <article key={z.soru}>
              <div>
                <h2>{z.soru}</h2>
                {z.metin.map((m) => <p key={m}>{m}</p>)}
              </div>
              <Sekil tur={z.sekil} s={t.sekil} alt={z.alt} />
            </article>
          ))}
        </section>

        <section className="yapi">
          <h2>{p.yapi.baslik}</h2>
          <ol>{p.yapi.kutular.map((k) => <li key={k.ad}><h3>{k.ad}</h3><p>{k.is}</p></li>)}</ol>
          <p>{p.yapi.not}</p>
        </section>

        <section className="durumlar">
          <h2>{t.durum}</h2>
          <div>
            {p.durum.map((d) => (
              <div key={d.ad}>
                <h3>{d.ad}</h3>
                <ul>{d.liste.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <nav className="digerleri" aria-label={t.diger}>
          {PROJE_ADLARI.filter((x) => x !== ad).map((x) => (
            <Link key={x} href={projeYolu(dil, x)}>
              <picture>
                <img src={`/p/${x}-k.webp`} alt="" loading="lazy" decoding="async" />
              </picture>
              <b>{t.projeler[x].ad}</b>
            </Link>
          ))}
        </nav>
      </main>
      <footer id="iletisim" className="son">
        <h2>{t.yaz.baslik}</h2>
        <p>{t.yaz.metin}</p>
        <a className="eposta" href={`mailto:${EPOSTA}`}>{EPOSTA}</a>
        <a className="github" href={GITHUB} target="_blank" rel="me noopener">GitHub</a>
      </footer>
    </>
  );
}
