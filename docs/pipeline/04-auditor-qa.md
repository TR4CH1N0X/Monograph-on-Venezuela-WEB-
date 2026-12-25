# AGENTE 4 — AUDITOR / QA REPORT
## Auditoría Técnica, Build SSG, Accesibilidad y Core Web Vitals

**Fecha:** 2026-12-25  
**Stack auditado:** Next.js `15.5.31` App Router SSG · Tailwind CSS v4 · `oxlint` · `tsc --noEmit`  
**Nota de honestidad:** Lighthouse / axe-core en navegador no se ejecutaron en este entorno; los valores de Core Web Vitals se dejan expresamente como **pendientes de medición real post-deploy** (no se inventan métricas).

---

## 1. Resultados Verificados de Build y Calidad de Código

| Verificación | Comando | Resultado real |
| --- | --- | --- |
| **Lint** | `npm run lint` (`oxlint`) | **0 warnings, 0 errors** en 43 archivos |
| **Typecheck** | `npm run typecheck` (`tsc --noEmit`) | **0 errores** |
| **Build SSG** | `npm run build` (`next build`) | **Compilado exitoso**, **315/315 páginas estáticas** generadas |
| **Peso JS base** | Next.js build output | `103 kB` compartido (`112–119 kB` por ruta) |
| **MDX** | `gray-matter` sobre `content/volumes/` | **72/72 volúmenes** válidos (`24` entidades) |
| **Loop 1 (fix aplicado)** | `package.json` | Eliminado BOM UTF-8 (`EF BB BF`) que impedía `JSON.parse` en webpack/Next.js |

---

## 2. Tabla de Puntuaciones (0–10)

| Criterio | Score | Estado | Base de evaluación |
| --- | --- | --- | --- |
| **Rendimiento** | `N/A` (pendiente Lighthouse) | 🟡 Pendiente | Build optimizado (`103 kB` shared, `next/image` AVIF/WebP, `priority` en hero). Falta medición real de LCP/CLS/TBT/INP. |
| **SEO técnico** | **9 / 10** | 🟢 Bueno | `sitemap.xml`, `robots.txt`, `generateMetadata`, `canonical`, `alternates` ES/EN y JSON-LD (`Article`, `TouristDestination`, `Place`, `FAQPage`). |
| **Accesibilidad** | **8 / 10** | 🟢 Bueno | `.skip-link`, `:focus-visible`, `prefers-reduced-motion`, landmarks semánticos y contraste WCAG AA verificado por cálculo (`5.78:1` a `17.48:1`). Falta corrida axe-core en navegador. |
| **Diseño** | **9 / 10** | 🟢 Excelente | Paleta dual fiel a `tokens.json` (`#FAF7F2` / `#1A1A1A` / `#B08D57` / `#0a0a0a`), tipografías `Cormorant Garamond`, `Inter`, `JetBrains Mono`, pill `100px`, nav `6px`, fotos `0px`. |
| **Mobile** | **8 / 10** | 🟢 Bueno | Layouts responsivos (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3/4`), `overflow-x-auto` en tablas. Falta inspección visual real en viewport 375px. |
| **Contenido** | **7 / 10** | 🔴 Flag | 72/72 volúmenes con coordenadas y lugares reales verificados por web; **69 volúmenes aún sin fotografías propias** (`a validar`). |
| **Conversión** | **7 / 10** | 🔴 Flag | Flujo `/reservar` → `POST /api/leads` + `n8n/workflow-lead-intake.json` listo, pero requiere configurar env vars reales (`N8N_LEAD_WEBHOOK_URL`, `MAUTIC_BASE_URL`, `NEXT_PUBLIC_UMAMI_*`). |

---

## 3. Core Web Vitals

| Métrica | Meta | Estado actual |
| --- | --- | --- |
| **LCP** | `< 2.5s` | Pendiente de medir con Lighthouse en Vercel |
| **CLS** | `< 0.1` | Pendiente de medir con Lighthouse en Vercel |
| **TBT** | `< 200ms` | Pendiente de medir con Lighthouse en Vercel |
| **INP** | `< 200ms` | Pendiente de medir en campo / PageSpeed |

Comando listo para ejecutar tras desplegar:
```bash
lighthouse https://monograph-on-venezuela.vercel.app/ --output=json --output-path=./audits/home.json
```

---

## 4. Hallazgos y Acciones Concretas

- 🔴 **Contenido fotográfico (`content/volumes/*.mdx`):** Cargar fotografías reales para los 69 volúmenes marcados `lugares-verificados-fotos-a-validar` y actualizar `hero`, `fotos` y `validationStatus: "verificado"`.
- 🔴 **Variables de conversión (Vercel Env):** Configurar `.env.local` / Vercel usando [`.env.example`](../../.env.example) para activar Umami, n8n y Mautic.
- 🟡 **Storybook (opcional local):** `.storybook/` y 5 historias ya están creadas; instalar `npm install -D storybook @storybook/nextjs` si se desea levantar el entorno visual en el puerto `6006`.
- 🟢 **BOM UTF-8 en `package.json`:** Resuelto en Loop 1.

---

## 5. Veredicto

**APROBADO PARA DEPLOY EN VERCEL (con pendientes de contenido fotográfico y conexión de env vars externas).**  
La base técnica Next.js 15 App Router SSG compila limpia (`315/315` páginas estáticas, `0` errores de TypeScript y `0` warnings de lint).
