// Açılış yolculuğu. Tek kural: ekrandaki her şey t'nin (kaydırma konumu) fonksiyonudur, geri sarınca da aynı yoldan döner.
type El = HTMLImageElement & { v?: boolean; o?: number; c?: string; h?: number; g: number; ad: string; tamam?: number };

export function baslat() {
  const bellek: Record<string, El> = {};
  const $ = (i: string) => (bellek[i] ??= document.getElementById(i) as unknown as El);
  const N: Record<string, [number, number]> = {
    sur: [2688, 2532],
    "sur-on": [2688, 265],
    teker: [1312, 1312],
    gobek: [504, 504],
    ot: [2688, 1132],
    kabin: [2688, 1512],
    yol: [2688, 1512],
    kapi: [2688, 1512],
    kafe: [2688, 1512],
    nazar: [227, 1018],
    jant: [300, 300],
    "dolmus-2": [2088, 1026],
    "dolmus-gece-2": [3000, 1156],
    "dolmus-sabah-2": [2088, 1156],
    "taksi-2": [2112, 940],
    "okul-sira": [1172, 572],
    sokak: [2688, 1512],
    durak: [2688, 1512],
    otel: [2688, 2412],
    "otel-sonuk": [2688, 2412],
    "okul-gece": [2688, 2412],
    "okul-sabah": [2688, 2412],
    istanbul: [2688, 1512],
    jant2: [200, 200],
    "jant-gece": [300, 300],
    arka: [1028, 1200],
    "masal-s": [2688, 1512],
    "oyun-s": [2688, 1512],
    "ekran-masal": [508, 1102],
    "ekran-oyun-1": [620, 1347],
    "ekran-oyun-2": [620, 1347],
    "ord-1": [1400, 1050],
    "ord-2": [1400, 1050],
    "ord-3": [1400, 1050],
  };
  const SON = 33.2,
    EK = 2.2, // Relief sahnesi için eklenen süre: 24. noktadan sonraki sahneler bu kadar kayar
    az = matchMedia("(prefers-reduced-motion:reduce)"),
    parmak = matchMedia("(pointer:coarse)").matches;
  const kucuk = parmak || Math.max(innerWidth, innerHeight) * devicePixelRatio < 1500;
  const kis = (x: number, a = 0, b = 1) => (x < a ? a : x > b ? b : x),
    ar = (a: number, b: number, k: number) => a + (b - a) * k,
    ara = (t: number, a: number, b: number) => kis((t - a) / (b - a)),
    yum = (x: number) => x * x * (3 - 2 * x),
    ustel = (a: number, b: number, k: number) => a * Math.pow(b / a, k);
  const git = (t: number, a: number, b: number) => yum(ara(t, a, b));
  let bar = 0,
    vw = 0,
    vh = 0,
    sv = 0,
    dik = false,
    capraz = 0,
    dpr = 1,
    t = 0,
    hedef = 0,
    hiz = 0,
    once = 0,
    giris = 0,
    hazir = false,
    sonT = -1,
    kareNo = 0,
    bitti = false,
    disarida = false,
    izH = 0,
    sayac = 0;

  // --- görseller: hafızada sadece yakındaki sahneler durur, uzaktakiler bırakılır (telefon sayfayı baştan yüklemesin)
  const ARALIK: Record<string, [number, number]> = {
    s1: [0, 3.9],
    s2: [2.8, 7.5],
    s3: [6.3, 11.5],
    s4: [10.1, 13.8],
    s5: [13.2, 18.1],
    s6: [17, 20.7],
    s8: [19.6, 23.7],
    s9: [22.5, 28.5],
    s10: [27.1, 31.3],
    s7: [29.9, 33.2],
  };
  const resimler = Array.from(document.querySelectorAll<El>("#sahne img"));
  for (const r of resimler) r.ad = (r.dataset.g || r.dataset.t)!;
  const araligi = (r: El) => ARALIK[r.closest(".sc")?.id ?? ""] ?? [10, 28.5];
  const adres = (r: El) => "/d/" + r.ad + (r.dataset.g && kucuk ? "-k" : "") + ".webp";
  const yukle = (r: El) => {
    if (r.getAttribute("src")) return Promise.resolve();
    r.src = adres(r);
    return r
      .decode()
      .catch(() => {})
      .then(() => {
        if (!r.getAttribute("src")) return;
        r.tamam = 1;
        sonT = -1;
      });
  };
  const uzak = (r: El) => {
    const [a, b] = araligi(r);
    return Math.max(a - hedef, hedef - b, 0);
  };
  const birak = () => {
    for (const r of resimler)
      if (r.getAttribute("src") && uzak(r) > 6.5) {
        r.removeAttribute("src");
        r.tamam = 0;
        sonT = -1;
      }
  };
  let yukleniyor = false;
  const pencere = async () => {
    birak();
    if (yukleniyor) return;
    yukleniyor = true;
    while (!bitti) {
      const r = resimler.filter((x) => !x.getAttribute("src") && uzak(x) < 4.5).sort((x, y) => uzak(x) - uzak(y))[0];
      if (!r) break;
      await yukle(r);
    }
    yukleniyor = false;
  };
  const ilk = ["sur", "suron", "dolmus", "j1", "j2"].map($);

  function olc() {
    const s = $("sahne");
    s.style.display = "";
    disarida = false;
    izH = $("iz").offsetHeight;
    bar = parseFloat(getComputedStyle(s).top) || 0;
    vw = s.clientWidth;
    vh = s.clientHeight;
    const p = document.createElement("div");
    p.style.cssText = "position:fixed;top:0;height:100vh;height:100svh;width:0";
    document.body.append(p);
    sv = p.clientHeight - (innerHeight ? parseFloat(getComputedStyle(s).top) || 0 : 0);
    p.remove();
    dik = vw / vh < 0.8;
    capraz = Math.hypot(vw, vh);
    dpr = Math.max(1, devicePixelRatio || 1);
    for (const r of resimler) {
      r.g = N[r.ad][0];
      r.style.width = r.g / dpr + "px";
    }
    sonT = -1;
  }
  // x,y: sol üst köşe; k: özgün piksel başına ekran pikseli; a: açı (kendi [ox,oy] noktası etrafında)
  function koy(e: El, x: number, y: number, k: number, a = 0) {
    let d = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${(k * dpr).toFixed(5)})`;
    if (a) {
      const o = e.g / dpr / 2;
      d += ` translate(${o}px,${o}px) rotate(${a.toFixed(4)}rad) translate(${-o}px,${-o}px)`;
    }
    e.style.transform = d;
  }
  const gor = (e: El, v: boolean) => {
    if (e.v !== v) {
      e.v = v;
      e.style.visibility = v ? (e.className === "sc" ? "visible" : "inherit") : "hidden";
    }
  };
  const say = (e: El, o: number) => {
    o = Math.round(o * 250) / 250;
    if (e.o !== o) {
      e.o = o;
      e.style.opacity = String(o);
    }
    gor(e, o > 0 && (!!e.tamam || e.tagName !== "IMG"));
  };

  // telefonda görselin alt kenarı koyu zemine yumuşak biner
  const zem = (i: string, y: number) => {
    const e = $(i),
      v = y < vh + 100;
    gor(e, v);
    if (v) e.style.transform = `translate3d(0,${(y - 110).toFixed(1)}px,0)`;
  };
  function ciz(T: number, z: number) {
    const t = T < 24 ? T : Math.max(24, T - EK);
    // ---------- 1. açılış ve teker
    const son = 0.56 * capraz,
      gen = dik ? vw * 1.3 : Math.min(vw * 0.56, sv * 1.18),
      v0 = gen / 2088,
      r0 = 141 * v0;
    const q = git(t, 1.3, 3.9),
      R = ustel(r0, (son * 649) / 240, q),
      buyut = R / r0;
    const s1 = t < 3.9;
    gor($("s1"), s1);
    if (s1) {
      const ks = Math.max((vw * 1.16) / 2688, (sv * 1.03) / 2050),
        yer = sv - (dik ? 104 : sv < 480 ? 46 : Math.min(84, sv * 0.115)),
        enk = 2688 * ks - vw,
        ile = yum(ara(t, 0, 2.2));
      const taban = yer + 142 * ks,
        kay = enk * ar(dik ? 0.56 : 0.06, 0.96, ile);
      const bx = -kay,
        by = taban - 2112 * ks;
      const vx = (dik ? vw * 0.985 - gen : ar(vw * 0.4, vw * 0.45, ile)) - (1 - giris) * (gen + vw * 0.45),
        tit = az.matches ? 0 : Math.sin(z * 0.021) * 0.5 + Math.sin(z * 0.0083) * 0.4;
      const vy = yer - 1006 * v0;
      const px = vx + 1572.6 * v0,
        py = vy + 871.4 * v0; // ön tekerin merkezi
      const od = yum(ara(q, 0, 0.42)),
        fx = ar(px, vw / 2, od),
        fy = ar(py, vh / 2, od);
      const kb = Math.pow(buyut, 0.36),
        sk = ks * kb;
      const sx = kis(fx + (bx - px) * kb, vw - 2688 * sk, 0),
        sy = kis(fy + (by - py) * kb, vh - 2532 * sk, 0);
      const kapali = R > son * 1.02 && $("teker").tamam;
      gor($("on"), !kapali);
      if (!kapali) {
        koy($("sur"), sx, sy, sk);
        koy($("suron"), sx, sy + 1235 * sk, sk);
        say($("isim"), 1 - ara(t, 1.6, 2.05));
        const is = $("isim"),
          ik = 1 + (kb - 1) * 0.7;
        is.style.transform = `translate3d(${(vw / 2 - (vw / 2) * ik - (1 - 1 / kb) * vw * 0.12).toFixed(1)}px,${(sv * (dik ? 0.1 : 0.05) - (kb - 1) * sv * 0.35).toFixed(1)}px,0) scale(${ik.toFixed(4)})`;
        koy($("dolmus"), fx + (vx - px) * buyut, fy + (vy - py) * buyut + tit, v0 * buyut);
        const aci = ((kay - (1 - giris) * (gen + vw * 0.45) * -1) / r0) * 1.2,
          kj = (92.3 * v0 * buyut) / 149.3;
        const jx = (e: El, x: number, y: number) =>
          koy(e, fx + (vx + x * v0 - px) * buyut - 150 * kj, fy + (vy + y * v0 - py) * buyut - 150 * kj + tit * 0.3, kj, aci + q * 1.5);
        jx($("j1"), 1572.6, 871.4);
        jx($("j2"), 527.4, 872.6);
        const o = $("ot"),
          ot = ara(t, 0.35, 1.75),
          ow = Math.max(vw * 1.15, 760) / 2688;
        gor(o, !!(o.tamam && ot > 0 && ot < 1));
        koy(o, ar(vw * 1.02, -2688 * ow * 1.6, ot), vh - 1132 * ow * 0.93 + 8, ow * (1 + ot * 0.35));
      }
      const tk = $("teker"),
        gb = $("gobek"),
        kt = R / 649;
      say(tk, ara(R, Math.max(90, r0 * 1.3), Math.max(150, r0 * 2.1)));
      say(gb, (tk.o ?? 0) * (1 - ara(R, son * 0.9, son * 1.5)));
      koy(tk, fx - 656 * kt, fy - 656 * kt, kt, q * 2.4);
      koy(gb, fx - 252 * kt, fy - 248 * kt, kt);
    }
    // ---------- 2. kabin, yol ve sur kapısı
    const s2 = R > son * 0.8 && t < 7.45;
    gor($("s2"), s2);
    if (s2) {
      const ka = Math.max(vw / 2688, vh / 1512) * 1.05,
        cik = git(t, 5.1, 6.3),
        kc = ka * ustel(1, Math.max(vw / (1380 * ka), vh / (430 * ka), 1.6), cik * cik * 0.4 + cik * 0.6);
      const bak = dik ? ar(0.3, 0.5, git(t, 3.9, 5)) : vw / vh < 1.3 ? ar(0.42, 0.5, git(t, 3.9, 5)) : 0.5;
      const ust = kis(sv * 0.47 - ka * 700, vh - 1512 * ka, 0),
        cx0 = kis(vw / 2 - bak * 2688 * ka, vw - 2688 * ka, 0);
      const sars = az.matches ? 0 : (Math.sin(z * 0.004) * 1.6 + Math.sin(z * 0.0131) * 0.7) * (1 - cik);
      const ex = cx0 + 1344 * ka,
        ey = ust + 600 * ka,
        ox = ar(ex, vw / 2, cik),
        oy = ar(ey, vh * 0.5, cik);
      const kx = ox - 1344 * kc,
        ky = oy - ar(600, 560, cik) * kc + sars;
      const kab = $("kabin"),
        ici = t < 6.3;
      gor(kab, ici && !!kab.tamam);
      if (ici) koy(kab, kx, ky, kc);
      const nz = $("nazar");
      gor(nz, ici && !!nz.tamam);
      if (ici) {
        const a = (az.matches ? 0 : Math.sin(z * 0.0021) * 0.045) + kis(hiz * 0.05, -0.3, 0.3),
          kn = kc * 0.4,
          e = nz;
        e.style.transform = `translate3d(${(kx + 1336 * kc - 113 * kn).toFixed(2)}px,${(ky + 418 * kc).toFixed(2)}px,0) scale(${(kn * dpr).toFixed(5)}) translate(${113 / dpr}px,0) rotate(${a.toFixed(4)}rad) translate(${-113 / dpr}px,0)`;
      }
      // yol: kemer (1345,933) hizasında kapı görseliyle üst üste biner
      const ky0 = Math.max((vw * 1.12) / 2688, (vh * 0.62) / 600, (vh * 0.5) / 860),
        bit = (Math.max(vw / 520, vh / 560) * 1.06) / 0.1455;
      const kr = ky0 * ustel(ustel(1, 1.55, ara(t, 2.9, 5.1)), bit / ky0, Math.pow(ara(t, 4.9, 7.4), 1.25)),
        kp = kr * 0.1455;
      const in2 = git(t, 6, 7.2),
        hy = ar(880, 933 - 380 * 0.1455, in2),
        gx = ox,
        gy = ar(oy + 20 * ka, vh * 0.5, cik);
      const kapO = $("kapi").tamam ? ara(kr / ky0, 2.4, 4.4) : 0,
        es = dik ? (vh / 1290) * 0.72 : Math.max(vw / 1500, vh / 1000),
        yolO = 1 - ara(kp, es, es * 1.22);
      say($("yol"), yolO * ($("kapi").tamam ? 1 : kis(yolO + 0.001)));
      koy($("yol"), gx - 1345 * kr, gy - hy * kr, kr);
      say($("kapi"), kapO);
      koy($("kapi"), gx - 1343 * kp, gy + (933 - hy) * kr - 1209 * kp, kp);
    }
    // ---------- 3. kafe ve Ord
    const s3 = t > 6.3 && t < 11.5;
    gor($("s3"), s3);
    if (s3) {
      const kf0 = Math.max(vw / 2688, vh / 1512) * 1.04,
        yak = git(t, 7.3, 8.5),
        geri = (1 - git(t, 6.4, 7.5)) * 0.12;
      const cg = dik ? Math.min(vw * 0.93, sv * 0.6) : Math.min(vw * 0.47, sv * 1.0),
        son3 = Math.max(kf0 * 1.02, cg / 600),
        k = ustel(kf0, son3, yak) * (1 + geri);
      const hx = ar(vw / 2, dik || vw / vh < 1.15 ? vw / 2 : vw * 0.7, yak),
        hy = ar(vh / 2 + (1007 - 756) * kf0, dik ? sv * (vw > 600 ? 0.42 : 0.33) : sv * 0.5, yak);
      const x = kis(hx - 1344 * k, vw - 2688 * k, 0),
        y = ar(kis(hy - 1007 * k, vh - 1512 * k, 0), Math.min(0, hy - 1007 * k), dik ? git(t, 7.9, 8.5) : 0);
      const goc = (e: El) => gor(e, !!e.tamam);
      goc($("kafe"));
      koy($("kafe"), x, y, k);
      goc($("sokak"));
      koy($("sokak"), x + (1344 - 1960 * 0.75 + (1 - yak) * 24) * k, y + (960 - 2000 * 0.75) * k, 0.75 * k);
      const ge = ara(t, 7.35, 9.2);
      goc($("gecen"));
      koy($("gecen"), x + ar(-260, 1960, ge) * k, y + (1010 - 1006 * 0.5) * k, 0.5 * k);
      zem("z3", y + 1512 * k);
      const w = 0.4076 * k,
        X = x + (1344.5 - 700 * 0.4076) * k,
        Y = y + 793 * k;
      (
        [
          ["o1", 1],
          ["o2", git(t, 8.55, 8.8)],
          ["o3", git(t, 9.25, 9.5)],
        ] as [string, number][]
      ).forEach(([i, o]) => {
        say($(i), o);
        koy($(i), X, Y, w);
      });
    }
    // Sahnelerin içinden geçen dolmuş: (x, yer) sol alt, v ölçek, yol tekerin döndüğü mesafe
    const arac = (gov: string, j: string[], x: number, yer: number, v: number, op = 1) => {
      const e = $(gov);
      say(e, op);
      koy(e, x, yer - 1006 * v, v);
      [527.4, 1572.6].forEach((c, i) => {
        const w = $(j[i]);
        say(w, e.tamam ? op : 0);
        koy(w, x + (c - 92.7) * v, yer - 1006 * v + (872 - 92.7) * v, 0.618 * v, x / (141 * v));
      });
    };
    // Kamera: [an, resimde bakılan nokta x y, ölçek]; noktalar arasında yumuşak kayar, resmin dışına taşmaz
    const kam = (an: number, yol: [number, number, number, number][], alt: number) => {
      let i = 0;
      while (i < yol.length - 2 && an > yol[i + 1][0]) i++;
      const a = yol[i],
        b = yol[i + 1],
        q = git(an, a[0], b[0]),
        k = ustel(a[3], b[3], q);
      return { k, x: kis(vw / 2 - ar(a[1], b[1], q) * k, vw - 2688 * k, 0), y: kis(alt * 0.52 - ar(a[2], b[2], q) * k, alt - 1512 * k, 0) };
    };
    // uygulama bildirimi: resimdeki bir noktanın üstünde (ya da solunda) durur, ekrandan taşmaz
    const bildir = (i: string, ix: number, iy: number, p: { k: number; x: number; y: number }, o: number, sol = false) => {
      const e = $(i);
      say(e, o);
      if (o <= 0) return;
      const w = e.offsetWidth,
        h = e.offsetHeight,
        x = kis(p.x + ix * p.k - (sol ? w : w / 2), 12, vw - w - 12);
      e.style.transform = `translate3d(${x.toFixed(1)}px,${(p.y + iy * p.k - (sol ? h / 2 : h) + (1 - o) * 14).toFixed(1)}px,0) scale(${(0.9 + 0.1 * o).toFixed(3)})`;
    };
    // ---------- 4. gece otel. Kafeden buraya dolmuş ekranı silerek geçer
    const genis = vw > 600,
      sis = $("silen"),
      gec = ara(t, 10.1, 11.4),
      silK = vh / 690,
      silX = ar(-1500 * silK, vw + 60, gec),
      dikis = silX + 1411 * silK;
    const sil = gec > 0 && gec < 1 && !!sis.tamam;
    gor(sis, sil);
    if (sil) koy(sis, silX, -128 * silK, silK, 0);
    const kes = (e: El, c: string) => {
      if (e.c !== c) {
        e.c = c;
        e.style.clipPath = c;
      }
    };
    kes($("s3"), gec > 0 ? `inset(0 0 0 ${kis(dikis, 0, vw).toFixed(1)}px)` : "none");
    const cov = Math.max(vw / 2688, vh / 1512),
      yuksel = git(t, 12.75, 13.85),
      D = vh * 0.95;
    const s4 = t > 10.1 && t < 13.7;
    gor($("s4"), s4);
    if (s4) {
      const k = dik ? (vw * 2.05) / 2688 : cov * (vw / vh < 1.5 ? 1.12 : 1.26),
        yak = 1 + 0.05 * ara(t, 10.2, 13),
        kk = k * yak;
      const alt = dik ? ar(1, (sv * (genis ? 0.7 : 0.62)) / vh, 1) * vh : vh + (1512 * kk - vh) * 0.35,
        y = alt - 1512 * kk + yuksel * D,
        x = kis((dik ? vw / 2 : vw * 0.63) - 1344 * kk, vw - 2688 * kk, 0);
      koy($("osonuk"), x, y - 900 * kk, kk);
      zem("z4", y + 1512 * kk);
      gor($("osonuk"), !!$("osonuk").tamam);
      const kat = [1512, 1010, 888, 770, 650, 528, 0],
        ad = ara(t, 11.75, 12.7) * 6,
        ka = Math.min(5, Math.floor(ad)),
        ke = ad >= 6 ? -900 : ar(kat[ka], kat[ka + 1], kis((ad - ka) * 4));
      const ot = $("otel-isik");
      gor(ot, !!ot.tamam);
      koy(ot, x, y - 900 * kk, kk);
      kes(ot, ke <= -900 ? "none" : `inset(${(((900 + ke) / 2412) * 100).toFixed(2)}% 0 0 0)`);
      // dolmuş lobinin önüne yanaşır, durunca ışıklar yanar; kamera kalkarken yoluna devam eder
      const vv = (dik ? 0.4 : 0.3) * kk,
        dur = x + (dik ? 1290 : 2020) * kk - 2088 * vv,
        gir = 1 - Math.pow(1 - ara(t, 10.75, 11.9), 2);
      arac("og", ["og1", "og2"], ar(-2500 * vv, dur, gir) + Math.pow(ara(t, 12.85, 13.7), 2) * (vw + 300 * kk - dur), y + (dik ? 1400 : 1385) * kk, vv);
      $("s4").style.opacity = String(1 - ara(t, 13.35, 13.65));
    }
    // ---------- 5. okul: gece açık kapı, sabah kartlı geçiş
    const s5 = t > 13.3 && t < 18.1;
    gor($("s5"), s5);
    const sin = git(t, 17.1, 18),
      sin2 = git(t, 19.7, 20.6);
    if (s5) {
      const ge = git(t, 15.5, 16.1),
        k0 = cov * (dik ? 1.02 : 1.05),
        k1 = dik ? Math.max(0.4, vw / 860) : Math.max(cov * 1.5, vh / 1080),
        k = ustel(k0, k1, git(t, 14.2, 16.3)) * (1 + 0.02 * ara(t, 16.3, 18));
      const hx = ar(vw / 2, dik ? vw / 2 - 290 * k * git(t, 15.7, 16.7) : vw * 0.5, git(t, 14.6, 16.2)),
        hy = dik ? sv * (genis ? 0.36 : 0.31) : vh * 0.5,
        yk = kis(hy - 960 * k, vh - 1512 * k, 900 * k),
        y = ar(yk, dik ? hy - 960 * k : yk, ge) + (1 - git(t, 13.3, 14.6)) * D * 0.6,
        x = kis(hx - 1344 * k, vw - 2688 * k, 0);
      const g = $("ogece"),
        m = $("osabah"),
        gun = git(t, 15.15, 15.6);
      gor(g, !!g.tamam && gun < 1);
      koy(g, x, y - 900 * k, k);
      say(m, gun);
      koy(m, x, y - 900 * k, k);
      // Dolmuş durmadan geçer. Kapının önünü kapattığı anda gün doğar, arkasında kart sırası kalır
      const vv = 0.62 * k,
        gx = 190 + 2444 * (t - 15.15),
        ax = x + gx * k,
        yolda = gx > -2000 && gx < 2700;
      arac("ds", ["ds1", "ds2"], ax, y + 1496 * k, vv, yolda && gun > 0 ? 1 : 0);
      arac("dg", ["dg1", "dg2"], ax, y + 1496 * k, vv, yolda ? 1 - gun : 0);
      const c = $("sira"),
        dik5 = ax + 1044 * vv;
      gor(c, !!c.tamam && gun > 0 && dik5 > 0);
      koy(c, x + 1309 * k, y + 940 * k, k);
      kes($("kuyruk"), dik5 < vw ? `inset(0 ${kis(vw - dik5, 0, vw).toFixed(1)}px 0 0)` : "none");
      zem("z5", y + 1512 * k);
    }
    // silecek: ekranın altındaki bir noktadan döner, arkasında yeni sahneyi bırakır
    const px = vw / 2,
      py = vh * 1.12,
      uz = Math.hypot(vw / 2, py) * 1.08,
      aci = (s: number) => ar(-1.75, 1.75, s);
    const dilim = (a0: number, a1: number) => {
      let p = `${px.toFixed(1)}px ${py.toFixed(1)}px`;
      for (let i = 0; i <= 8; i++) {
        const a = ar(a0, a1, i / 8);
        p += `,${(px + Math.sin(a) * uz * 1.6).toFixed(1)}px ${(py - Math.cos(a) * uz * 1.6).toFixed(1)}px`;
      }
      return `polygon(${p})`;
    };
    kes($("s5"), sin > 0 ? dilim(aci(sin), 1.8) : "none");
    const kol = $("silecek"),
      ko = sin > 0 && sin < 1 ? aci(sin) : sin2 > 0 && sin2 < 1 ? aci(1 - sin2) : 9;
    gor(kol, ko < 9);
    if (ko < 9) {
      kol.style.height = uz * 1.1 + "px";
      kol.style.transform = `translate3d(${(px - 9).toFixed(1)}px,${py.toFixed(1)}px,0) rotate(${(ko + Math.PI).toFixed(4)}rad)`;
    }
    // ---------- 6. yağmurda 44 Taksi: dolmuş geçer, kamera durağa yaklaşır, taksi yanaşır, çağrı gelince kalkar
    const s6 = t > 17.05 && t < 20.65;
    gor($("s6"), s6);
    if (s6) {
      const alt = dik ? sv * (genis ? 0.7 : 0.64) : vh,
        k0 = dik ? Math.max(alt / 1512, vw / 2688) * 1.04 : cov * 1.03,
        p = kam(
          t,
          dik
            ? [[17, 1640, 700, k0], [18.1, 1760, 740, k0], [19, 1880, 860, k0 * 1.36], [20.7, 1890, 870, k0 * 1.4]]
            : [[17, 1300, 756, k0], [18.1, 1344, 756, k0 * 1.02], [19, 1720, 905, k0 * 1.27], [20.7, 1735, 905, k0 * 1.31]],
          alt,
        ),
        m = $("durak");
      gor(m, !!m.tamam);
      koy(m, p.x, p.y, p.k);
      // taksi
      const v = (dik ? 0.5 : 0.6) * p.k,
        dur = dik ? 1352 : 1405,
        gel = 1 - Math.pow(1 - ara(t, 18.05, 18.85), 2.4),
        kalk = Math.pow(ara(t, 19.4, 20.4), 2),
        tx = p.x + (ar(-1700, dur, gel) + kalk * 2400) * p.k,
        ty = p.y + (dik ? 1385 : 1448) * p.k - 790 * v,
        a = tx / (101 * v),
        e = $("taksi-arac"),
        ok = !!e.tamam && t > 18;
      gor(e, ok);
      koy(e, tx, ty, v);
      (
        [
          ["k1", 477],
          ["k2", 1728.6],
        ] as [string, number][]
      ).forEach(([i, c]) => {
        const w = $(i);
        gor(w, ok && !!w.tamam);
        koy(w, tx + (c - 100) * v, ty + 541.2 * v, v, a);
      });
      const dv = (dik ? 0.62 : 0.78) * p.k,
        gx = ar(-2500, 3000, ara(t, 17.3, 18.55));
      arac("tg", ["tg1", "tg2"], p.x + gx * p.k, p.y + 1484 * p.k, dv, gx > -2500 && gx < 3000 ? 1 : 0);
      bildir("b-taksi", 1890, 655, p, Math.min(ara(t, 18.95, 19.12), 1 - ara(t, 19.6, 19.75)));
      zem("z6", p.y + 1512 * p.k);
      const dz = az.matches ? 0 : (z * 0.95) % 512;
      $("yagmur").style.transform = `translate3d(${(-dz * 0.22).toFixed(1)}px,${dz.toFixed(1)}px,0)`;
      kes($("s6"), sin2 > 0 ? dilim(-1.8, aci(1 - sin2)) : "none");
    }
    // Telefonlu üç sahne aynı kurala uyar: cihaz geniş ekranda sağda, dik ekranda üstte durur
    const cihaz = (hy: number, boy: number, t0: number, t1: number) => {
      const k = (dik ? Math.max((0.5 * sv) / boy, vw / 2688) : Math.max(cov * 1.04, (0.58 * vw) / 1344)) * (1 + 0.05 * ara(t, t0, t1)),
        cx = dik ? vw / 2 : vw * 0.58,
        y = dik ? sv * (genis ? 0.34 : 0.31) - hy * k : kis(vh * 0.5 - hy * k, vh - 1512 * k, 0);
      return { k, x: kis(cx - 1344 * k, vw - 2688 * k, 0), y };
    };
    const ekran = (i: string, ox: number, oy: number, en: number, p: { k: number; x: number; y: number }, op = 1) => {
      const e = $(i),
        w = en / N[e.ad][0];
      say(e, op);
      koy(e, p.x + (ox - en / 2) * p.k, p.y + oy * p.k - (N[e.ad][1] * w * p.k) / 2, w * p.k);
    };
    // ---------- 7. TaleTrails: gece ormanında masal; sahne kitap sayfası gibi çevrilir
    const iris = ara(t, 22.55, 23.5),
      s8 = t > 19.65 && t < 23.52;
    gor($("s8"), s8);
    let bx = vw / 2,
      by = vh / 2;
    if (s8) {
      const p = cihaz(778, 960, 19.7, 23.6);
      gor($("masal"), !!$("masal").tamam);
      koy($("masal"), p.x, p.y, p.k);
      zem("z8", p.y + 1512 * p.k);
      ekran("em", 1344, 778, 440, p);
      bx = p.x + 1344 * p.k;
      by = p.y + 640 * p.k;
    }
    // ---------- 8. Relief: masaldaki ateş böceğinin ışığı sokak lambasına döner. Balkon, kapı, bütün sokak
    const gec2 = ara(t, 24.9, 26.2),
      silX2 = ar(-1500 * silK, vw + 60, gec2),
      s9 = t > 22.55 && t < 26.25;
    gor($("s9"), s9);
    if (gec2 > 0 && gec2 < 1 && sis.tamam) {
      gor(sis, true);
      koy(sis, silX2, -128 * silK, silK, 0);
    }
    const isik = $("isik");
    say(isik, s9 ? Math.min(ara(iris, 0, 0.06), 1 - ara(iris, 0.55, 0.85)) : 0);
    if (s9) {
      const alt = dik ? sv * (genis ? 0.7 : 0.64) : vh,
        k0 = dik ? Math.max(alt / 1512, vw / 2688) * 1.02 : cov * 1.02,
        yk = k0 * (dik ? 1.95 : 1.8),
        p = kam(
          T,
          [
            [22.5, 420, 740, k0 * 1.5],
            [23.35, 520, 720, k0 * 1.5],
            [24, 1880, 620, yk],
            [24.4, 1890, 630, yk * 1.03],
            [24.95, 1990, 1060, yk],
            [25.25, 1990, 1070, yk * 1.03],
            dik ? [25.8, 1930, 756, k0] : [25.8, 1344, 756, k0],
            dik ? [28.5, 1950, 756, k0 * 1.04] : [28.5, 1380, 756, k0 * 1.04],
          ],
          alt,
        ),
        r = $("sokak-r");
      gor(r, !!r.tamam);
      koy(r, p.x, p.y, p.k);
      zem("z9", p.y + 1512 * p.k);
      bildir("b-elif", dik ? 1880 : 1690, dik ? 452 : 560, p, ara(T, 24, 24.2), !dik);
      bildir("b-ona", dik ? 2010 : 1960, dik ? 935 : 1010, p, ara(T, 24.95, 25.15), !dik);
      let c = "none";
      if (iris < 1) {
        const q = yum(iris),
          rr = capraz * 1.15 * Math.pow(iris, 2.3) + 2,
          cx = ar(bx, p.x + 396 * p.k, q),
          cy = ar(by, p.y + 770 * p.k, q);
        c = `circle(${rr.toFixed(1)}px at ${cx.toFixed(1)}px ${cy.toFixed(1)}px)`;
        isik.style.transform = `translate3d(${(cx - 500).toFixed(1)}px,${(cy - 500).toFixed(1)}px,0) scale(${((rr + 26) / 300).toFixed(4)})`;
      } else if (gec2 > 0) c = `inset(0 0 0 ${kis(silX2 + 1411 * silK, 0, vw).toFixed(1)}px)`;
      kes($("s9"), c);
    }
    // ---------- 9. oyun: ön paneldeki telefon; ekranının içinden son durağa geçilir
    const s10 = t > 24.9 && t < 29.1,
      gir = git(t, 27.7, 29.05);
    gor($("s10"), s10);
    if (s10) {
      const p = cihaz(751, 1040, 24.9, 27.7);
      if (gir > 0) {
        const k = p.k * ustel(1, (Math.max(vw / 400, vh / 860) / p.k) * 1.05, gir),
          ox = p.x + 1344 * p.k,
          oy = p.y + 751 * p.k;
        p.x = ar(ox, vw / 2, gir) - 1344 * k;
        p.y = ar(oy, vh / 2, gir) - 751 * k;
        p.k = k;
      }
      const o = $("oyun"),
        ac = 1 - ara(t, 27.75, 28.25);
      gor(o, !!o.tamam);
      koy(o, p.x, p.y, p.k);
      zem("z10", p.y + 1512 * p.k);
      ekran("eo1", 1344, 751, 462, p, ac);
      ekran("eo2", 1344, 751, 462, p, ac * git(t, 26.75, 26.95));
    }
    // ---------- 10. son durak: dolmuş arkadan, İstanbul'a gidiyor
    const s7 = t > 27.7;
    gor($("s7"), s7);
    if (s7) {
      const son7 = ara(t, 27.7, 31),
        k = cov * ar(1.03, 1.12, son7),
        ux = vw / 2,
        uy = vh * (dik ? 0.66 : 0.7),
        x = kis(ux - 1344 * k, vw - 2688 * k, 0),
        y = kis(uy - 1036 * k, vh - 1512 * k, 0),
        ufuk = y + 1030 * k;
      const i = $("istanbul");
      gor(i, !!i.tamam);
      koy(i, x, y, k);
      const u = 1 - Math.pow(1 - ara(t, 28.3, 30.9), 1.6),
        h = ustel(vh * (dik ? 0.5 : 0.7), vh * (dik ? 0.12 : 0.15), u),
        q = h / 1200,
        yer = ufuk + h * 0.62;
      const r = $("arka");
      gor(r, !!r.tamam);
      koy(r, x + 1344 * k - 514 * q + h * 0.1, yer - 1190 * q + (az.matches ? 0 : Math.sin(z * 0.02) * 0.4), q);
    }
    // ---------- yazılar
    const tt = t;
    const yaz = (i: string, g0: number, g1: number, c0: number, c1: number, alt: number, t = tt) => {
      const e = $(i),
        o = Math.min(g0 === g1 ? 1 : ara(t, g0, g1), 1 - ara(t, c0, c1));
      say(e, o);
      if (o > 0) {
        e.h = e.h || e.offsetHeight;
        e.style.transform = `translate3d(0,${(sv - alt - e.h + (1 - o) * (t > c0 ? -18 : 18)).toFixed(1)}px,0)`;
      }
      return o;
    };
    const pay = dik ? 22 : Math.max(18, sv * 0.05);
    yaz("y1", 0, 0, 0.5, 0.95, dik ? 20 : 16);
    const b = yaz("y2", 3.95, 4.3, 5.1, 5.45, pay),
      c = yaz("y3", dik ? 8.12 : 7.75, dik ? 8.42 : 8.15, 9.95, 10.25, dik ? pay + 46 : pay + 40);
    const u = dik ? pay + 10 : pay,
      d4 = yaz("y4", 11.35, 11.7, 12.75, 13.05, u),
      e5 = yaz("y5", 15.75, 16.1, 17.0, 17.25, u),
      f6 = yaz("y6", 18.6, 18.9, 19.65, 19.9, u);
    const g8 = yaz("y8", 20.8, 21.15, 22.25, 22.5, u),
      h9 = yaz("y9", 25.65, 25.95, 26.95, 27.2, u, T),
      i10 = yaz("y10", 26.1, 26.4, 27.45, 27.75, u);
    yaz("y7", 29.7, 30.2, 40, 41, sv * (dik ? 0.68 : 0.58));
    say($("golge"), Math.max(b, c, d4, e5, f6, g8, h9, i10));
    const li = document.querySelectorAll<HTMLElement>("#y3 li");
    [
      [7.9, 8.55],
      [8.6, 9.25],
      [9.3, 12],
    ].forEach(([p, r], i) => (li[i].style.opacity = c ? Math.min(ara(t, p, p + 0.2), 1 - ara(t, r - 0.1, r + 0.05)).toFixed(3) : "0"));
  }

  const oku = () => {
    const m = Math.max(1, $("iz").offsetHeight - vh - bar);
    hedef = kis(scrollY / m) * SON;
    if (az.matches)
      hedef = [0, 4.6, 8.5, 9, 9.7, 12.5, 14.6, 16.6, 19, 21.6, 26.4, 29, 33.2].reduce((a, b) => (Math.abs(b - hedef) < Math.abs(a - hedef) ? b : a));
  };
  function kare(z: number) {
    if (bitti) return;
    kareNo = requestAnimationFrame(kare);
    const dt = Math.min(64, z - once || 16);
    once = z;
    const e = t;
    t += (hedef - t) * (az.matches ? 1 : 1 - Math.exp(-dt / (parmak ? 70 : 110)));
    if (Math.abs(hedef - t) < 0.0004) t = hedef;
    hiz += (((t - e) / dt) * 1000 - hiz) * 0.12;
    if (hazir && giris < 1) giris = az.matches ? 1 : Math.min(1, giris + (1 - giris) * (1 - Math.exp(-dt / 420)) + (0.0004 * dt) / 16);
    // Yolculuk bitince sahne tamamen kapanır: sayfa sonunda esneyince arkadan görünmesin
    const dis = scrollY > izH;
    if (dis !== disarida) {
      disarida = dis;
      $("sahne").style.display = dis ? "none" : "";
      sonT = -1;
    }
    if (hazir && ++sayac % 12 === 0) void pencere();
    if (document.hidden || dis || (t === sonT && giris === 1 && t > 6.4 && (t < 17 || az.matches))) return;
    sonT = t;
    ciz(t, z);
  }
  const sifirla = () => {
    for (const s of document.querySelectorAll("#yazi section")) (s as unknown as El).h = 0;
  };
  let gw = innerWidth,
    gh = innerHeight;
  // Telefonda adres çubuğu açılıp kapanınca ölçüler değişmesin
  const boyut = () => {
    if (innerWidth === gw && parmak && Math.abs(innerHeight - gh) < 140) return;
    gw = innerWidth;
    gh = innerHeight;
    sifirla();
    olc();
    oku();
  };
  addEventListener("scroll", oku, { passive: true });
  addEventListener("resize", boyut);
  olc();
  oku();
  t = hedef;
  Promise.all([...(hedef < 4 ? ilk.map(yukle) : []), document.fonts.ready]).then(async () => {
    hazir = true;
    sifirla();
    // Dosyaları sırayla önbelleğe indir; çözülmüş resimler hafızada tutulmaz
    for (const u of new Set([...resimler].sort((x, y) => araligi(x)[0] - araligi(y)[0]).map(adres))) {
      if (bitti) return;
      await fetch(u)
        .then((c) => c.blob())
        .catch(() => {});
    }
  });
  kareNo = requestAnimationFrame(kare);
  return () => {
    bitti = true;
    cancelAnimationFrame(kareNo);
    removeEventListener("scroll", oku);
    removeEventListener("resize", boyut);
  };
}
