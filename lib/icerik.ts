export type Dil = "tr" | "en";

// www'li adres: hikmetkarsen.com oraya yönleniyor, arama motorlarına tek adres gösterilmeli
export const ADRES = "https://www.hikmetkarsen.com";
export const EPOSTA = "hikmet@hikmetkarsen.com";
export const GITHUB = "https://github.com/timeless-perfections";

export type SahneId = "musait" | "ord" | "taksi" | "otel" | "taletrails" | "relief";

type Sahne = { id: SahneId; ad: string; metin: string; durum: string; alt: string };
type Site = { id: string; ad: string; adres: string; metin: string; alt: string };

type Icerik = {
  baslik: string;
  aciklama: string;
  menu: { dil: string; dilHref: string; atla: string };
  giris: string;
  sahneler: Sahne[];
  balon: string;
  kart: { seviye: string; sehir: string };
  hat: { menu: string; projeler: string; siteler: string; iletisim: string; son: string; bas: string; korna: string; duraklar: string; kalk: string };
  siteler: { baslik: string; giris: string; ac: string; liste: Site[] };
  eski: { baslik: string; isimler: string[] };
  simdi: { baslik: string; metin: string };
  hakkinda: { baslik: string; metin: string[] };
  kimlik: { meslek: string; konular: string[] };
  iletisim: { baslik: string; metin: string };
};

const adres = {
  ozalper: "https://malatyataksiozalper.com",
  karsen: "https://karsen.de",
  cezeri: "https://cezeridemir.com",
  wammtt: "https://wammtt.com",
  mdc: "https://malatyademircelik.com",
};

export const icerik: Record<Dil, Icerik> = {
  tr: {
    baslik: "Hikmet Karsen | Otel, okul ve kafe için yazılım sistemleri",
    aciklama:
      "Diyarbakır'da yazılım geliştiriyorum. Otel ön büro programı SeaPMS, kafe sipariş ve kasa sistemi Ord, taksi çağırma uygulaması 44 Taksi ve okullar için kartlı giriş sistemi.",
    menu: { dil: "English", dilHref: "/en", atla: "İçeriğe geç" },
    giris: "Otel, okul ve kafelerin günlük işini yürüten yazılım sistemleri geliştiriyorum. Diyarbakır'da yaşıyorum, bilgisayar mühendisliği okuyorum.",
    balon: "Müsait bi' yerde!",
    kart: { seviye: "Altın kart", sehir: "Malatya" },
    hat: { menu: "Menü", projeler: "Projeler", siteler: "Siteler", iletisim: "İletişim", son: "Son durak", bas: "Kalkış", korna: "Korna çal", duraklar: "Duraklar", kalk: "Dolmuş kalkıyor, aşağı kaydır." },
    sahneler: [
      {
        id: "musait",
        ad: "Müsait Bi' Yerde",
        metin:
          "Dolmuş kaptanı olduğun bir telefon oyunu. Arkadan para uzatılıyor, üstünü denkleştirip yolcuyu tam yerinde indiriyorsun. İçinde 6 hat, 60 sefer ve 12 yolcu tipi var.",
        durum: "Oynanıyor. Telefon testleri bitince mağazalara çıkacak.",
        alt: "Sabah güneşinde deniz kenarında ahşap bir durak, çınar ağacı ve simit arabası",
      },
      {
        id: "ord",
        ad: "Ord",
        metin:
          "Kafenin siparişini, hesabını ve kasasını yürüten sistem. Müşteri masadaki özel yazılımlı cihazdan seçiyor, sipariş personelin ekranına düşüyor, işletme sahibi günün cirosunu telefonundan görüyor. Fiyatı cihaz değil sunucu hesaplıyor.",
        durum: "Geliştiriyorum. Gördüğün ekran uygulamanın kendisi.",
        alt: "Yeşil cepheli bir kafenin önünde Ord menüsünü gösteren dev tablet",
      },
      {
        id: "relief",
        ad: "Relief",
        metin:
          "Adet döngüsü takibi. Kadın gününü işliyor, partneri 6 haneli bir kodla bağlanıp o gün nasıl olduğunu görüyor. Partnerin neyi göreceğini kadın seçiyor.",
        durum: "Özel testte. Gördüğün ekranlar yeni arayüzün tasarımı.",
        alt: "Pembe akşamüstünde otobüs durağında iki dev telefon, birinde Günaydın Elif, diğerinde Elif bugün iyi yazıyor",
      },
      {
        id: "otel",
        ad: "SeaPMS",
        metin:
          "Birden fazla oteli tek yerden yöneten ön büro programı. Rezervasyon, fiyat, oda durumu, giriş çıkış, misafir hesabı ve gün sonu bir arada. Aynı odayı aynı geceye iki kişiye satmayı veritabanı reddediyor, kimlik numaraları şifreli duruyor.",
        durum: "Yapımı sürüyor. Veritabanında 1.400'den fazla otomatik kontrol çalışıyor.",
        alt: "Akşam olurken odalarının ışığı sırayla yanan deniz kenarında bir otel",
      },
      {
        id: "taksi",
        ad: "44 Taksi",
        metin:
          "Malatya için taksi çağırma uygulaması. Yolcu haritadan araç çağırıyor, şoför çağrıyı kendi telefonunda görüyor. Çok binen yolcunun kartı bronzdan gümüşe, gümüşten altına geçiyor.",
        durum: "Yolcu ve şoför tarafının tanıtım sürümü hazır.",
        alt: "Yağmurdan sonra akşam mavisinde taksi durağı, turuncu taksi ve arkada karlı dağlar",
      },
      {
        id: "taletrails",
        ad: "TaleTrails",
        metin:
          "Çocuklar için Türkçe sesli masal uygulaması. Masal okunurken sırası gelen kelime ekranda renkleniyor, çocuk dinlerken yazıyı da takip ediyor.",
        durum: "Kapalı testte. Gördüğün ekran yeni arayüzün tasarımı.",
        alt: "Gece ormanında meşe ağacına yaslı dev bir telefon, ekranında ateş böceği Pırpır'ın masalı",
      },
    ],
    siteler: {
      baslik: "İşletmelere yaptığım siteler",
      giris: "Hepsi yayında, tıklayıp bakabilirsin.",
      ac: "Siteyi aç",
      liste: [
        { id: "ozalper", ad: "Özalper Taksi", adres: adres.ozalper, metin: "Malatya'da taksi durağı. Telefon ve WhatsApp düğmesi ilk ekranda, gece taksi arayan başka bir şey aramıyor.", alt: "Özalper Taksi sitesinin sarı ana sayfası" },
        { id: "karsen", ad: "Karsen Baustoff", adres: adres.karsen, metin: "Almanya Pfungstadt'ta boyacı ve sıvacılara malzeme satan mağaza. Site Almanca.", alt: "Karsen Baustoff sitesinin turuncu ana sayfası ve mağaza fotoğrafı" },
        { id: "cezeri", ad: "Cezeri Metal", adres: adres.cezeri, metin: "Diyarbakır Bağcılar'da demir doğrama ve kaynak atölyesi.", alt: "Cezeri Metal sitesinin siyah turuncu ana sayfası" },
        { id: "wammtt", ad: "WAMMTT", adres: adres.wammtt, metin: "Giyim markasının internet mağazası.", alt: "WAMMTT sitesinden güneş gözlüklü iki manken" },
        { id: "mdc", ad: "Malatya Demir Çelik", adres: adres.mdc, metin: "Malatya'da çelik yapı firması. Bitirdikleri işler sitede kendi fotoğraflarıyla duruyor.", alt: "Malatya Demir Çelik sitesinin projeler sayfası" },
      ],
    },
    eski: { baslik: "Yaptığım, artık yayında olmayanlar", isimler: ["Elpis Software", "Baran Fotoğraf", "Arion"] },
    hakkinda: {
      baslik: "Nasıl çalışıyorum",
      metin: [
        "En çok, aynı anda birçok kişinin kullandığı, para ve kayıt tutan sistemlerle uğraşıyorum. Bunların zor kısmı ekranda görünmüyor: aynı oda iki kişiye satılmayacak, hesap kuruşu kuruşuna tutacak, bir işletme ötekinin verisini göremeyecek.",
        "Veritabanını kuruyorum, uygulamayı yazıyorum, yayına alıyorum. Arka tarafta PostgreSQL ve Supabase, telefon uygulamalarında Flutter ve React Native, web tarafında React ve Next.js kullanıyorum.",
      ],
    },
    simdi: {
      baslik: "Şu an ne yapıyorum",
      metin: "Okullar için kartlı giriş sistemi geliştiriyorum. Öğrenci kapıda kartını okutuyor, okula gelmezse ya da ders saatinde çıkarsa velisine SMS gidiyor.",
    },
    kimlik: { meslek: "Yazılım geliştirici", konular: ["Otel yönetim yazılımı", "Restoran ve kafe sipariş sistemi", "Okul giriş ve veli bilgilendirme sistemi", "Taksi çağırma uygulaması", "Veritabanı tasarımı", "Mobil uygulama geliştirme"] },
    iletisim: { baslik: "Bana yaz", metin: "İşletmende hâlâ elle yürüyen bir iş ya da aklında bir uygulama varsa anlat, bakalım." },
  },
  en: {
    baslik: "Hikmet Karsen | Software systems for hotels, schools and cafés",
    aciklama:
      "Software developer in Diyarbakır, Turkey. SeaPMS for hotel front desks, Ord for café orders and payments, the taxi app 44 Taksi, and a card entry system for schools.",
    menu: { dil: "Türkçe", dilHref: "/", atla: "Skip to content" },
    giris: "I build software systems that run the daily work of hotels, schools and cafés. I live in Diyarbakır, Turkey, and study computer engineering.",
    balon: "Müsait bi' yerde!",
    kart: { seviye: "Gold card", sehir: "Malatya" },
    hat: { menu: "Menu", projeler: "Projects", siteler: "Client sites", iletisim: "Contact", son: "Last stop", bas: "Start", korna: "Honk the horn", duraklar: "Stops", kalk: "The minibus is leaving, scroll down." },
    sahneler: [
      {
        id: "musait",
        ad: "Müsait Bi' Yerde",
        metin:
          "A phone game where you drive a dolmuş, the Turkish shared minibus. Passengers hand cash forward, you count out the change and drop them where they ask. It has 6 routes, 60 trips and 12 kinds of passenger.",
        durum: "Playable now. It goes to the app stores after testing on real phones.",
        alt: "A wooden stop by the sea in morning sun, with a plane tree and a simit cart",
      },
      {
        id: "ord",
        ad: "Ord",
        metin:
          "A system that runs a café's orders, bills and till. Guests order from a device on the table that runs custom software, the order shows up on the staff screen, and the owner sees the day's takings on a phone. The server works out every price, not the device.",
        durum: "In development. The screen shown is the real app.",
        alt: "A giant tablet showing the Ord menu in front of a green café",
      },
      {
        id: "relief",
        ad: "Relief",
        metin:
          "Period tracking for two. She logs her day, her partner connects with a 6-digit code and sees how she is doing. She chooses what he can see.",
        durum: "In private testing. The screens shown are the new interface design.",
        alt: "Two giant phones at a bus stop in pink evening light, her screen and her partner's screen",
      },
      {
        id: "otel",
        ad: "SeaPMS",
        metin:
          "Front desk software that runs several hotels from one place. It covers reservations, prices, room status, check-in and check-out, guest accounts and the end of day. The database refuses to sell the same room twice for the same night, and ID numbers are stored encrypted.",
        durum: "Being built. More than 1,400 automated checks run on the database.",
        alt: "A seaside hotel at dusk with its room lights coming on one after another",
      },
      {
        id: "taksi",
        ad: "44 Taksi",
        metin:
          "A taxi app for the city of Malatya. The rider calls a car from the map and the driver sees the call on their own phone. Frequent riders move from a bronze card to silver, then gold.",
        durum: "A demo of the rider and driver sides is ready.",
        alt: "A taxi stand at blue hour after rain, an orange taxi and snowy mountains",
      },
      {
        id: "taletrails",
        ad: "TaleTrails",
        metin:
          "Audio stories for children, in Turkish. Each word changes colour as it is read, so the child can follow the text while listening.",
        durum: "In closed testing. The screen shown is the new interface design.",
        alt: "A giant phone leaning on an oak tree in a night forest, showing the story of Pırpır the firefly",
      },
    ],
    siteler: {
      baslik: "Sites I made for businesses",
      giris: "All of them are live, so you can click through.",
      ac: "Open site",
      liste: [
        { id: "ozalper", ad: "Özalper Taksi", adres: adres.ozalper, metin: "A taxi stand in Malatya. The phone and WhatsApp buttons are on the first screen, because someone who needs a cab at night wants nothing else.", alt: "The yellow home page of Özalper Taksi" },
        { id: "karsen", ad: "Karsen Baustoff", adres: adres.karsen, metin: "A shop in Pfungstadt, Germany, that supplies painters and plasterers. The site is in German.", alt: "The orange home page of Karsen Baustoff with a photo of the shop" },
        { id: "cezeri", ad: "Cezeri Metal", adres: adres.cezeri, metin: "A metalwork and welding shop in Bağcılar, Diyarbakır.", alt: "The black and orange home page of Cezeri Metal" },
        { id: "wammtt", ad: "WAMMTT", adres: adres.wammtt, metin: "The online store of a clothing brand.", alt: "Two models in sunglasses from the WAMMTT site" },
        { id: "mdc", ad: "Malatya Demir Çelik", adres: adres.mdc, metin: "A steel construction company in Malatya. The site shows their finished work in their own photos.", alt: "The projects page of Malatya Demir Çelik" },
      ],
    },
    eski: { baslik: "Past work, no longer online", isimler: ["Elpis Software", "Baran Fotoğraf", "Arion"] },
    hakkinda: {
      baslik: "How I work",
      metin: [
        "Most of my work is on systems that many people use at once and that keep money and records. The hard part is not on the screen: a room must not be sold twice, a bill has to add up to the last cent, and one business must never see another's data.",
        "I set up the database, write the app and put it online. I use PostgreSQL and Supabase on the back end, Flutter and React Native for phone apps, and React and Next.js on the web.",
      ],
    },
    simdi: {
      baslik: "What I'm working on now",
      metin: "A card entry system for schools. Students tap their card at the gate, and if one doesn't arrive or leaves during class, the parents get a text message.",
    },
    kimlik: { meslek: "Software developer", konular: ["Hotel management software", "Restaurant and café ordering systems", "School entry and parent notification systems", "Taxi apps", "Database design", "Mobile app development"] },
    iletisim: { baslik: "Write to me", metin: "If something in your business is still done by hand, or you have an app in mind, tell me about it." },
  },
};
