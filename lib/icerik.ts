export type Dil = "tr" | "en";

// www'li adres: hikmetkarsen.com oraya yönleniyor, arama motorlarına tek adres gösterilmeli
export const ADRES = "https://www.hikmetkarsen.com";
export const EPOSTA = "hikmet@hikmetkarsen.com";
export const GITHUB = "https://github.com/timeless-perfections";

export type SahneId = "musait" | "ord" | "taksi" | "otel" | "taletrails" | "relief";

// metin: arama motorlarına giden tam anlatım, kisa: yolculukta ekranda duran yazı
type Sahne = { id: SahneId; ad: string; metin: string; kisa: string; durum: string };
type Site = { id: string; ad: string; adres: string; metin: string; alt: string };

type Icerik = {
  baslik: string;
  aciklama: string;
  menu: { dil: string; dilHref: string; atla: string };
  giris: string;
  sahneler: Sahne[];
  yolculuk: { slogan: string; kaydir: string; koltuk: string; giris: string; ord: string[]; son: string; elif: string[]; ona: string[]; cagri: string[] };
  hat: { menu: string; projeler: string; siteler: string; iletisim: string; son: string };
  siteler: { baslik: string; giris: string; ac: string; liste: Site[] };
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
      "Diyarbakır'da yazılım geliştiriyorum: otel programı SeaPMS, kafe sipariş sistemi Ord, taksi uygulaması 44 Taksi ve okullar için kartlı giriş sistemi.",
    menu: { dil: "English", dilHref: "/en", atla: "İçeriğe geç" },
    giris: "Otel, okul ve kafelerin günlük işini yürüten yazılım sistemleri geliştiriyorum: otel programı SeaPMS, kafe sistemi Ord, okullar için kartlı giriş ve taksi uygulaması 44 Taksi. Diyarbakır'da yaşıyorum, bilgisayar mühendisliği okuyorum.",
    yolculuk: {
      elif: ["15. gün", "Bugün iyiyim"],
      ona: ["Elif bugün iyi", "Çikolata almayı unutma"],
      cagri: ["Yeni çağrı", "Yolcu 2 dakika uzakta"],
      slogan: "Otel, okul ve kafe için yazılım sistemleri",
      kaydir: "Aşağı kaydır, dolmuş kalkıyor",
      koltuk: "Buyur, ön koltuk boş",
      giris: "Otel, okul ve kafelerin günlük işini yürüten yazılım sistemleri geliştiriyorum. Diyarbakır'da yaşıyorum, bilgisayar mühendisliği okuyorum.",
      ord: ["Müşteri masadaki özel yazılımlı cihazdan seçiyor.", "Fiyatı cihaz değil sunucu hesaplıyor.", "Sipariş personelin ekranına düşüyor."],
      son: "İşletmen için bir sistem lazımsa yaz.",
    },
    hat: { menu: "Menü", projeler: "Projeler", siteler: "Siteler", iletisim: "İletişim", son: "Son durak" },
    sahneler: [
      {
        id: "musait",
        ad: "Müsait Bi' Yerde",
        kisa: "Dolmuş kaptanı olduğun bir telefon oyunu. Arkadan para uzatılıyor, üstünü denkleştirip yolcuyu tam yerinde indiriyorsun.",
        metin:
          "Dolmuş kaptanı olduğun bir telefon oyunu. Arkadan para uzatılıyor, üstünü denkleştirip yolcuyu tam yerinde indiriyorsun. İçinde 10 semt, 100 sefer ve 18 yolcu tipi var.",
        durum: "Oynanıyor. Telefon testleri bitince mağazalara çıkacak.",
      },
      {
        id: "ord",
        ad: "Ord",
        kisa: "Kafenin siparişini, hesabını ve kasasını yürüten sistem.",
        metin:
          "Kafenin siparişini, hesabını ve kasasını yürüten sistem. Müşteri masadaki özel yazılımlı cihazdan seçiyor, sipariş personelin ekranına düşüyor, işletme sahibi günün cirosunu telefonundan görüyor. Fiyatı cihaz değil sunucu hesaplıyor.",
        durum: "Geliştiriyorum. Gördüğün ekran uygulamanın kendisi.",
      },
      {
        id: "relief",
        ad: "Relief",
        kisa: "Adet döngüsü takibi. Kadın gününü işliyor, partneri 6 haneli bir kodla bağlanıyor. Neyi göreceğini kadın seçiyor.",
        metin:
          "Adet döngüsü takibi. Kadın gününü işliyor, partneri 6 haneli bir kodla bağlanıp o gün nasıl olduğunu görüyor. Partnerin neyi göreceğini kadın seçiyor.",
        durum: "Özel testte.",
      },
      {
        id: "otel",
        ad: "SeaPMS",
        kisa: "Birden fazla oteli tek yerden yöneten ön büro programı. Rezervasyon, oda durumu, misafir hesabı ve gün sonu bir arada. Aynı odayı aynı geceye iki kişiye satmayı veritabanı reddediyor.",
        metin:
          "Birden fazla oteli tek yerden yöneten ön büro programı. Rezervasyon, fiyat, oda durumu, giriş çıkış, misafir hesabı ve gün sonu bir arada. Aynı odayı aynı geceye iki kişiye satmayı veritabanı reddediyor, kimlik numaraları şifreli duruyor.",
        durum: "Yapımı sürüyor. Veritabanında 1.400'den fazla otomatik kontrol çalışıyor.",
      },
      {
        id: "taksi",
        ad: "44 Taksi",
        kisa: "Malatya için taksi çağırma uygulaması. Yolcu haritadan araç çağırıyor, şoför çağrıyı kendi telefonunda görüyor.",
        metin:
          "Malatya için taksi çağırma uygulaması. Yolcu haritadan araç çağırıyor, şoför çağrıyı kendi telefonunda görüyor. Çok binen yolcunun kartı bronzdan gümüşe, gümüşten altına geçiyor.",
        durum: "Yolcu ve şoför tarafının tanıtım sürümü hazır.",
      },
      {
        id: "taletrails",
        ad: "TaleTrails",
        kisa: "Çocuklar için Türkçe sesli masal uygulaması. Anlatım sürerken yazısı ekranda harf harf açılıyor, etkileşimli masalda sıradaki sahneyi çocuk seçiyor.",
        metin:
          "Çocuklar için Türkçe sesli masal uygulaması. Anlatım sürerken yazısı ekranda harf harf açılıyor. Etkileşimli masalda sıradaki sahneyi çocuk seçiyor.",
        durum: "Kapalı testte. Gördüğün ekran yeni arayüzün tasarımı.",
      },
    ],
    siteler: {
      baslik: "İşletmelere yaptığım siteler",
      giris: "Hepsi yayında, tıklayıp bakabilirsin.",
      ac: "Siteyi aç",
      liste: [
        { id: "ozalper", ad: "Özalper Taksi", adres: adres.ozalper, metin: "Malatya'da taksi durağı. Telefon ve WhatsApp düğmesi ilk ekranda, gece taksi arayan başka bir şey aramıyor.", alt: "Özalper Taksi sitesinin sarı ana sayfası" },
        { id: "karsen", ad: "Karsen Baustoff", adres: adres.karsen, metin: "Almanya'da Frankfurt bölgesinin büyük boya ve yapı malzemesi firmalarından. Site Almanca.", alt: "Karsen Baustoff sitesinin turuncu ana sayfası ve firmanın fotoğrafı" },
        { id: "cezeri", ad: "Cezeri Metal", adres: adres.cezeri, metin: "Diyarbakır Bağcılar'da demir doğrama ve kaynak atölyesi.", alt: "Cezeri Metal sitesinin siyah turuncu ana sayfası" },
        { id: "wammtt", ad: "WAMMTT", adres: adres.wammtt, metin: "Giyim markasının internet mağazası.", alt: "WAMMTT sitesinden güneş gözlüklü iki manken" },
        { id: "mdc", ad: "Malatya Demir Çelik", adres: adres.mdc, metin: "Malatya'da çelik yapı firması. Bitirdikleri işler sitede kendi fotoğraflarıyla duruyor. Arkasında firmaya özel hazırladığım bir yönetim paneli var.", alt: "Malatya Demir Çelik sitesinin projeler sayfası" },
      ],
    },
    hakkinda: {
      baslik: "Nasıl çalışıyorum",
      metin: [
        "En çok, aynı anda birçok kişinin kullandığı, para ve kayıt tutan sistemlerle uğraşıyorum. Bunların zor kısmı ekranda görünmüyor: aynı oda iki kişiye satılmayacak, hesap kuruşu kuruşuna tutacak, bir işletme ötekinin verisini göremeyecek.",
        "Veritabanını kuruyorum, uygulamayı yazıyorum, yayına alıyorum. Arka tarafta PostgreSQL ve Supabase, telefon uygulamalarında Flutter ve React Native, web tarafında React ve Next.js kullanıyorum.",
      ],
    },
    simdi: {
      baslik: "Okullar için giriş sistemi",
      metin: "Şu an bunu geliştiriyorum. Öğrenci kapıda kartını okutacak, okul gelmeyenleri tek listede görecek. Veliye haberi görevli kontrol edip gönderecek.",
    },
    kimlik: { meslek: "Yazılım geliştirici", konular: ["Otel yönetim yazılımı", "Restoran ve kafe sipariş sistemi", "Okul giriş ve veli bilgilendirme sistemi", "Taksi çağırma uygulaması", "Veritabanı tasarımı", "Mobil uygulama geliştirme"] },
    iletisim: { baslik: "Bana yaz", metin: "İşletmende hâlâ elle yürüyen bir iş ya da aklında bir uygulama varsa anlat, bakalım." },
  },
  en: {
    baslik: "Hikmet Karsen | Software systems for hotels, schools and cafés",
    aciklama:
      "Software developer in Diyarbakır, Turkey. SeaPMS for hotels, Ord for café orders, the taxi app 44 Taksi, and a card entry system for schools.",
    menu: { dil: "Türkçe", dilHref: "/", atla: "Skip to content" },
    giris: "I build software systems that run the daily work of hotels, schools and cafés: SeaPMS for hotels, Ord for cafés, card entry for schools and the taxi app 44 Taksi. I live in Diyarbakır, Turkey, and study computer engineering.",
    yolculuk: {
      elif: ["Day 15", "I feel good today"],
      ona: ["Elif feels good today", "Don’t forget the chocolate"],
      cagri: ["New ride", "Rider is 2 minutes away"],
      slogan: "Software systems for hotels, schools and cafés",
      kaydir: "Scroll down, the minibus is leaving",
      koltuk: "Hop in, the front seat is free",
      giris: "I build software systems that run the daily work of hotels, schools and cafés. I live in Diyarbakır, Turkey, and study computer engineering.",
      ord: ["Guests order from a table device that runs custom software.", "The server works out the price, not the device.", "The order shows up on the staff screen."],
      son: "If your business needs a system, write to me.",
    },
    hat: { menu: "Menu", projeler: "Projects", siteler: "Client sites", iletisim: "Contact", son: "Last stop" },
    sahneler: [
      {
        id: "musait",
        ad: "Müsait Bi' Yerde",
        kisa: "A phone game where you drive a Turkish shared minibus. Money comes from the back seats, you count out the change and stop exactly where the passenger wants.",
        metin:
          "A phone game where you drive a dolmuş, the Turkish shared minibus. Passengers hand cash forward, you count out the change and drop them where they ask. It has 6 routes, 60 trips and 12 kinds of passenger.",
        durum: "Playable now. It goes to the app stores after testing on real phones.",
      },
      {
        id: "ord",
        ad: "Ord",
        kisa: "A system that runs a café's orders, bills and till.",
        metin:
          "A system that runs a café's orders, bills and till. Guests order from a device on the table that runs custom software, the order shows up on the staff screen, and the owner sees the day's takings on a phone. The server works out every price, not the device.",
        durum: "In development. The screen shown is the real app.",
      },
      {
        id: "relief",
        ad: "Relief",
        kisa: "Period tracking for two. She logs her day, her partner connects with a 6-digit code. She chooses what he can see.",
        metin:
          "Period tracking for two. She logs her day, her partner connects with a 6-digit code and sees how she is doing. She chooses what he can see.",
        durum: "In private testing.",
      },
      {
        id: "otel",
        ad: "SeaPMS",
        kisa: "Front desk software that runs several hotels from one place: reservations, room status, guest accounts and the end of day. The database refuses to sell the same room twice for the same night.",
        metin:
          "Front desk software that runs several hotels from one place. It covers reservations, prices, room status, check-in and check-out, guest accounts and the end of day. The database refuses to sell the same room twice for the same night, and ID numbers are stored encrypted.",
        durum: "Being built. More than 1,400 automated checks run on the database.",
      },
      {
        id: "taksi",
        ad: "44 Taksi",
        kisa: "A taxi app for the city of Malatya. The rider calls a car from the map and the driver sees the call on their own phone.",
        metin:
          "A taxi app for the city of Malatya. The rider calls a car from the map and the driver sees the call on their own phone. Frequent riders move from a bronze card to silver, then gold.",
        durum: "A demo of the rider and driver sides is ready.",
      },
      {
        id: "taletrails",
        ad: "TaleTrails",
        kisa: "Audio stories for children, in Turkish. The text opens letter by letter during the narration, and in the interactive story the child picks the next scene.",
        metin:
          "Audio stories for children, in Turkish. The text opens letter by letter during the narration. In the interactive story the child picks the next scene.",
        durum: "In closed testing. The screen shown is the new interface design.",
      },
    ],
    siteler: {
      baslik: "Sites I made for businesses",
      giris: "All of them are live, so you can click through.",
      ac: "Open site",
      liste: [
        { id: "ozalper", ad: "Özalper Taksi", adres: adres.ozalper, metin: "A taxi stand in Malatya. The phone and WhatsApp buttons are on the first screen, because someone who needs a cab at night wants nothing else.", alt: "The yellow home page of Özalper Taksi" },
        { id: "karsen", ad: "Karsen Baustoff", adres: adres.karsen, metin: "A large paint and building materials company in the Frankfurt area of Germany. The site is in German.", alt: "The orange home page of Karsen Baustoff with a photo of the company" },
        { id: "cezeri", ad: "Cezeri Metal", adres: adres.cezeri, metin: "A metalwork and welding shop in Bağcılar, Diyarbakır.", alt: "The black and orange home page of Cezeri Metal" },
        { id: "wammtt", ad: "WAMMTT", adres: adres.wammtt, metin: "The online store of a clothing brand.", alt: "Two models in sunglasses from the WAMMTT site" },
        { id: "mdc", ad: "Malatya Demir Çelik", adres: adres.mdc, metin: "A steel construction company in Malatya. The site shows their finished work in their own photos, with a custom admin panel I built for them behind it.", alt: "The projects page of Malatya Demir Çelik" },
      ],
    },
    hakkinda: {
      baslik: "How I work",
      metin: [
        "Most of my work is on systems that many people use at once and that keep money and records. The hard part is not on the screen: a room must not be sold twice, a bill has to add up to the last cent, and one business must never see another's data.",
        "I set up the database, write the app and put it online. I use PostgreSQL and Supabase on the back end, Flutter and React Native for phone apps, and React and Next.js on the web.",
      ],
    },
    simdi: {
      baslik: "Entry system for schools",
      metin: "This is what I'm building now. Students will tap their card at the gate and the school will see who is missing in one list. A staff member checks it before the parents are told.",
    },
    kimlik: { meslek: "Software developer", konular: ["Hotel management software", "Restaurant and café ordering systems", "School entry and parent notification systems", "Taxi apps", "Database design", "Mobile app development"] },
    iletisim: { baslik: "Write to me", metin: "If something in your business is still done by hand, or you have an app in mind, tell me about it." },
  },
};
