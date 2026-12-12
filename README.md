# Atlas Pineal — Dijital Maruziyet ve İtibar Gözlemevi Portalı

> **"İnternette senin adın geçen ne var, kim ne bırakmış — öğren ve sil."**
> Türkiye'de açık kaynak istihbaratı ve KVKK'ya dayalı dijital itibar temizliği yapan bir platform.

Atlas Pineal; bireyler ve kurumlar için **hedef istihbaratı**, **risk radarı**, **dijital iz silme (KÜL)** ve **itibar inşası (SEDEF)** hizmetlerini anlatan, hizmet sözleşmesi ve KVKK aydınlatma metniyle birlikte çalışan resmî vitrin portalıdır.

Bu depo **tarama yapmaz, veri toplamaz**. İşlemler pineal-epifiz motorunda çalışır; buradaki site yalnızca tanıtım, kapsam, fiyat ve başvuru yüzeyidir.

---

## 1. Sayfalar

| Yol | İçerik |
|---|---|
| / | Ana sayfa: konumlandırma, dört hizmet, dört adım, üç protokol, etik şapka, kapsam dışı listesi, fiyat paketleri, KVKK özeti, iletişim, gösterim terminali, SSS |
| /basin-kiti.html | Basın kiti: üç cümlelik konumlandırma, ne yapıyoruz / neyi asla yapmayız, kurucu, iki anonim vaka, üç ölçülebilir veri, fiyat aralığı, yedi haber açısı, medya iletişimi |
| /kvkk-aydinlatma.html | KVKK aydınlatma metni taslağı (veri sorumlusu, amaç, hukuki sebep, saklama, aktarım, ilgili kişinin hakları) |
| /404.html | Markalı 404 sayfası |
| /robots.txt, /sitemap.xml | Arama motoru dosyaları |
| /favicon.svg | Site ikonu |

## 2. Çalıştırma

    npm start            # node server.mjs -> http://localhost:3000
    # veya
    docker compose up -d

Sıfır dış bağımlılık: harici NPM paketi yoktur, npm install gerekmez.

## 3. Doldurulması gereken yer tutucular

Sayfalardaki köşeli parantez içindeki alanlar şu an doldurulmamış durumdadır:

| Dosya | Yer tutucu |
|---|---|
| public/index.html | e-posta, telefon / WhatsApp, çalışma saatleri, veri sorumlusu / unvan, saklama süresi, fiyat-pilot, fiyat-ozel, fiyat-surekli |
| public/basin-kiti.html | kurucu-foto, kurucu-ad, kurucu-unvan, kurucu-ozet, kurucu-iletisim, vaka1-*, vaka2-*, veri-1..3, fiyat-araligi, medya-e-posta, medya-telefon, guncelleme-tarihi |
| public/kvkk-aydinlatma.html | veri-sorumlusu, veri-sorumlusu-iletisim, saklama-suresi, guncelleme-tarihi |

Formun çalışması için public/index.html içindeki data-contact-email değeri gerçek adresle değiştirilmelidir; değer boşsa form uyarı gösterir.

## 4. Yayın (Vercel) notu

Üretim ortamı Vercel üzerinden sunulmaktadır. Site başlıkları Vercel panelinde tanımlıdır; server.mjs içindeki SECURITY_HEADERS ile birebir aynı tutulmalıdır.

Paneldeki **Content-Security-Policy** başlığında yazı tipleri için izin verilmelidir:

    style-src 'self' https://fonts.googleapis.com;
    font-src  'self' https://fonts.gstatic.com;

Bu olmadan Cinzel / JetBrains Mono yüklenmez. server.mjs bu değerleri içerir; paneldeki başlık da aynı olacak şekilde güncellenmelidir.

## 5. Etik çerçeve

Sitedeki iddialar üç başlıkta denetlenir ve etik şapka sayfasında birebir gösterilir:

- **Yeşil** — açık kaynak tarama, KVKK dilekçesi, içerik silme talebi, dizinden çıkarma, itibar içeriği, ön araştırma, kanıt dosyası.
- **Sarı** — şartla söylenir: kapalı hesap (görünür kısım), sızıntı veri tabanı (orijinal kaynak değil), mahkemede delil (bilirkişi takdirine bağlı), tam silinme (kaynağa göre), yapay zekâ (karar verici değil).
- **Kırmızı** — asla: şifre kırma, kapalı profile sızma, %100 silinir, kesin sonuç garantisi, herkesi buluruz, sahte yorum, 18 yaş altı araştırması.

Sayısal iddialar kaynaktan gelir: ajan ve dalga motoru sayıları pineal-epifiz deposunun agent_core dizini ve README dosyasıyla eşleşir.

## 6. Lisans

Apache License 2.0 — bkz. LICENSE.
