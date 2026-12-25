# AGENTE 1 — UX RESEARCHER REPORT
## Arquitectura de Información, Flujos y Conversión Editorial

**Proyecto:** `https://monograph-on-venezuela.vercel.app/`  
**Colección:** Venezuela Interiores — 72 Volúmenes (24 entidades × 3 volúmenes)  
**Criterio prioritario:** Conversión (lectura patrimonial → interés turístico privado) > Usabilidad > Estética.  
**Restricción de veracidad:** Cero datos inventados de usuarios; las hipótesis se fundamentan en heurísticas editoriales de referencia (Condé Nast Traveler, Monocle, Kinfolk, Taschen).

---

## 1. Arquitectura de Información (Sitemap Mermaid)

```mermaid
graph TD
  A["/ (Landing Monografía & Resumen Executive <30s)"] --> B["/es/capitulos (Edición Dark: Caracas 4 Capítulos)"]
  A --> C["/es/volumes (Índice Biblia 72: 24 Entidades x 3 Vols)"]
  A --> D["/es/rutas (Rutas Históricas Curadas)"]
  A --> E["/es/blog (Ensayos AEO/GEO de apoyo)"]
  A --> F["/en (Versión en inglés)"]

  C --> G["/es/volumes/[estado]/[vol] (Ficha Monográfica de 1 página)"]
  B --> G
  G --> H["Bloque Executive (<30s): Coordenadas + 5-7 Lugares + Materiales"]
  G --> I["Bloque Audit (Lectura profunda): Contexto histórico + Timeline + Fuentes + FAQ"]

  H --> J["CTA Primario: Planificar ruta privada (/es/reservar?vol=...)"]
  I --> J
  G --> K["CTA Secundario: Explorar entidad o descargar guía (/es/guias)"]
  J --> L["Webhook n8n -> Mautic -> Secuencia 3 correos"]
```

---

## 2. Arquetipos de Usuario (3 Personas)

| Persona | Perfil y contexto | Necesidad editorial | Fricción actual a resolver | Conversión objetivo |
| --- | --- | --- | --- | --- |
| **Coleccionista de Arte (45 años)** | Viajero frecuente, lector de Taschen/Assouline, busca arquitectura, diseño interior y patrimonio privado sin turismo masivo. | Fotografía limpia sin ruido, lectura táctil de materiales (travertino, cal, latón) y acceso curado a haciendas/galerías. | Catálogos turísticos genéricos con fotos falsas o stock repetido. | Solicitar itinerario privado de autor por capítulo (`Caracas` / `Coro` / `Ciudad Bolívar`). |
| **Académico / Historiador (35 años)** | Investigador cultural o docente de arquitectura e historia latinoamericana. | Coordenadas exactas, cronología verificable (`Timeline`), nomenclatura precisa de esquinas, templos y fuentes reales sin invenciones. | Falta de trazabilidad entre textos de viaje y lugares reales mapeables. | Consultar fichas `Audit` + citar tablas/FAQ estructuradas + suscripción a entregas por región. |
| **Empresario / Ejecutivo (50 años)** | Tiempo limitado; busca viajes culturales de alto nivel en fines de semana largos o visitas institucionales. | Entender en **< 30 segundos** por qué el lugar importa, distancia/recorrido y qué incluye la experiencia privada. | Páginas densas sin resumen ejecutivo ni CTA directo de planificación. | Clic en CTA primario `Planificar ruta privada` hacia formulario segmentado por volumen. |

---

## 3. Journey Map: Landing → Capítulo/Volumen → CTA Turístico

| Etapa | Acción del usuario | Contenido mostrado (2 velocidades) | Emoción / Pregunta clave | Métrica a observar (Umami) |
| --- | --- | --- | --- | --- |
| **1. Descubrimiento (< 30s)** | Aterriza en `/` | Hero editorial (`Caracas`), propuesta clara, 3 métricas (`24 entidades`, `72 volúmenes`, `5–7 lugares reales`), acceso directo a Caracas y al Índice 72. | *"¿Esto es un blog genérico o una colección curada seria?"* | `scroll_depth`, `hero_cta_click` |
| **2. Exploración** | Entra en `/es/capitulos` o `/es/volumes/[estado]/[vol]` | **Velocidad Executive:** Kicker, título, coordenadas, lista de 5–7 lugares y materiales.<br>**Velocidad Audit:** Relato histórico, línea de tiempo, mapa de recorrido y FAQ verificada. | *"¿Qué lugares concretos veré allí y qué tan reales son?"* | `volume_view`, `audit_expand` / `timeline_read` |
| **3. Decisión y Lead** | Pulsa el CTA primario (`Planificar ruta privada`) | Formulario en `/es/reservar` prellenado con el volumen consultado + perfil de viaje (`Coleccionista`, `Académico`, `Empresario`). | *"¿Cómo paso de leer esto a recorrerlo con criterio?"* | `cta_reservar_click`, `lead_submit` |

---

## 4. Reglas de CTA y Jerarquía de Página

- **Regla estricta por sección:** Máximo **1 CTA primario** (pill `100px`, latón `#B08D57` sobre dark o `#1A1A1A` sobre claro) + **1 CTA secundario** (borde `1px`).
  - **Hero:** Primario `Explorar 72 volúmenes` / Secundario `Edición Caracas`.
  - **Bloque Destinos / Capítulos:** Primario `Planificar ruta privada` / Secundario `Ver rutas históricas`.
  - **Página de Volumen (`/es/volumes/[estado]/[vol]`):** Primario `Solicitar ruta de este volumen` / Secundario `Descargar ficha / Siguiente volumen`.
- **Jerarquía Above the Fold (< 30s):**
  1. Barra superior mínima (`6px` radius en ítems de navegación) con selector de idioma `ES / EN`.
  2. Hero `full-bleed` con titular en `Cormorant Garamond` + síntesis de 2 líneas + dual CTA.
  3. Banda de métricas editoriales reales (sin cifras inventadas).

---

## 5. Validación de Editabilidad en Decap CMS

Las colecciones definidas en `public/admin/config.yml` cubren la IA completa sin hardcodeo:
- `volumes`: los 72 volúmenes MDX (`estado`, `vol`, `zona`, `coordenadas`, `lugares`, `materiales`, `hero`, `fotos`, `validationStatus`, `timeline`, `route`, `faq`).
- `chapters`: los 4 capítulos especiales de Caracas (`01 Libertador`, `02 Chacao`, `03 Baruta`, `04 El Hatillo`).
- `routes`: rutas temáticas curadas (`/es/rutas`) que agrupan volúmenes para conversión turística.

---

## 6. Checklist UX Final

- [x] Sitemap Mermaid con `/`, `/es/volumes/[estado]/[vol]`, `/es/capitulos`, `/es/rutas`, `/es/blog` y `/en`.
- [x] 3 personas definidas sin datos inventados.
- [x] Journey completo hasta conversión con payload para n8n/Mautic.
- [x] Máximo 1 CTA primario + 1 secundario por sección.
- [x] Dos velocidades (`Executive` < 30s + `Audit` con fuentes/timeline).
- [x] IA alineada con colecciones editables en Decap CMS.
