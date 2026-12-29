import type { Dil } from "./icerik";

// Buradaki her sayı ve iddia proje depolarından kontrol edildi (30 Aralık 2026). Kod değişince burası da güncellenmeli.
export const PROJE_ADLARI = ["seapms", "ord", "okul"] as const;
export type ProjeAdi = (typeof PROJE_ADLARI)[number];

export const projeYolu = (dil: Dil, ad: ProjeAdi) => (dil === "tr" ? `/projeler/${ad}` : `/en/projects/${ad}`);

type Zor = { soru: string; metin: string[]; sekil: "yaris" | "defter" | "duvar" | "tekrar" | "fiyat" | "cihaz" | "kart" | "kirma" | "kesinti"; alt: string };
type Proje = {
  ad: string;
  ozet: string;
  sorun: string;
  zorlar: Zor[];
  yapi: { baslik: string; kutular: { ad: string; is: string }[]; not: string };
  durum: { ad: string; liste: string[] }[];
};

type Metin = {
  geri: string;
  zor: string;
  durum: string;
  diger: string;
  ac: string;
  yaz: { baslik: string; metin: string };
  sekil: Record<string, string>;
  projeler: Record<ProjeAdi, Proje>;
};

export const projeler: Record<Dil, Metin> = {
  tr: {
    geri: "Ana sayfa",
    zor: "Zor kısımlar",
    durum: "Şu an ne durumda",
    diger: "Diğer projeler",
    ac: "Nasıl yapıldı?",
    yaz: { baslik: "Benzer bir işin mi var?", metin: "Nasıl yürüdüğünü anlat, birlikte bakalım." },
    sekil: {
      istek: "Aynı odaya aynı anda 50 istek", kabul: "1 kabul", ret: "49 ret",
      oda: "Oda ücreti", ters: "Ters kayıt", dogru: "Doğru ücret", bakiye: "Bakiye",
      otelA: "A oteli", otelB: "B oteli", soran: "A otelinin resepsiyonu soruyor", gorur: "Kendi kayıtlarını görür", bos: "Hiçbir kayıt dönmez",
      cihaz: "Masadaki cihaz", sunucu: "Sunucu", gonder: "2 kahve, sipariş no 7F3", kaydet: "Kaydedildi", kopuk: "Cevap gelirken bağlantı koptu", yine: "Aynı sipariş, no yine 7F3", ayni: "Bu sipariş bende var", mutfak: "Personel ekranında tek sipariş",
      okuyucu: "Okuyucunun yazdığı", saklanan: "Bizim sakladığımız", onluk: "Onluk", tersOnluk: "Ters sıralı onluk", onalti: "Onaltılık", uydurma: "Uydurma kart numarası",
      var: "Koruma yerinde", yok: "Koruma kaldırıldı", yesil: "Saldırı reddedildi", kirmizi: "Test hatayı yakaladı",
      kapi: "Kapıdaki bilgisayar", bekler: "Kayıtlar sırada bekler", gelince: "İnternet gelince", yollar: "Hepsi yollanır", liste: "Gelmeyenler listesi", kesinDegil: "Kesin değil",
      iptal: "Panelden iptal edilen cihaz", menuYok: "Menü açılmaz", siparisYok: "Sipariş gitmez", ornek: "Örnek kayıt",
    },
    projeler: {
      seapms: {
        ad: "SeaPMS",
        ozet: "Birden fazla oteli tek yerden yöneten ön büro programı.",
        sorun:
          "Bir otelin ön bürosunda aynı anda birkaç kişi çalışır. Biri telefondaki misafire oda ayırırken öteki aynı odayı kapıdaki aileye verebilir. Tutar yanlış girilir, gün sonunda hesap tutmaz. SeaPMS'te bu hataları ekrandaki uyarıya bırakmadım. Kuralları veritabanına yazdım, ekranı hangi programcı yazarsa yazsın kural değişmiyor.",
        zorlar: [
          {
            soru: "İki resepsiyonist aynı odayı aynı anda verirse?",
            metin: [
              "Program önce boş mu diye bakıp sonra kaydederse arada geçen saniyede oda iki kere satılır. Bu yüzden kontrolü veritabanının kendisi yapıyor: aynı odanın iki kaydı aynı geceye denk gelirse ikincisi yazılamıyor.",
              "Bunu her kod değişikliğinde sınıyorum. Test aynı odaya aynı anda 50 istek yolluyor, biri kabul ediliyor, 49'u geri dönüyor. Üç boş yeri kalan oda tipine 50 rezervasyon yollayınca da tam üçü geçiyor.",
            ],
            sekil: "yaris",
            alt: "50 istekten biri kabul edildi, 49'u reddedildi",
          },
          {
            soru: "Yanlış girilen tutar nasıl düzelir?",
            metin: [
              "Silinerek değil. Misafirin hesabı bir defter gibi tutuluyor ve yazılan satır bir daha değiştirilemiyor, silinemiyor. Yanlış satırın altına onu sıfırlayan ters bir kayıt, onun altına da doğrusu yazılıyor.",
              "Bakiye ayrı bir yerde durmuyor, her seferinde satırlardan toplanıyor. Böylece ekrandaki tutarla defterin birbirinden ayrılması mümkün olmuyor.",
            ],
            sekil: "defter",
            alt: "2.400 liralık yanlış kayıt, ters kaydı ve 2.100 liralık doğru kayıt; bakiye 2.100 lira",
          },
          {
            soru: "Aynı sistemdeki oteller birbirini görebilir mi?",
            metin: [
              "Göremiyor. Her kayıt hangi otele ait olduğunu taşıyor ve bu ayrımı veritabanı yapıyor. Programda bir filtre unutulsa bile başka otelin satırı dönmüyor.",
              "Kimlik numaraları şifreli duruyor. Numarayı açıp bakan kişi de kayda geçiyor.",
            ],
            sekil: "duvar",
            alt: "A otelinin kullanıcısı kendi kayıtlarını görüyor, B otelinden hiçbir kayıt dönmüyor",
          },
        ],
        yapi: {
          baslik: "Nasıl kurulu",
          kutular: [
            { ad: "Ekran", is: "React ve TypeScript. Tablolara kendisi dokunamaz." },
            { ad: "Tek kapı", is: "Her iş bir komutla geçer. Komut önce yetkiye bakar." },
            { ad: "PostgreSQL", is: "Oda, fiyat ve para kuralları burada durur." },
          ],
          not: "Veritabanında 1.400'den fazla otomatik kontrol var. Her değişiklikte hepsi yeniden çalışıyor.",
        },
        durum: [
          { ad: "Bitti", liste: ["Otel, oda ve kullanıcı tanımları", "Gecelik fiyat ve çocuk fiyatı hesabı", "Misafir kaydı", "Rezervasyon ve oda verme"] },
          { ad: "İncelemede", liste: ["Giriş ve çıkış işlemleri", "Misafir hesabı ve gün sonu", "İlk ekranlar"] },
          { ad: "Sırada", liste: ["Kasa", "Kat hizmetleri", "Raporlar", "Gerçek otelde deneme"] },
        ],
      },
      ord: {
        ad: "Ord",
        ozet: "Kafenin siparişini, hesabını ve kasasını yürüten sistem.",
        sorun:
          "Kalabalık saatte garson sipariş almaya yetişemiyor, masa bekliyor, aklında tuttuğu sipariş mutfağa eksik gidiyor. Ord'da müşteri masadaki cihazdan seçiyor, sipariş personelin ekranına düşüyor, hesap masada birikiyor. İşletme sahibi de günün cirosunu telefonundan görüyor.",
        zorlar: [
          {
            soru: "Sipariş gönderilirken internet koparsa?",
            metin: [
              "En kötü an, siparişin kaydolduğu ama cevabın masaya ulaşmadığı an. Müşteri olmadı sanıp bir daha basıyor, mutfağa dört kahve düşüyor.",
              "Cihaz her siparişe bir numara veriyor. Bağlantı gelince aynı siparişi aynı numarayla yolluyor. Sunucu o numarayı tanıyıp yeni kayıt açmıyor, ilk siparişin sonucunu dönüyor.",
            ],
            sekil: "tekrar",
            alt: "Cihaz aynı siparişi iki kez yolluyor, personel ekranına tek sipariş düşüyor",
          },
          {
            soru: "Fiyatı neden masadaki cihaz söylemiyor?",
            metin: [
              "Masadaki cihaza herkesin eli değiyor. Fiyatı oradan alan sistem, bir gün 1 liralık kahve satar. Cihaz yalnızca ne istendiğini yolluyor: hangi ürün, kaç tane, hangi seçenek. Tutarı sunucu kendi menüsünden hesaplıyor.",
              "Müşteri menüye bakarken fiyat değiştiyse sunucunun tutarı geçerli oluyor ve ekran bunu müşteriye söylüyor.",
            ],
            sekil: "fiyat",
            alt: "Ord ekranı: Fiyatlar güncellendi, sunucudaki güncel fiyatlar geçerlidir",
          },
          {
            soru: "Masadaki cihaz çalınırsa?",
            metin: [
              "Her cihazın kendine ait bir anahtarı var ve bir masaya bağlı. İşletme sahibi panelden iptal edince o anahtar ölüyor. Cihaz bir daha menüyü açamıyor, sipariş yollayamıyor.",
              "Cihazın içinde müşteri bilgisi ya da ciro da yok. Hepsi sunucuda duruyor.",
            ],
            sekil: "cihaz",
            alt: "Panelden iptal edilen cihaz menüyü açamıyor ve sipariş gönderemiyor",
          },
        ],
        yapi: {
          baslik: "Nasıl kurulu",
          kutular: [
            { ad: "Üç ekran", is: "Masadaki cihaz, personel ve sahip paneli, bizim yönetim panelimiz." },
            { ad: "Sunucu", is: "Kimin sorduğuna bakar, fiyatı hesaplar, siparişi kaydeder." },
            { ad: "PostgreSQL", is: "Her kafenin menüsü, masası ve hesabı ayrı durur." },
          ],
          not: "Masadaki uygulama hiçbir hazır kütüphane kullanmıyor. Düz JavaScript olduğu için küçük ve hızlı açılıyor.",
        },
        durum: [
          { ad: "Çalışıyor", liste: ["Masadan sipariş ve garson çağırma", "Personel ekranı ve masa haritası", "Menü, personel ve reklam yönetimi", "Hesap, ödeme kaydı, ciro raporu"] },
          { ad: "Bilerek yok", liste: ["Karttan para çekmiyor, ödemeyi kaydediyor", "Yazarkasaya bağlı değil"] },
          { ad: "Sırada", liste: ["Bir kafede gerçek müşteriyle deneme"] },
        ],
      },
      okul: {
        ad: "Okullar için giriş sistemi",
        ozet: "Öğrenci kapıda kartını okutacak, okul o gün kimin gelmediğini bilecek.",
        sorun:
          "Bir çocuk sabah evden çıkıp okula varmazsa bunun fark edilmesi ilk dersin yoklamasını buluyor. Şu an geliştirdiğim bu sistemde kart kapıda okunacak, saat ve fotoğraf kaydolacak, gelmeyenler tek listede çıkacak. Veliye haberi program kendi başına yollamayacak. Önce görevli bakacak, arayacak, sonra gönderecek.",
        zorlar: [
          {
            soru: "Aynı kart her cihazda başka numara çıkarsa?",
            metin: [
              "Kart okuyucular aynı kartı farklı yazıyor. Biri onluk sayı veriyor, öteki aynı sayıyı tersten okuyor. Yanlış çevrilen numara başka bir öğrencinin girişi demek.",
              "Program numaranın biçimini tahmin etmiyor. Her cihazın ayarında ne yazdığı belli ve hepsi tek biçime çevrilip saklanıyor. Baştaki sıfırlar bile kaybolmuyor.",
            ],
            sekil: "kart",
            alt: "Aynı kartın üç farklı yazılışı tek numaraya çevriliyor",
          },
          {
            soru: "Korumaların çalıştığını nereden biliyorum?",
            metin: [
              "Söz konusu çocukların bilgisi olunca \"test geçti\" yetmiyor, testin gerçekten bir şey yakaladığını da görmek gerekiyor. Bunun için korumaları tek tek kaldırıp aynı saldırıyı yeniden deneyen bir düzen kurdum.",
              "236 veritabanı denemesinin hepsinde, koruma kalkınca test hatayı yakaladı. Yakalamasaydı o koruma kâğıt üstünde kalmış olacaktı.",
            ],
            sekil: "kirma",
            alt: "Koruma yerindeyken saldırı reddediliyor, koruma kaldırılınca test hatayı yakalıyor",
          },
          {
            soru: "O sabah internet kesilirse?",
            metin: [
              "Yüz öğrenci gelmemiş görünür ve yüz aile boşuna korkar. Bu yüzden kapıdaki bilgisayar kayıtları sıraya alacak, internet gelince yollayacak. O arada gelmeyenler listesi \"kesin değil\" diye işaretlenecek ve kimseye haber gitmeyecek.",
              "Bu parçanın kuralları belli, kodu sırada.",
            ],
            sekil: "kesinti",
            alt: "İnternet kesikken kayıtlar kapıdaki bilgisayarda bekliyor ve gelmeyenler listesi kesin değil diye işaretleniyor",
          },
        ],
        yapi: {
          baslik: "Nasıl kurulu",
          kutular: [
            { ad: "Kapı", is: "Kart okuyucu, kamera ve onları dinleyen küçük bir program." },
            { ad: "Sunucu", is: "Node.js ve PostgreSQL. Her okulun verisi ayrı durur." },
            { ad: "Panel", is: "Müdür, güvenlik ve yönetici kendi yetkisi kadarını görür." },
          ],
          not: "TC kimlik numarası, yüz tanıma ve parmak izi yok. Veri Türkiye'deki sunucuda duracak.",
        },
        durum: [
          { ad: "Bitti", liste: ["Veritabanı ve okul ayrımı", "Rollerin yetkileri", "Şifre ve iki adımlı giriş altyapısı", "Kart numarası çevirme"] },
          { ad: "İncelemede", liste: ["Giriş sunucusu ve panel ekranları", "Öğrenci arama"] },
          { ad: "Sırada", liste: ["Kart geçişi ve fotoğraf", "Gelmeyenler listesi", "Gerçek okuyucu ve kamerayla deneme"] },
        ],
      },
    },
  },
  en: {
    geri: "Home",
    zor: "The hard parts",
    durum: "Where it stands",
    diger: "Other projects",
    ac: "How it was built",
    yaz: { baslik: "Have a similar problem?", metin: "Tell me how it works today and we can look at it together." },
    sekil: {
      istek: "50 requests for one room at once", kabul: "1 accepted", ret: "49 refused",
      oda: "Room charge", ters: "Reversal", dogru: "Correct charge", bakiye: "Balance",
      otelA: "Hotel A", otelB: "Hotel B", soran: "Hotel A's front desk asks", gorur: "Sees its own records", bos: "Gets nothing back",
      cihaz: "Table device", sunucu: "Server", gonder: "2 coffees, order no. 7F3", kaydet: "Saved", kopuk: "Connection drops on the way back", yine: "Same order, still no. 7F3", ayni: "I already have this one", mutfak: "One order on the staff screen",
      okuyucu: "What the reader says", saklanan: "What we store", onluk: "Decimal", tersOnluk: "Reversed decimal", onalti: "Hexadecimal", uydurma: "Made-up card number",
      var: "Protection in place", yok: "Protection removed", yesil: "Attack refused", kirmizi: "Test caught the hole",
      kapi: "Computer at the gate", bekler: "Records wait in line", gelince: "Once the internet is back", yollar: "All of them are sent", liste: "Absence list", kesinDegil: "Not final",
      iptal: "Device cancelled from the panel", menuYok: "Menu does not open", siparisYok: "Orders do not go out", ornek: "Sample record",
    },
    projeler: {
      seapms: {
        ad: "SeaPMS",
        ozet: "Front desk software that runs several hotels from one place.",
        sorun:
          "Several people work a hotel's front desk at the same time. One holds a room for a guest on the phone while another gives the same room to the family at the counter. A wrong amount goes in and the day does not add up. In SeaPMS I did not leave these mistakes to a warning on the screen. The rules live in the database, so they hold no matter who writes the screens.",
        zorlar: [
          {
            soru: "What if two receptionists give out the same room at once?",
            metin: [
              "If the program first checks that a room is free and then saves, the room can be sold twice in the second between. So the database does the check itself: if two records for one room fall on the same night, the second cannot be written.",
              "I test this on every code change. The test sends 50 requests for the same room at once. One is accepted and 49 come back. When 50 bookings hit a room type with three places left, exactly three get through.",
            ],
            sekil: "yaris",
            alt: "One of 50 requests accepted, 49 refused",
          },
          {
            soru: "How is a wrong amount corrected?",
            metin: [
              "Not by deleting it. A guest's account works like a paper ledger, and a line that has been written cannot be changed or removed. A reversal that cancels the wrong line goes under it, then the right amount.",
              "The balance is not stored anywhere. It is added up from the lines every time, so the amount on the screen cannot drift away from the ledger.",
            ],
            sekil: "defter",
            alt: "A wrong charge of 2,400 lira, its reversal and the correct charge of 2,100 lira; balance 2,100 lira",
          },
          {
            soru: "Can hotels in the same system see each other?",
            metin: [
              "No. Every record carries the hotel it belongs to and the database keeps them apart. Even if a filter is forgotten in the program, another hotel's rows do not come back.",
              "ID numbers are stored encrypted. Whoever opens one to look at it is recorded too.",
            ],
            sekil: "duvar",
            alt: "Hotel A's user sees its own records and gets nothing from hotel B",
          },
        ],
        yapi: {
          baslik: "How it is put together",
          kutular: [
            { ad: "Screens", is: "React and TypeScript. They cannot touch the tables." },
            { ad: "One door", is: "Every action is a command. It checks permission first." },
            { ad: "PostgreSQL", is: "The rules for rooms, prices and money live here." },
          ],
          not: "The database has more than 1,400 automated checks. All of them run again on every change.",
        },
        durum: [
          { ad: "Done", liste: ["Hotel, room and user setup", "Nightly and child pricing", "Guest records", "Booking and room assignment"] },
          { ad: "In review", liste: ["Check-in and check-out", "Guest accounts and end of day", "The first screens"] },
          { ad: "Next", liste: ["Cash desk", "Housekeeping", "Reports", "Trial in a real hotel"] },
        ],
      },
      ord: {
        ad: "Ord",
        ozet: "A system that runs a café's orders, bills and till.",
        sorun:
          "At busy hours the waiter cannot keep up, tables wait, and an order kept in someone's head reaches the kitchen incomplete. With Ord the guest picks on the device at the table, the order shows up on the staff screen and the bill builds up at the table. The owner sees the day's takings on a phone.",
        zorlar: [
          {
            soru: "What if the internet drops while an order is being sent?",
            metin: [
              "The worst moment is when the order has been saved but the answer never reaches the table. The guest thinks it failed, taps again, and the kitchen gets four coffees.",
              "The device gives every order a number. When the connection returns it sends the same order with the same number. The server recognises it, opens no new record and returns the result of the first one.",
            ],
            sekil: "tekrar",
            alt: "The device sends the same order twice and the staff screen shows one order",
          },
          {
            soru: "Why does the table device not decide the price?",
            metin: [
              "Everyone has their hands on that device. A system that takes the price from it will one day sell a coffee for 1 lira. The device only says what is wanted: which item, how many, which options. The server works out the amount from its own menu.",
              "If a price changed while the guest was reading the menu, the server's amount counts and the screen says so.",
            ],
            sekil: "fiyat",
            alt: "Ord screen in Turkish: prices were updated, the server's current prices apply",
          },
          {
            soru: "What if the device is stolen?",
            metin: [
              "Each device has its own key and is tied to one table. When the owner cancels it from the panel, that key is dead. The device cannot open the menu or send an order again.",
              "There is no guest data and no sales figure on it either. All of that stays on the server.",
            ],
            sekil: "cihaz",
            alt: "A device cancelled from the panel cannot open the menu or send orders",
          },
        ],
        yapi: {
          baslik: "How it is put together",
          kutular: [
            { ad: "Three screens", is: "The table device, the staff and owner panel, and our admin panel." },
            { ad: "Server", is: "Checks who is asking, works out the price, saves the order." },
            { ad: "PostgreSQL", is: "Each café's menu, tables and bills are kept apart." },
          ],
          not: "The app on the table uses no libraries at all. It is plain JavaScript, so it is small and opens fast.",
        },
        durum: [
          { ad: "Working", liste: ["Ordering from the table and calling a waiter", "Staff screen and table map", "Menu, staff and ad management", "Bills, payment records, sales report"] },
          { ad: "Left out on purpose", liste: ["It records payments, it does not charge cards", "It is not connected to a fiscal till"] },
          { ad: "Next", liste: ["A trial in a café with real guests"] },
        ],
      },
      okul: {
        ad: "Entry system for schools",
        ozet: "Students will tap a card at the gate and the school will know who did not arrive.",
        sorun:
          "If a child leaves home in the morning and never reaches school, nobody notices until the first roll call. In the system I am building, the card will be read at the gate, the time and a photo saved, and everyone missing shown in one list. The program will not message parents on its own. A member of staff will look first, call, and then send it.",
        zorlar: [
          {
            soru: "What if every reader gives the same card a different number?",
            metin: [
              "Card readers write the same card in different ways. One gives a decimal number, another reads the same number backwards. A number converted the wrong way means another student's entry.",
              "The program does not guess the format. Each device's settings say what it sends, and everything is converted to one form before it is stored. Even leading zeros survive.",
            ],
            sekil: "kart",
            alt: "Three ways of writing one card converted to a single number",
          },
          {
            soru: "How do I know the protections work?",
            metin: [
              "When the data belongs to children, \"the test passed\" is not enough. I also need to see that the test catches something. So I built a setup that removes the protections one by one and tries the same attack again.",
              "In all 236 database attempts the test caught the hole once the protection was gone. If it had not, that protection would have existed only on paper.",
            ],
            sekil: "kirma",
            alt: "With the protection in place the attack is refused; with it removed the test catches the hole",
          },
          {
            soru: "What if the internet is down that morning?",
            metin: [
              "A hundred students would look absent and a hundred families would worry for nothing. So the computer at the gate will queue the records and send them when the connection returns. Until then the absence list will be marked \"not final\" and nobody will be messaged.",
              "The rules for this part are settled. The code comes next.",
            ],
            sekil: "kesinti",
            alt: "While the internet is down records wait at the gate and the absence list is marked not final",
          },
        ],
        yapi: {
          baslik: "How it is put together",
          kutular: [
            { ad: "Gate", is: "Card reader, camera and a small program that listens to them." },
            { ad: "Server", is: "Node.js and PostgreSQL. Each school's data is kept apart." },
            { ad: "Panel", is: "The head, security and admin each see only what they may." },
          ],
          not: "No national ID numbers, no face recognition, no fingerprints. The data will stay on a server in Turkey.",
        },
        durum: [
          { ad: "Done", liste: ["Database and separation of schools", "Permissions for each role", "Groundwork for passwords and two-step login", "Card number conversion"] },
          { ad: "In review", liste: ["Login server and panel screens", "Student search"] },
          { ad: "Next", liste: ["Card entries and photos", "Absence list", "Trial with a real reader and camera"] },
        ],
      },
    },
  },
};
