# Proje: Öncü İnşaat — Kurumsal Tanıtım Sitesi

Bir inşaat şirketi için premium, editorial-mimari estetikte
single-page kurumsal tanıtım sitesi kur. Vercel'de deploy edilecek,
portfolyo amaçlı.

## Estetik Yön
"Editorial Architectural Modernism" — David Chipperfield, Herzog & de
Meuron studyo sitelerinden ilham. Swiss design + premium gayrimenkul
hissi. Tasarım kararlarını YAZIYA dayalı kur, image-overlay'e değil.

YAPILACAKLAR:
- Asimetrik grid, cömert whitespace, oversized serif tipografi
- Hairline border'lar (1px solid, dark)
- Editorial image-text pairings (split layouts, caption + image)
- Sharp corners — border-radius neredeyse sıfır
- Off-white background, pure beyaz DEĞİL
- Subtle motion: sadece scroll-triggered fade-up + translate, başka YOK

YAPMA ("AI slop" hatları):
- Hiçbir gradient (purple, blue, hero gradient — hiçbiri)
- Glassmorphism, backdrop-blur
- rounded-2xl spam
- 3-column icon+title+paragraph card grid
- Hero ortasında centered text + iki CTA button kombosu
- Lucide icon her başlığın yanında
- Generic Inter her yerde
- Custom cursor, particle background, scroll-jacking

## Renk Paleti
- Background: #FAFAF7 (off-white)
- Foreground: #0A0A0A (near-black)
- Accent (kırmızı): oklch(0.48 0.20 27) — DERİN kurumsal kırmızı.
  Sadece vurgu için: wordmark noktası, numerik vurgu, link hover,
  hairline ayraçlar. ASLA buton background veya geniş alanda değil.
- Muted: #6B6B66 (caption, meta)
- Border: #1A1A1A

## Tipografi
- Display (başlıklar): Fraunces VEYA Instrument Serif (Google Fonts)
- Body: Geist veya Inter Tight
- Numerik vurgu: serif display tabular (yıllar, m² rakamları için)
- h1 clamp(3rem, 8vw, 8rem) seviyesinde devasa
- Türkçe karakter subset'i mutlaka yüklü

## Stack
- Next.js 15 (App Router)
- TypeScript strict
- Tailwind CSS v4 — CSS-first config, app/globals.css içinde
  @theme directive ile design token'lar
- Framer Motion (sadece scroll-fade için)
- next/font (Google Fonts, preload)
- next/image (tüm görseller)
- pnpm

## Sayfa Yapısı (single page, anchor scroll)

1. HEADER — Sticky, minimal. Sol: "ÖNCÜ" wordmark (sonunda kırmızı
   nokta). Sağ: 4 nav link + "Teklif Al" underline link (button DEĞİL).

2. HERO — Type-first. Sol yarıda devasa serif başlık:
   "Yapılan her şey, bir gün ayakta kalandır." Sağda küçük meta
   bloğu: "İnşaat & Müteahhitlik · 2008 · Eskişehir". Altta tek
   hairline çizgi ve "↓ Projelerimize bakın" minik link.

3. MANIFESTO — İki kolon. Sol caption: "01 — Felsefe". Sağ: 3-4
   paragraf editorial Türkçe metin (ciddi, sade dil, kuruluş
   değerleri). Sonda 3 değer numbered editorial style.

4. HİZMETLER — Numbered list (01-05). Her satır: büyük serif numara
   kırmızıyla, başlık siyah, 2 satır açıklama muted. İcon YOK.
   Hizmetler: Konut Projeleri / Ticari Yapılar / Endüstriyel
   İnşaat / Restorasyon / Anahtar Teslim.

5. PROJELER — Asimetrik grid (6-8 proje). Unsplash placeholder
   image + proje adı + lokasyon + yıl + m². Hover: hafif scale +
   caption underline. Detay sayfası YOK, sadece grid.

6. SAYILARLA — 4 devasa serif rakam (statik, count-up YOK):
   "17 yıl", "84 proje", "230.000 m²", "12 il".

7. İLETİŞİM — İki kolon. Sol büyük serif: "Sıradaki projeyi
   konuşalım." Sağ: adres (Eskişehir), telefon, email, basit
   form (Ad, Email, Mesaj — hairline border-bottom inputs,
   submit "Gönder →" text link kırmızı).

8. FOOTER — Minimal. Üstte hairline kırmızı. Sol: "ÖNCÜ İNŞAAT
   © 2026". Sağ: text-only sosyal linkler.

## Görseller
Unsplash placeholder URL'leri kullan. next.config.ts'de
images.remotePatterns ile images.unsplash.com'u whitelist'le.
Query'ler: "concrete architecture", "construction site",
"modern facade", "brutalist building", "industrial interior".

## Vercel Hazırlığı
- app/layout.tsx: title, description, OG metadata
- app/sitemap.ts ve app/robots.ts
- app/opengraph-image.tsx: dynamic OG image (brand renklerle)
- app/favicon.ico + app/apple-icon.tsx
- README.md: kısa proje açıklaması + pnpm install/dev/build
- .env.example (boş)
- vercel.json gerekmiyor, default yeterli
- Lighthouse 95+: image priority/sizes doğru, font preload

## Yapı
- app/ — page.tsx, layout.tsx, globals.css
- components/ — Header, Hero, Manifesto, Services, Projects,
  Stats, Contact, Footer (her biri ayrı dosya)
- lib/projects.ts — proje data array (id, title, location,
  year, area, imageUrl)
- types/ — gerekirse

## Kurallar
- shadcn/ui EKLEME — tüm component'ler elden, çünkü shadcn
  default'undan uzak durmamız gerek
- Framer Motion sadece scroll fade-up için, başka animasyon YOK
- prefers-reduced-motion respect
- Tüm metin Türkçe, doğal ve ciddi bir kurumsal dil — pazarlama
  jargonundan kaçın ("müşteri odaklı", "yenilikçi çözümler" YOK)
- Strict TypeScript, any kullanma

-Mobil tasarım da çok önemli tamamen mobil uyumlu olmalı!