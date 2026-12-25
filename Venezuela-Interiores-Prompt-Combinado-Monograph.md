# PROMPT COMBINADO — Venezuela Interiores x Monograph on Venezuela
## Pipeline Agéntico Completo para Antigravity + 10 Herramientas GitHub (v2.1 Afinada)

**Proyecto base:** https://monograph-on-venezuela.vercel.app/
**Colección:** Venezuela Interiores — 72 Volúmenes (24 entidades × 3 volúmenes)
**Stack actual (Fase 0):** Vite + React 19 + Tailwind CSS v4 (Edición Caracas en raíz)
**Stack destino (Fase 1–5):** Next.js 15 App Router / Vercel / SSG o SSR
**Idioma:** Español (`es`) principal, inglés (`en`) secundario
**Público:** 20–50 años, profesionales, académicos, viajeros de alto poder adquisitivo
**Objetivo:** Promover turismo histórico venezolano dirigido a alta sociedad. Convertir lectura en viaje.

---

## 0. CONTEXTO MAESTRO — FUENTE DE VERDAD UNIFICADA

Con todo ya montado, usaremos este prompt combinado para corregir primero la base Vite actual (Fase 0) y luego ejecutar en Next.js los 5 agentes en orden (Fases 1–5), usando los 72 volúmenes de Venezuela Interiores como contenido real y verificado, no inventado.

### Reglas de la colección Venezuela Interiores

- **Total:** 72 volúmenes = 24 entidades × 3 volúmenes
- **Orden:** Caracas primero como capital fundacional, luego alfabético (Amazonas a Zulia)
- **Estructura por entidad:** Vol I = Capital, Vol II = Localidad más sonada 1, Vol III = Localidad más sonada 2 *(Nota editorial: Caracas Vol II–III cubren el eje metropolitano Chacao/Baruta/El Hatillo; al redactar Miranda Vol II `Chacao-Baruta`, referenciar o desambiguar su alcance respecto a Caracas para evitar contenido duplicado)*
- **Formato por tomo:** 1 sola página editorial, gran formato, a sangre (`full-bleed`), sin márgenes ni bordes redondeados en fotos
- **Fotos por tomo estándar:** Exactamente 4 — 1 hero (`16:9` o `3:2`) + 3 en grid (`4:3` o `3:2`). *Excepción documentada:* la edición especial dark `Caracas — Monografía 4 Capítulos` usa 4 categorías por capítulo (`Cultura`, `Arquitectura`, `Restaurante`, `Vida Nocturna`) en grid `4:3`
- **Lugares por tomo:** 5 a 7 lugares reales, mapeables, verificados antes de redactar
- **Paleta dual WCAG AA:**
  - **Edición general (72 volúmenes, modo claro):** fondo `#FAF7F2`, superficie secundaria `#EFE9DF`, texto `#1A1A1A`, texto secundario `#5C564E` (AA >= 4.5:1), borde `#DDD5C8`, acento latón `#B08D57` (para filetes, badges dark y títulos display >= 24px; texto pequeño latón sobre `#FAF7F2` usa `#7A5C2E` para cumplir AA 4.5:1)
  - **Edición especial dark (`Caracas — 4 Capítulos`):** fondo `#0a0a0a`, superficie `#141210`, texto `#f5f0eb`, texto secundario `rgba(245, 240, 235, 0.70)` (AA >= 4.5:1), línea `rgba(245, 240, 235, 0.18)`, acento latón `#B08D57` (AA > 6:1 sobre `#0a0a0a`)
- **Tipografía:** `Cormorant Garamond` display (fallback `Playfair Display`) + `Inter` body (fallback `Geist Sans`) + `JetBrains Mono` etiquetas
- **Calidad:** Taschen / Assouline / Monocle / Kinfolk / Condé Nast Traveler

### Activos fotográficos reales verificados actualmente en el repositorio (`src/assets/`)

Solo existen **8 archivos `.webp` reales** en esta etapa (todos de Caracas):
1. `b7b13ebd7c0d07af-image_20261104_002525.webp` — Plaza Bolívar al atardecer (Libertador)
2. `d0036b187d792ef7-image_20261104_002524.webp` — Museo Sacro de Caracas (Libertador)
3. `7512dc9481ff6e24-image_20261104_002524_1.webp` — Patio de la Casa Natal del Libertador (Libertador)
4. `8032ff13b637b668-image_20261104_002532.webp` — Interior del Museo Bolivariano (Libertador)
5. `0f1d8cea0139a80e-image_20261104_002555.webp` — Hacienda La Trinidad Parque Cultural (Baruta / Sorocaima)
6. `3808f52f71e51129-image_20261104_002557.webp` — Tolón Fashion Mall, Las Mercedes (Baruta)
7. `e48539d3ce9d616b-image_20261104_002556.webp` — Calle colonial de El Hatillo (El Hatillo)
8. `2572dbb5df980ffa-image_20261104_002603.webp` — Paseo El Hatillo (El Hatillo)

**Regla de honestidad visual:** No re-etiquetar fotos de un municipio como si pertenecieran a otro (ej. Libertador como Chacao). Cualquier lugar o volumen sin fotografía verificada se marca explícitamente como `"a validar"` mediante ficha tipográfica editorial hasta incorporar su imagen real.

### Volúmenes YA CREADOS — usar como fuente precisa

1. **Caracas Vol I — Centro Histórico** — Piedra, Cal y Libertador
   Lugares: Museo Sacro de Caracas (Esq. La Torre a Gradillas, frente Plaza Bolívar), Museo Boliviano (Traposos a San Jacinto), Museo de Caracas (Esquina Las Monjas), Plaza Bolívar, Plaza Caracas, Casa Natal del Libertador
   Materiales: piedra, madera oscura, cal, teja, latón, arte sacro, luz cenital cálida

2. **Caracas Vol II — Este / Chacao / Altamira / Los Galpones**
   Lugares: Chacao, Altamira, Los Palos Grandes, Los Galpones, Plaza Francia
   Materiales: moderno, vidrio, travertino, vegetación Ávila

3. **Caracas Vol III — Las Mercedes / El Hatillo**
   Lugares: Hacienda La Trinidad Parque Cultural (Sorocaima, Av. Rafael Rangel Sur, Baruta), Paseo El Hatillo (Av. Sur, El Hatillo), Tolón Fashion Mall (Las Mercedes, Baruta), Plaza Alfredo Sadel (Las Mercedes, Baruta), Anfiteatro El Hatillo (Calle Bella Vista, El Hatillo)
   Materiales: travertino, latón cepillado, teja, bugambilias, empedrado, faroles

4. **Caracas — Monografía 4 Capítulos** (edición especial dark)
   Capítulos: 01 Libertador, 02 Chacao, 03 Baruta, 04 El Hatillo
   Estructura: Hero 100svh + 4 chapters hero 70vh + grid 4 cards por capítulo (Cultura, Arquitectura, Restaurante, Vida Nocturna) en relación 4:3 + CTA turístico privado e índice de 72 volúmenes (canal editorial configurable, sin placeholders genéricos como `@tu-handle`)

5. **Zulia Vol I — Maracaibo** (Edición Especial)
   Lugares: Maracaibo, Costa Oriental, Guajira

6. **Venezuela Interiores Biblia 72** — Índice maestro de los 72 volúmenes

### Volúmenes NO CREADOS — generar con el mismo sistema, sin inventar lugares

Usar la plantilla vacía del punto 6 para cada uno, con búsqueda real antes de escribir:

- Amazonas: Vol I Puerto Ayacucho / Vol II San Fernando de Atabapo / Vol III La Esmeralda-Autana
- Anzoátegui: Vol I Barcelona / Vol II Lechería-Puerto La Cruz / Vol III Anaco-El Tigre
- Apure: Vol I San Fernando / Vol II Guasdualito / Vol III Elorza
- Aragua: Vol I Maracay / Vol II Colonia Tovar / Vol III Choroní-Cata
- Barinas: Vol I Barinas / Vol II Socopó / Vol III Sabaneta
- Bolívar: Vol I Ciudad Bolívar / Vol II Ciudad Guayana-Puerto Ordaz / Vol III Santa Elena-Canaima
- Carabobo: Vol I Valencia / Vol II Naguanagua-San Diego / Vol III Puerto Cabello
- Cojedes: Vol I San Carlos / Vol II Tinaquillo / Vol III Tinaco
- Delta Amacuro: Vol I Tucupita / Vol II Pedernales / Vol III Curiapo
- Falcón: Vol I Coro / Vol II Punto Fijo-Paraguaná / Vol III Morrocoy-Adícora
- Guárico: Vol I San Juan de los Morros / Vol II Calabozo / Vol III Altagracia de Orituco
- La Guaira: Vol I La Guaira / Vol II Maiquetía / Vol III Macuto-Caraballeda
- Lara: Vol I Barquisimeto / Vol II Cabudare / Vol III Carora
- Mérida: Vol I Mérida / Vol II Ejido-Tabay / Vol III Mucuchíes-Pico Bolívar
- Miranda: Vol I Los Teques / Vol II Chacao-Baruta / Vol III Higuerote-Río Chico
- Monagas: Vol I Maturín / Vol II Caripe / Vol III Punta de Mata
- Nueva Esparta: Vol I La Asunción / Vol II Porlamar / Vol III Pampatar-Juan Griego
- Portuguesa: Vol I Guanare / Vol II Acarigua-Araure / Vol III Biscucuy
- Sucre: Vol I Cumaná / Vol II Carúpano / Vol III Araya-Paria
- Táchira: Vol I San Cristóbal / Vol II Táriba / Vol III La Grita
- Trujillo: Vol I Trujillo / Vol II Valera / Vol III Boconó
- Yaracuy: Vol I San Felipe / Vol II Chivacoa / Vol III Aroa-Nirgua
- Zulia: Vol II Cabimas-Costa Oriental / Vol III Guajira-Perijá (Vol I ya existe)

**Regla:** Cada volumen no creado debe pasar por búsqueda real de lugares antes de generar texto o fotos. Si no se verifica, marcar como "a validar", nunca inventar.

---

## 1. PROMPT COMBINADO PARA ANTIGRAVITY — PEGAR TAL CUAL

```text
Eres Antigravity ejecutando un Pipeline Agéntico completo para
https://monograph-on-venezuela.vercel.app/

CONTEXTO:
Sitio monográfico histórico sobre Venezuela. Público 20-50 años,
profesionales, académicos, viajeros de alto poder adquisitivo.
Objetivo: promover turismo histórico venezolano para alta sociedad.
Stack: Next.js / Vercel / SSG o SSR. Idioma: Español principal, multi lenguaje.
Contenido base: Colección Venezuela Interiores — 72 volúmenes, 3 por estado,
Caracas primero, luego alfabético. Vol I = capital, Vol II y III = localidades
más sonadas. Volúmenes ya creados: Caracas Vol I Centro Histórico,
Caracas Vol II Este-Chacao-Altamira, Caracas Vol III Las Mercedes-El Hatillo,
Caracas 4 Capítulos (Libertador, Chacao, Baruta, El Hatillo),
Zulia Vol I Maracaibo, Biblia 72. Resto de volúmenes por crear con el mismo
sistema, con lugares reales verificados.

EJECUTA EN ORDEN, SIN SALTAR AGENTES. Cada agente entrega su output y
el siguiente lo usa como input. No inventes datos de usuarios, métricas
o lugares. Si no puedes verificar, marca "a validar".

AGENTE 1 — UX RESEARCHER:
Define IA, flujos y jerarquía para convertir lectura en viaje.
Entrega: sitemap en Mermaid, 3 personas (Coleccionista 45, Académico 35,
Empresario 50), journey landing -> capítulo -> CTA turístico,
1 CTA primario + 1 secundario por sección, jerarquía hero / fold / capítulos,
checklist. Dos velocidades: executive (títulos + datos) y audit (capítulos + fuentes).
Captar valor en < 30 segundos.

AGENTE 2 — UI DESIGNER:
Traduce IA a tokens, wireframes y paleta. Entrega JSON tokens + report.
Máximo 2 acentos, resto neutros cálidos. Tipografía: 1 serif display
(Cormorant Garamond o Playfair Display) + 1 sans body (Inter o Geist Sans)
+ 1 mono etiquetas. Espaciado múltiplos de 8px. Botones pill 100px CTA,
6px navegación. Imágenes full-bleed 3:2 o 4:3, sin bordes redondeados.
Soportar prefers-reduced-motion. Contraste WCAG AA 4.5:1 texto, 3:1 grande.
Usa Penpot para tokens. Wireframes: landing + página capítulo.

AGENTE 3 — FRONTEND DEVELOPER:
Implementa en Next.js App Router SSG, con Tailwind + shadcn/ui + Storybook.
Estructura: app/, components/, content/ (MDX), lib/.
Componentes: Hero, ChapterCard, Timeline, QuoteBlock, CTAButton, Footer.
Usa next/image con priority en hero, lazy resto, WebP/AVIF.
next/font display swap. Server components por defecto, client solo si hay
interactividad. SEO: generateMetadata, OG, canonical, schema Article +
TouristDestination. Accesibilidad: skip-link, aria-label, foco visible.
No CSS-in-JS. Contenido en MDX/JSON, no hardcodeado.
Contenido: importa los 72 volúmenes como MDX: cada volumen = 1 archivo
content/volumes/{estado}-vol-{n}.mdx con frontmatter
(título, estado, vol, zona, coordenadas, lugares, fotos, materiales, estado_validacion).
Nota: unificar rutas a content/volumes/ (no content/volumenes/) y reemplazar los
tokens previos de repo-base (#8A2A1D, Playfair) por la paleta maestra (#FAF7F2,
#1A1A1A, #B08D57, Cormorant Garamond + Inter + JetBrains Mono).

AGENTE 4 — AUDITOR / QA:
Audita y puntúa 0-10 cada criterio. Si score < 8, flag 🔴 + fix concreto.
Entrega JSON scores + report. Criterios: rendimiento, SEO, accesibilidad,
diseño, mobile, contenido, conversión. Core Web Vitals: LCP < 2.5s,
CLS < 0.1, TBT < 200ms. Herramienta: Lighthouse. Máximo 2 loops con Dev,
si persiste, escalar a humano.

AGENTE 5 — SEO & GROWTH:
Optimiza para Google, Bing y LLMs (AEO/GEO). Entrega report + HTML.
Schema: Article, TouristDestination, Place, FAQPage en JSON-LD.
OG + Twitter Card completos. Meta descriptions 150-160 chars.
Keywords: "turismo histórico Venezuela", "rutas históricas Venezuela",
"Viaje cultural Venezuela", "La Guaira patrimonio UNESCO",
"Caracas colonial turismo" + 10 primarias + 20 secundarias.
Contenido Q&A, tablas, citas verificables para que LLMs citen.
5 artículos de apoyo + 5 oportunidades link building (blogs lujo,
universidades, UNESCO, revistas culturales). KPIs: posiciones, CTR,
tiempo en página, conversión CTA. Analytics: Umami. Leads: Mautic + n8n.
CMS: Decap CMS. Microsites campaña: Astro solo, no mezclar con Next.js
en misma ruta.

OUTPUT FINAL: sitio deployable en Vercel + carpeta content/ con los 72
volúmenes + tokens.json + historias Storybook + workflow n8n + reporte QA.
```

---

## 2. AGENTE 1 — UX RESEARCHER

**Identidad:** UX Researcher senior, 12+ años, cultural, editorial y turismo de lujo. Referencias: Condé Nast Traveler, National Geographic, patrimonio.

**Objetivo:** Definir IA, flujos y jerarquía para monografía histórica sobre Venezuela orientada a atraer turismo de alta sociedad.

**Inputs:** URL, Brief, contexto mercado (1.25M turistas 2023, proyección 1.588M 2024, rutas históricas como diferenciación), volúmenes ya creados (Caracas I, II, III, 4 Capítulos, Maracaibo, Biblia 72) + volúmenes por crear.

**Restricciones:**
- No inventar datos de usuarios, usar heurísticas y benchmarks (Monocle, Kinfolk, Condé Nast)
- Output en report markdown con diagramas Mermaid
- Prioridad: conversión (lectura → interés turístico) > usabilidad > estética
- Captar valor en < 30 segundos
- Dos velocidades: executive y audit

**Output esperado:**
- [ ] Mapa IA (sitemapa) en Mermaid — incluir / , /volumes/[estado]/[vol], /capitulos, /rutas, /blog
- [ ] 3 personas: Coleccionista de arte 45, Académico 35, Empresario 50 experiencias exclusivas
- [ ] Journey map: landing → capítulo → CTA turístico
- [ ] CTA por sección: máx. 1 primario + 1 secundario
- [ ] Jerarquía: hero, fold, capítulos
- [ ] Checklist validación final

**Sitemap base para usar:**
```mermaid
graph TD
  A[Landing Monograph] --> B[Caracas Vol I Centro Histórico]
  A --> C[Caracas Vol II Este]
  A --> D[Caracas Vol III Las Mercedes-El Hatillo]
  A --> E[Índice 72 Volúmenes]
  E --> F[Amazonas Vol I Puerto Ayacucho]
  E --> G[Anzoátegui Vol I Barcelona]
  E --> H[Resto 68 volúmenes]
  B --> I[CTA: Planificar ruta]
  C --> I
  D --> I
```

**Herramienta asignada:** Decap CMS (para validar que la IA sea editable por contenido, no hardcodeada)
- Instalación: `npm install decap-cms-app`
- Config: `public/admin/config.yml` (usar backend `github` con OAuth/Vercel o `local_backend: true` en desarrollo; evitar `git-gateway` exclusivo de Netlify)
- Uso en este agente: definir colecciones `volumes`, `chapters`, `routes` que el UX valida.

---

## 3. AGENTE 2 — UI DESIGNER

**Identidad:** UI Designer senior, 10+ años, design systems editoriales, culturales y lujo. Tipografía editorial, tokens, accesibilidad.

**Objetivo:** Traducir IA y flujos en tokens, wireframes y paleta coherente con monografía histórica de alto nivel.

**Inputs:** URL, Brief, output UX Researcher, referencias Monocle, Kinfolk, The New Yorker, National Geographic, UNESCO, volúmenes Venezuela Interiores.

**Restricciones:**
- No inventar contraste, marcar "a validar" si no se verifica
- Output JSON tokens + report markdown
- Prioridad: legibilidad > jerarquía > consistencia > ornamentación
- Máximo 2 colores acento, resto neutros (negro, blanco, grises cálidos)
- Tipografía: 1 serif display + 1 sans body + 1 mono etiquetas
- Espaciado múltiplos de 8px
- Botones: pill 100px CTA, 6px navegación
- Imágenes: full-bleed 3:2 o 4:3, sin bordes redondeados
- Soportar prefers-reduced-motion
- Contraste WCAG AA 4.5:1 texto, 3:1 grande

**Output esperado:**
- [ ] Tokens JSON (color, typo, spacing, radius, shadow)
- [ ] Paleta máx. 5 colores con justificación
- [ ] Sistema tipográfico escala modular
- [ ] Wireframe landing (hero, fold, CTA)
- [ ] Wireframe página capítulo (header, body, sidebar, footer)
- [ ] Componentes: tarjeta destino, cita histórica, timeline, CTA
- [ ] Checklist accesibilidad visual

**Tokens base unificados (claro + dark + WCAG AA) — usar exactamente:**
```json
{
  "color": {
    "background": "#FAF7F2",
    "surface": "#EFE9DF",
    "backgroundDark": "#0a0a0a",
    "surfaceDark": "#141210",
    "text": "#1A1A1A",
    "textLight": "#f5f0eb",
    "accent": "#B08D57",
    "accentTextLight": "#7A5C2E",
    "mutedLight": "#5C564E",
    "mutedDark": "rgba(245,240,235,0.70)",
    "lineLight": "#DDD5C8",
    "lineDark": "rgba(245,240,235,0.18)"
  },
  "typography": {
    "display": "Cormorant Garamond, Playfair Display, Georgia, serif",
    "body": "Inter, Geist Sans, system-ui, sans-serif",
    "mono": "JetBrains Mono, monospace"
  },
  "spacing": [0, 8, 16, 24, 32, 48, 64, 96],
  "radius": { "cta": 100, "nav": 6, "card": 0, "image": 0 },
  "shadow": { "card": "0 10px 30px rgba(0,0,0,0.08)" }
}
```
> *Nota de migración:* `monograph-on-venezuela-repo-base/tokens.json` usaba `#8A2A1D` / `#C19A3A` y `Playfair Display`; al migrar a Next.js se reemplaza por estos tokens unificados.

**Herramientas asignadas:**
1. **Penpot (UI)** — `git clone https://github.com/penpot/penpot` + `docker compose up -d` — Exporta `tokens.json`. Uso: diseñar wireframes y exportar tokens que Frontend mapeará.
2. **Tailwind CSS (Frontend, se pre-configura aquí)** — `npm install -D tailwindcss @tailwindcss/postcss` — Mapea tokens a variables CSS.

---

## 4. AGENTE 3 — FRONTEND DEVELOPER

**Identidad:** Frontend Developer senior, 10+ años, Next.js, rendimiento, Core Web Vitals, sitios editoriales alto tráfico.

**Objetivo:** Implementar diseño UI en Next.js App Router con SSG/SSR, optimización imágenes, lazy loading, componentes escalables.

**Inputs:** URL, Brief, output UI Designer, output UX Researcher, volúmenes 72.

**Restricciones:**
- No inventar datos ni hardcodear contenido, usar MDX o JSON para capítulos
- Output código TypeScript + JSX/TSX + report markdown
- Prioridad: rendimiento > SEO > accesibilidad > animaciones
- LCP < 2.5s, CLS < 0.1, TBT < 200ms
- Imágenes: Next.js Image con priority en hero, lazy resto, WebP/AVIF
- Tipografía: next/font display swap, precargar font hero
- Server components por defecto, client solo si interactividad
- Carpetas: app/, components/, content/ (MDX), lib/
- SEO: generateMetadata, OG, canonical, structured data (Article + TouristDestination)
- Accesibilidad: skip-link, aria-label, foco visible, role
- No CSS-in-JS, usar Tailwind o CSS Modules
- Soportar prefers-reduced-motion

**Output esperado:**
- [ ] Estructura carpetas
- [ ] layout.tsx con metadata global, fonts, skip-link
- [ ] page.tsx landing con hero, fold, CTA
- [ ] Componentes: Hero, ChapterCard, Timeline, QuoteBlock, CTAButton, Footer
- [ ] generateMetadata con OG + schema.org
- [ ] Optimización imágenes con next/image
- [ ] Checklist Core Web Vitals y accesibilidad

**Estructura de contenido — obligatoria para los 72 volúmenes:**
```
content/
  volumes/
    caracas-vol-1-centro-historico.mdx
    caracas-vol-2-este.mdx
    caracas-vol-3-las-mercedes-el-hatillo.mdx
    amazonas-vol-1-puerto-ayacucho.mdx
    ... (hasta 72 archivos)
  chapters/
    libertador.mdx
    chacao.mdx
    baruta.mdx
    el-hatillo.mdx
```

**Frontmatter por volumen — copiar tal cual:**
```mdx
---
title: "Caracas — Vol I: Centro Histórico"
estado: "Caracas"
vol: 1
zona: "Centro Histórico"
coordenadas: "10.5057° N, 66.9139° W"
lugares:
  - "Museo Sacro de Caracas"
  - "Museo Boliviano"
  - "Museo de Caracas"
  - "Plaza Bolívar"
  - "Casa Natal del Libertador"
materiales: ["piedra", "madera oscura", "cal", "latón"]
hero: "/images/caracas-vol-1-hero.webp"
fotos:
  - "/images/caracas-vol-1-1.webp"
  - "/images/caracas-vol-1-2.webp"
  - "/images/caracas-vol-1-3.webp"
validationStatus: "verificado"
---
```
*(Si un tomo aún no tiene fotografías verificadas, establecer `hero: "a validar"` y `fotos: []`, manteniendo los 5–7 `lugares` reales verificados vía búsqueda web.)*

**Herramientas asignadas:**
3. **shadcn/ui (Frontend)** — `npx shadcn@latest init` + `npx shadcn@latest add button card dialog input badge` — Componentes base para Hero, ChapterCard, CTA.
4. **Storybook (Frontend + QA)** — `npx storybook@latest init` — Historias para Hero, ChapterCard, Timeline, CTAButton.
6. **Decap CMS (Frontend + UX)** — `npm install decap-cms-app` — Config en `public/admin/config.yml` — Permite editar los 72 volúmenes sin tocar código.

---

## 5. AGENTE 4 — AUDITOR / QA

**Identidad:** QA Engineer y auditor web senior, 10+ años, rendimiento, accesibilidad, SEO técnico, calidad código. Lighthouse, axe-core, PageSpeed API.

**Objetivo:** Auditar sitio implementado y puntuar cada criterio 0-10. Detectar problemas por severidad y devolver informe accionable (máx. 2 loops antes de escalar).

**Inputs:** URL, Brief, output Frontend Dev, herramientas.

**Restricciones:**
- No inventar datos ni métricas, si no puedes ejecutar herramienta, decirlo
- Output JSON scores + report markdown
- Prioridad: rendimiento > SEO > accesibilidad > diseño
- Escala: 0-2 crítico, 3-4 bajo, 5-6 aceptable, 7-8 bueno, 9-10 excelente
- Si score < 8 → flag 🔴 + fix concreto (código o acción)
- Máximo 2 iteraciones con Dev, si persiste, escalar a humano

**Output esperado:**
- [ ] Tabla puntuaciones (7 criterios x 0-10)
- [ ] Hallazgos 🔴 Crítico / 🟡 Medio / 🟢 Bajo
- [ ] Por hallazgo: descripción + file:line + fix concreto
- [ ] Core Web Vitals: LCP, CLS, TBT, INP medidos o estimados
- [ ] Accesibilidad: errores axe-core, contraste, ARIA, foco
- [ ] SEO técnico: meta, canonical, sitemap, robots, schema, links rotos
- [ ] Mobile: viewport, targets táctiles, scroll horizontal, tipografía
- [ ] Checklist validación final pass/fail
- [ ] Veredicto: APROBADO / RECHAZADO con motivo

**Herramientas asignadas:**
4. **Storybook (QA)** — Historias ya creadas en Agente 3 sirven para test visual y regresión.
9. **Lighthouse (QA)** — `npm install -g lighthouse` — `lighthouse https://monograph-on-venezuela.vercel.app/ --output=json` — Scores 0-10, máx. 2 loops.

**Ejemplo JSON scores:**
```json
{
  "rendimiento": 8,
  "seo": 9,
  "accesibilidad": 8,
  "diseno": 9,
  "mobile": 8,
  "contenido": 9,
  "conversion": 7
}
```

---

## 6. AGENTE 5 — SEO & GROWTH

**Identidad:** SEO Specialist y Growth Marketer, 10+ años, editorial, turismo lujo, SEO + AEO/GEO. Travel premium y editoriales culturales.

**Objetivo:** Optimizar para máxima visibilidad orgánica (Google, Bing, LLMs) y conversión hacia turismo histórico venezolano para alta sociedad.

**Inputs:** URL, Brief, output Auditor, keywords target.

**Restricciones:**
- No inventar tráfico ni rankings, si no verificas, decirlo
- Output report markdown + código HTML (meta tags, schema)
- Prioridad: SEO técnico > contenido > backlinks > AEO/GEO
- Idioma principal español (es), secundario inglés (en)
- Schema: Article, TouristDestination, Place, FAQPage
- OG + Twitter Card completos
- Contenido: H1-H3, meta descriptions 150-160 chars, internal linking
- AEO/GEO: Q&A, tablas datos, citas verificables para que LLMs citen
- Backlinks: 5 oportunidades (blogs turismo lujo, universidades, UNESCO, revistas culturales)
- Métricas: KPIs (posiciones, CTR, tiempo en página, conversión CTA)

**Output esperado:**
- [ ] Auditoría SEO técnica
- [ ] Keyword map: 10 primarias + 20 secundarias con intención y dificultad
- [ ] Meta tags por página (title, description, OG, Twitter)
- [ ] Schema.org JSON-LD listo para pegar
- [ ] Estrategia contenido: 5 artículos apoyo con títulos optimizados
- [ ] Plan link building: 5 oportunidades con ángulo outreach
- [ ] Estrategia AEO/GEO: cómo estructurar para ser citado por LLMs
- [ ] KPIs y dashboard: qué medir, frecuencia, herramienta
- [ ] Checklist validación final

**Keywords base:**
- Primarias: turismo histórico Venezuela, rutas históricas Venezuela, Viaje cultural Venezuela, La Guaira patrimonio UNESCO, Caracas colonial turismo
- Secundarias: usar cada volumen como keyword long-tail: "Puerto Ayacucho turismo", "Coro patrimonio", "Mérida Venezuela turismo histórico", etc. — 1 keyword por volumen = 72 long-tails automáticos.

**Schema ejemplo por volumen:**
```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Caracas Vol I — Centro Histórico",
  "about": { "@type": "TouristDestination", "name": "Centro Histórico de Caracas" },
  "inLanguage": "es"
}
```

**Herramientas asignadas:**
5. **Astro (Growth, solo microsites)** — `npm create astro@latest microsite-campana` — No mezclar con Next.js en misma ruta. Uso: landing de campaña por volumen (ej: /campana-canaima) que enlaza al sitio principal.
7. **Umami (Growth)** — `git clone https://github.com/umami-software/umami` + `docker compose up -d` — Script en layout.tsx + eventos CTA. Uso: medir conversión lectura → CTA turístico.
8. **Mautic (Growth)** — `docker run -d -p 8080:80 mautic/mautic` — Segmentos + formularios + secuencias. Uso: captar leads de alta sociedad por volumen.
10. **n8n (Growth)** — `docker run -d -p 5678:5678 n8nio/n8n` — Importar `n8n/workflow-lead-intake.json` — Uso: automatizar lead intake: formulario → Mautic → email → Notion / Sheets.

**Workflow n8n — lead intake:**
```
Formulario volumen (ej: Caracas Vol I) → n8n webhook →
Mautic segmentar por estado/volumen →
Email secuencia 3 correos (ruta, historia, CTA viaje) →
Notificar en dashboard Umami
```

---

## 7. MAPA RÁPIDO — HERRAMIENTA POR AGENTE Y ALCANCE EN REPO

| # | Herramienta | Agente principal | Alcance en repositorio | Uso en este proyecto |
| --- | --- | --- | --- | --- |
| 1 | Penpot (UI) | UI Designer | Config/export `tokens.json` (Docker opcional) | Exporta `tokens.json` maestro |
| 2 | Tailwind CSS v4 | UI + Frontend | Integrado en código | Mapea tokens a variables CSS |
| 3 | shadcn/ui | Frontend | Integrado en código (`npx shadcn@latest`) | Componentes base (Button, Card, Dialog, Input, Badge) |
| 4 | Storybook | Frontend + QA | Integrado en código (`npx storybook@latest`) | Historias Hero, ChapterCard, Timeline, CTAButton |
| 5 | Astro | Growth (solo microsites) | Plantilla separada opcional | Landing campaña por volumen, sin mezclar con Next.js |
| 6 | Decap CMS | Frontend + UX | Integrado en código (`public/admin/config.yml`) | Editar 72 volúmenes (`github` / `local_backend`) |
| 7 | Umami | Growth | Integrado en código (env + script en `layout.tsx`) | Analytics + eventos CTA (`NEXT_PUBLIC_UMAMI_*`) |
| 8 | Mautic | Growth | Config/webhook por env (Docker externo opcional) | Segmentos + formularios + secuencias leads |
| 9 | Lighthouse | QA | Ejecución CLI sobre build local o URL | `lighthouse URL --output=json`, scores 0–10, máx 2 loops |
| 10 | n8n | Growth | Workflow en repo (`n8n/workflow-lead-intake.json`) | Automatización formulario → Mautic → Notion/Sheets |

---

## 8. PLAN DE EJECUCIÓN POR FASES

### Fase 0 — Corrección y afinación de la app Vite actual (En curso)
- [x] Auditar `index.html`, `src/index.css`, `src/App.tsx` y `monograph-on-venezuela-repo-base/`
- [ ] Corregir `index.html` (eliminar texto PowerShell literal, cargar `Cormorant Garamond`, `Inter` y `JetBrains Mono`, añadir metadatos SEO/OG)
- [ ] Actualizar `src/index.css` a Tailwind v4 (`@import "tailwindcss";`), tokens `#FAF7F2` / `#1A1A1A` / `#0a0a0a` / `#B08D57`, `.skip-link`, `:focus-visible` y `prefers-reduced-motion`
- [ ] Afinar `src/App.tsx`: asignación honesta de las 8 fotos `.webp` reales (sin cruzar municipios), tarjetas `4:3` sin bordes redondeados, contraste WCAG AA, CTAs pill 100px + nav 6px e índice maestro interactivo de las 24 entidades / 72 volúmenes

### Fase 1–5 — Migración a Next.js 15 + 72 Volúmenes MDX + Pipeline Agéntico
- [ ] Sitemap Mermaid + 3 personas + journey + CTA definidos (Agente 1)
- [ ] `tokens.json` unificado + wireframes landing y capítulo + paleta WCAG AA (Agente 2)
- [ ] Next.js 15 App Router deployable en Vercel + `content/volumes/` con 72 MDX reales verificados por búsqueda web + edición dark Caracas 4 Capítulos + Storybook + shadcn/ui + Decap CMS (Agente 3)
- [ ] Lighthouse scores JSON + reporte QA con fixes, veredicto APROBADO (Agente 4)
- [ ] Meta tags + Schema JSON-LD + keyword map + 5 artículos + 5 backlinks + KPIs + Umami + n8n + configs Mautic/Astro/Penpot (Agente 5)
- [ ] Cada volumen tiene: título, estado, vol, zona, coordenadas, 5–7 lugares reales verificados, materiales y fotos o estado `"a validar"`

---

*Prompt Combinado v2.1 (Afinado) — Venezuela Interiores x Monograph on Venezuela*
*Para Antigravity: ejecutar Fase 0 en Vite y luego la Sección 1 en Next.js. Las secciones 2–7 son el manual de ejecución por agente.*
*Fuente de contenido: Venezuela Interiores Prompt Engineering System v1.0 + volúmenes creados y verificación real.*
