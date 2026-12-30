# Hikmet Karsen · Portföy

[![Diyarbakır’dan başlayan dolmuş yolculuğu](https://raw.githubusercontent.com/karsenhikmet/karsenhikmet/main/assets/kalkis.jpg)](https://www.hikmetkarsen.com)

[Siteyi aç](https://www.hikmetkarsen.com) · [English](https://www.hikmetkarsen.com/en) · [Web projeleri](docs/web.md) · [GitHub](https://github.com/karsenhikmet)

Diyarbakır’dan bir dolmuşla yola çıkıp yedi projeyi geziyorsun. Kaydırdıkça manzara, yolcular ve günün saati değişiyor. Doğrudan teknik anlatımlara geçmek için aşağıdaki üç duraktan birini seçebilirsin.

| Proje | Ele aldığım sorun |
| --- | --- |
| [SeaPMS](https://www.hikmetkarsen.com/projeler/seapms) | İki resepsiyonist aynı odayı aynı geceye atamaya çalışırsa ne olur? |
| [Ord](https://www.hikmetkarsen.com/projeler/ord) | Bağlantı koptuğunda aynı sipariş mutfağa iki kez nasıl düşmez? |
| [Okul Giriş](https://www.hikmetkarsen.com/projeler/okul) | Farklı okuyuculardan gelen kart numaraları nasıl eşleştirilir? |

Bu repo portföy sitesinin kaynak kodunu içerir. Tanıtılan ürünlerin kodları ayrı depolarda tutuluyor.

## Yerel geliştirme

Node.js 22 veya 24 ve npm ile repo kökünde çalıştırın.

```sh
npm ci
npm run dev
```

[Türkçe](http://localhost:3000) ve [İngilizce](http://localhost:3000/en) sayfalar aynı bileşenleri kullanır. Kod denetimi için `npm run lint`, üretim derlemesi için `npm run build`, derlenen siteyi açmak için `npm start` kullanılır.

## İçerik ve sahneler

| Değişiklik | İlgili dosya |
| --- | --- |
| Türkçe ve İngilizce metinler, iletişim adresleri | [lib/icerik.ts](lib/icerik.ts) |
| Teknik proje sayfaları ve adresleri | [lib/projeler.ts](lib/projeler.ts) |
| Sahne sırası ve bağlantı hedefleri | [components/Sayfa.tsx](components/Sayfa.tsx) |
| Kaydırma ilerlemesi ve sahne geçişleri | [lib/yolculuk.ts](lib/yolculuk.ts) |
| Yol uzunluğu, mobil görünüm ve tipografi | [app/globals.css](app/globals.css) |

Kaydırma mesafesini değiştirmek için `#iz` yüksekliğinin `vh` ve `lvh` değerlerini birlikte güncelleyin. Sahne bağlantıları aynı zaman çizelgesine göre konumlanır.

## English

A bilingual portfolio built with Next.js, React and TypeScript. Follow a minibus through seven projects, or jump to the engineering notes for [SeaPMS](https://www.hikmetkarsen.com/en/projects/seapms), [Ord](https://www.hikmetkarsen.com/en/projects/ord) and [the school entry system](https://www.hikmetkarsen.com/en/projects/okul).
