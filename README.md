# Enes Birer — Yazılım Geliştirici Portföyü

Amasya Üniversitesi Bilgisayar Mühendisliği 4. sınıf öğrencisi **Enes Birer** için React, Vite ve JavaScript kullanılarak geliştirilmiş kişisel yazılım geliştirici portföy web sitesi.

## Özellikler

- **İki Ana Sayfa Yapısı:**
  - `/` (**Ana Sayfa**): Tanıtım, hakkımda ve eğitim bilgileri, Software Persona staj deneyimi, gruplandırılmış teknik yetkinlikler, sertifikalar ve iletişim bağlantıları.
  - `/projects` (**Projeler**): GitHub hesabındaki özgün ve kapsamlı 14 projenin teknik açıklamaları, teknoloji etiketleri, alan bazlı filtreleme, GitHub depo bağlantıları ve site içi dinamik README görüntüleyici.
- **Site İçi GitHub README Görüntüleyici:**
  - Seçilen projenin `README.md` dosyasını GitHub üzerinden dinamik olarak çeker.
  - Başlıklar, tablolar, kod blokları, listeler, alıntılar ve göreceli depo görsellerini güvenli biçimde Markdown olarak işler.
  - Yüklenme ve hata durumlarını yönetir; yüklenemediği durumda doğrudan GitHub üzerindeki README dosyasına yönlendiren yedek bağlantı sunar.
- **Tekil Veri Yönetimi:** Tüm kişisel bilgiler, iletişim bağlantıları ve proje listesi [`src/data/portfolioData.js`](src/data/portfolioData.js) dosyasından yönetilir.

## Teknolojiler

- React 19
- Vite 8
- React Router DOM 7
- `react-markdown` & `remark-gfm`
- Saf CSS (responsive tasarım, harici UI kütüphanesi yok)

## Kurulum ve Yerel Geliştirme

1. Proje dizinine geçin:
   ```bash
   cd enesbirer-portfolio
   ```

2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```

3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```

4. Üretim derlemesini (build) oluşturun ve önizleyin:
   ```bash
   npm run build
   npm run preview
   ```

## İletişim Bilgilerini Güncelleme

E-posta veya LinkedIn bağlantısı eklemek için [`src/data/portfolioData.js`](src/data/portfolioData.js) dosyasındaki `SITE_CONFIG.contact` alanını düzenleyin:

```js
contact: {
  github: 'https://github.com/enesbirer',
  email: 'ornek@eposta.com',
  linkedin: 'https://www.linkedin.com/in/kullanici-adi',
}
```

Boş bırakılan alanlar ziyaretçilere gösterilmez.

## Netlify Üzerinde Yayınlama

Proje kök dizininde `netlify.toml` ve `public/_redirects` dosyaları SPA yönlendirmesi (`/projects` gibi alt rotaların doğrudan açılabilmesi) için hazır durumdadır.

1. Projeyi GitHub deposuna yükleyin (veya `npm run build` sonrası oluşan `dist/` klasörünü Netlify Drop ile yükleyin).
2. Netlify üzerinde **New site from Git** seçerek aşağıdaki ayarları kullanın (otomatik algılanır):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
