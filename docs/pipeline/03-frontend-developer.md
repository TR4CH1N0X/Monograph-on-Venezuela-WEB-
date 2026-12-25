# AGENTE 3 — FRONTEND DEVELOPER REPORT
## Implementación Next.js 15 App Router SSG, Tailwind v4, shadcn/ui y 72 MDX

**Stack implementado:** Next.js 15 (App Router, SSG), React 19, Tailwind CSS v4 (`@tailwindcss/postcss`), shadcn/ui (`components/ui/`), `gray-matter` (MDX frontmatter), Decap CMS, Umami Analytics y Route Handler `POST /api/leads`.

---

## 1. Estructura de Carpetas

- `app/`: `layout.tsx`, `page.tsx`, `globals.css`, `sitemap.ts`, `robots.ts`, `api/leads/route.ts`, `[locale]/layout.tsx`, `[locale]/page.tsx`, `[locale]/capitulos/page.tsx`, `[locale]/volumes/page.tsx`, `[locale]/volumes/[estado]/[vol]/page.tsx`, `[locale]/rutas/page.tsx`, `[locale]/blog/page.tsx`, `[locale]/reservar/page.tsx`, `[locale]/guias/page.tsx`, `[locale]/[slug]/page.tsx`.
- `components/`: `SiteHeader.tsx`, `LandingView.tsx`, `Hero.tsx`, `ChapterCard.tsx`, `Timeline.tsx`, `QuoteBlock.tsx`, `CTAButton.tsx`, `VolumeExplorer.tsx`, `ReservationForm.tsx`, `Footer.tsx`, más base shadcn/ui en `components/ui/` (`button`, `card`, `badge`, `input`, `dialog`).
- `content/`:
  - `content/volumes/*.mdx`: **72 volúmenes** reales verificados (24 entidades × 3 volúmenes).
  - `content/chapters/*.mdx`: **4 capítulos** especiales de Caracas (`libertador`, `chacao`, `baruta`, `el-hatillo`).
  - `content/routes/*.mdx`: **3 rutas** curadas interregionales.
- `lib/`: `content.ts`, `metadata.ts`, `umami.ts`, `utils.ts`.
- `public/`: `images/*.webp` (8 fotografías verificadas de Caracas) y `admin/` (Decap CMS).

---

## 2. Rendimiento, Imágenes y Fuentes

- **Fuentes (`next/font/google`):** Carga declarativa de `Cormorant_Garamond`, `Inter` y `JetBrains_Mono` en `app/layout.tsx` con `display: "swap"` y variables CSS (`--font-display`, `--font-body`, `--font-mono`).
- **Imágenes (`next/image`):**
  - Hero principal con `priority`, `fill` y `sizes="100vw"`.
  - Formatos AVIF y WebP configurados en `next.config.mjs`.
  - Cards y galerías en relación `3:2` o `4:3`, sin bordes redondeados (`0px`).
  - Láminas sin fotografía propia renderizan un bloque tipográfico editorial marcado `"A validar"` en lugar de inventar o duplicar imágenes entre entidades.
- **Server Components por defecto:** Solo `CTAButton`, `VolumeExplorer`, `ReservationForm` y `dialog` utilizan `"use client"`.

---

## 3. SEO Técnico y Accesibilidad

- **Metadatos dinámicos:** `generateMetadata` con canonical, alternates `es`/`en`, Open Graph, Twitter Card y JSON-LD (`Article` + `TouristDestination` + `Place` + `FAQPage`) en cada página de volumen (`144` rutas estáticas generadas por `generateStaticParams`).
- **Accesibilidad:** `.skip-link`, anillos `:focus-visible`, soporte `@media (prefers-reduced-motion: reduce)`, landmarks semánticos (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) y contraste WCAG AA verificado sobre `#FAF7F2` y `#0a0a0a`.
- **Cero CSS-in-JS:** Estilado exclusivamente mediante Tailwind CSS v4 y variables de diseño exportadas desde `tokens.json`.
