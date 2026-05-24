# Öncü İnşaat

Kurumsal müteahhitlik firması için, editorial-mimari estetikte
single-page tanıtım sitesi. Portföy gösterimi amaçlıdır.

## Stack

- **Next.js 15** (App Router, RSC)
- **React 19**
- **TypeScript** (strict)
- **Tailwind CSS v4** — CSS-first config, `app/globals.css` içinde `@theme`
- **Framer Motion** — yalnızca scroll-triggered fade-up
- **next/font** — Fraunces (display) + Geist (body)
- **next/image** — Unsplash görselleri
- **pnpm**

## Geliştirme

```bash
pnpm install
pnpm dev
```

Sayfa `http://localhost:3000` adresinde açılır.

Production build:

```bash
pnpm build
pnpm start
```

## Yapı

```
app/
  layout.tsx           Root layout, fontlar, metadata
  page.tsx             Tek sayfa kompozisyonu
  globals.css          Tailwind v4 + design tokenlar
  sitemap.ts           Otomatik sitemap
  robots.ts            robots.txt
  opengraph-image.tsx  Dinamik OG görseli (1200×630)
  icon.tsx             Favicon (32×32, runtime)
  apple-icon.tsx       Apple touch icon (180×180)
components/
  Header.tsx           Sticky minimal navigasyon
  Hero.tsx             Type-first büyük serif giriş
  Manifesto.tsx        Felsefe ve değerler
  Services.tsx         Numaralı 5 hizmet
  Projects.tsx         Asimetrik proje grid'i
  Stats.tsx            Devasa serif sayılar
  Contact.tsx          İletişim + form
  Footer.tsx           Minimal alt bilgi
  FadeIn.tsx           Scroll-fade wrapper (reduced-motion aware)
lib/
  projects.ts          Proje verisi (id, title, location, year, area, image)
```

## Tasarım

Editorial Architectural Modernism — David Chipperfield ve Herzog & de Meuron
stüdyo sitelerinden ilham. Swiss design + premium gayrimenkul.

- Off-white background `#FAFAF7`
- Near-black foreground `#0A0A0A`
- Derin kurumsal kırmızı `oklch(0.48 0.20 27)` — yalnızca vurgu için
- Hairline 1px border'lar
- Sharp corners (rounded yok)
- Fraunces serif display + Geist sans body
- Asimetrik 12-col grid

## Deploy

Vercel'e push edip default ayarlarla deploy edilebilir. `vercel.json`
gerekmez. Build sırasında `images.unsplash.com` whitelist'lidir.

`.env.example` üzerinden `NEXT_PUBLIC_SITE_URL` ortam değişkenini
ayarlamanız önerilir (sitemap / robots / canonical için kullanılır).

## Performans

- next/image `priority` + `sizes` ile LCP optimize
- next/font `preload` + `display: swap`
- Framer Motion sadece scroll-fade için, tree-shake edilebilir
- `prefers-reduced-motion` desteklenir
