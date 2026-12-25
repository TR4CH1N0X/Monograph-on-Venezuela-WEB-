# AGENTE 5 — SEO & GROWTH REPORT
## Optimización Orgánica (Google, Bing), AEO/GEO para LLMs y Embudo de Conversión

**Sitio:** `https://monograph-on-venezuela.vercel.app/`  
**Idioma principal:** Español (`es`) · **Secundario:** Inglés (`en`)  
**Nota de veracidad:** No se inventan volúmenes de búsqueda, posiciones ni tasas de tráfico actuales; la dificultad y métricas corresponden a planificación técnica y KPIs a medir con Search Console + Umami.

---

## 1. Auditoría SEO Técnica Implementada

- [x] `app/sitemap.ts`: Sitemap XML dinámico con `/`, `/es`, `/en`, rutas temáticas y las **144 URLs** de los 72 volúmenes en ambos idiomas.
- [x] `app/robots.ts`: Directiva `Allow: /` enlazada al `sitemap.xml`.
- [x] `generateMetadata`: Títulos templated, meta descriptions <= 160 caracteres, `canonical` y `alternates.languages` (`es` / `en`).
- [x] Open Graph y Twitter `summary_large_image` completos.
- [x] Schema.org JSON-LD (`Article` + `TouristDestination` + `Place` + `FAQPage`) embebido en cada volumen (`/es/volumes/[estado]/vol-[1-3]`).
- [x] Enlazado interno bidireccional entre `Landing` → `Capítulos` / `Biblia 72` → `Volúmenes` → `Rutas` → `Blog` → `Reservar`.

---

## 2. Keyword Map (10 Primarias + 20 Secundarias + 72 Long-Tails)

### 10 Keywords Primarias
| # | Keyword | Intención | Página destino | Prioridad |
| --- | --- | --- | --- | --- |
| 1 | turismo histórico Venezuela | Informacional / Comercial | `/es` y `/es/rutas` | Alta |
| 2 | rutas históricas Venezuela | Comercial / Planificación | `/es/rutas` | Alta |
| 3 | viaje cultural Venezuela | Comercial | `/es/reservar` | Alta |
| 4 | Caracas colonial turismo | Informacional / Local | `/es/volumes/caracas/vol-1` | Alta |
| 5 | La Guaira patrimonio histórico | Informacional | `/es/volumes/la-guaira/vol-1` | Alta |
| 6 | Coro patrimonio UNESCO Venezuela | Informacional / Autoridad | `/es/volumes/falcon/vol-1` | Alta |
| 7 | arquitectura histórica Caracas | Informacional | `/es/capitulos` | Media |
| 8 | viaje de lujo cultural Venezuela | Transaccional | `/es/reservar` | Alta |
| 9 | turismo patrimonial El Hatillo y Baruta | Local / Comercial | `/es/volumes/caracas/vol-3` | Media |
| 10 | historia y turismo Ciudad Bolívar Angostura | Informacional | `/es/volumes/bolivar/vol-1` | Media |

### 20 Keywords Secundarias (+ 72 Long-Tails Automáticos por Volumen)
1. `Museo Sacro de Caracas visita` · 2. `Casa Natal del Libertador Caracas` · 3. `Hacienda La Trinidad Parque Cultural` · 4. `Casa Guipuzcoana La Guaira` · 5. `Casco histórico Puerto Cabello Calle Los Lanceros` · 6. `Castillo de Araya historia 1622` · 7. `Cueva del Guácharo Caripe historia` · 8. `Casa del Congreso de Angostura` · 9. `Canaima turismo cultural tepuyes` · 10. `Puerto Ayacucho turismo etnológico` · 11. `Coro casas coloniales bahareque` · 12. `Mérida casco histórico teleférico Mukumbarí` · 13. `Capilla de Piedra Mucuchíes` · 14. `Carora zona colonial Club Torres` · 15. `Maracaibo Calle Carabobo patrimonio` · 16. `Casa de la Capitulación Maracaibo` · 17. `La Asunción Castillo Santa Rosa Margarita` · 18. `Pampatar Castillo San Carlos de Borromeo` · 19. `Colonia Tovar arquitectura Fachwerkbau` · 20. `Calabozo casco histórico colonial`.

Además, cada archivo de `content/volumes/{estado}-vol-{n}.mdx` genera su long-tail natural (`"{zona} {estado} turismo histórico"` × 72 volúmenes).

---

## 3. Plantilla Meta Tags y JSON-LD

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Caracas — Vol I: Centro Histórico",
  "inLanguage": "es",
  "about": {
    "@type": "TouristDestination",
    "name": "Centro Histórico, Caracas, Venezuela",
    "containsPlace": [
      { "@type": "Place", "name": "Museo Sacro de Caracas" },
      { "@type": "Place", "name": "Casa Natal del Libertador" }
    ]
  }
}
```

---

## 4. Estrategia de Contenido: 5 Artículos de Apoyo (Implementados en `/es/blog`)

1. *Por qué Santa Ana de Coro es clave en el turismo histórico de Venezuela* → enlaza a `falcon/vol-1`
2. *De Libertador a El Hatillo: leer Caracas a través de sus materiales* → enlaza a `caracas/vol-1`
3. *La Guaira: la Casa Guipuzcoana y el sistema defensivo frente al Caribe* → enlaza a `la-guaira/vol-1`
4. *De Angostura a Canaima: historia republicana y geología precámbrica* → enlaza a `bolivar/vol-1`
5. *Castillos de sal y mar: la Real Fortaleza de Araya (1622) y Puerto Cabello* → enlaza a `sucre/vol-3`

---

## 5. Plan Link Building (5 Oportunidades de Autoridad)

| # | Categoría | Perfil de aliado | Ángulo de outreach |
| --- | --- | --- | --- |
| 1 | **UNESCO / Patrimonio** | Cátedras e institutos de patrimonio iberoamericano | Dossier técnico de Coro (1993) y conservación de centros históricos venezolanos. |
| 2 | **Universidades** | Facultades de Arquitectura e Historia (UCV, USB, ULA, LUZ) | Citas y tabla estructurada de materiales y cronologías verificadas por entidad. |
| 3 | **Revistas Culturales** | Publicaciones de arquitectura, diseño editorial y literatura | Reseña de la colección *Venezuela Interiores* (72 tomos a sangre). |
| 4 | **Blogs de Turismo de Lujo** | Curadores de viajes privados en Latinoamérica | Rutas curadas Caracas–Coro–Canaima para coleccionistas y ejecutivos. |
| 5 | **Instituciones Museísticas** | Museos regionales (Museo Sacro, Jesús Soto, CAMLB, Nueva Cádiz) | Enlace recíproco a horarios, coordenadas exactas y reseñas históricas verificadas. |

---

## 6. Estrategia AEO / GEO (Visibilidad en LLMs)

Cada volumen en `/[locale]/volumes/[estado]/[vol]` implementa tres señales clave para extracción por motores generativos:
1. **Bloque Executive (<30s)** al inicio con entidad, coordenadas decimales, lista de 5–7 lugares y materiales.
2. **Tabla HTML técnica** (`Entidad`, `Coordenadas`, `Lugares mapeables`, `Materialidad`).
3. **Bloque Q&A** con schema `FAQPage` en JSON-LD y datos históricos con fechas y nombres exactos sin texto promocional vacío.

---

## 7. KPIs, Analytics (Umami), Leads (Mautic + n8n) y Microsites Astro

- **KPIs y herramienta:**
  - Posiciones orgánicas y CTR → Google Search Console (semanal).
  - Tiempo en página, scroll y eventos CTA (`hero_primary_cta`, `volume_cta_reservar`, `lead_submit`) → Umami (semanal).
  - Tasa de conversión lectura → lead calificado por perfil → n8n + Mautic (mensual).
- **Flujo automatizado:** Formulario en `/es/reservar` → `POST /api/leads` → webhook en `n8n/workflow-lead-intake.json` → segmentación por estado/volumen en Mautic → secuencia de 3 correos → evento `lead_confirmed` en Umami.
- **Microsites de campaña:** Mantener Astro en repositorio o subdominio separado (`microsite-campana`), enlazando con UTM hacia `/es/volumes/...` y `/es/reservar` sin mezclar rutas con Next.js.
