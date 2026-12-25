# AGENTE 2 — UI DESIGNER REPORT
## Sistema de Diseño, Tokens Unificados, Wireframes y Accesibilidad WCAG AA

**Referencias editoriales:** Taschen, Assouline, Monocle, Kinfolk, Condé Nast Traveler.  
**Archivo fuente de tokens:** [tokens.json](file:///d:/Proyecto-Monografia/tokens.json) (formato exportable desde Penpot y mapeado a CSS variables en Tailwind v4).

---

## 1. Paleta Maestra (Dual Claro + Dark) y Verificación WCAG AA

Cálculo verificado sobre luminancia relativa WCAG 2.1 (umbral AA: `4.5:1` texto normal, `3.0:1` texto grande >= 18pt / 24px o UI gráfica):

| Rol | Token | Hex / Valor | Uso exacto | Contraste verificado |
| --- | --- | --- | --- | --- |
| **Fondo Editorial Claro** | `background` | `#FAF7F2` | Base de los 72 volúmenes, fichas e índice | Base clara |
| **Superficie Secundaria** | `surface` | `#EFE9DF` | Bloques timeline, tablas AEO, tarjetas de respaldo | `14.41:1` vs `#1A1A1A` |
| **Texto Principal Claro** | `text` | `#1A1A1A` | Títulos y cuerpo sobre `#FAF7F2` | **`16.29:1` (AAA)** |
| **Texto Secundario Claro** | `mutedLight` | `#5C564E` | Metadatos y subtítulos sobre `#FAF7F2` | **`6.79:1` (AA)** |
| **Acento Latón** | `accent` | `#B08D57` | Filetes, bordes, CTAs oscuros, badges y texto sobre `#0a0a0a` | **`6.40:1` sobre `#0a0a0a` (AA)** |
| **Latón para Texto en Claro** | `accentTextLight` | `#7A5C2E` | Etiquetas pequeñas latón sobre `#FAF7F2` | **`5.78:1` (AA)** *(evita `#B08D57` en texto pequeño sobre `#FAF7F2`, cuyo ratio es `2.89:1`)* |
| **Fondo Edición Especial Dark** | `backgroundDark` | `#0a0a0a` | Edición `Caracas — 4 Capítulos` y Hero principal | Base oscura |
| **Texto Edición Dark** | `textLight` | `#f5f0eb` | Títulos y cuerpo sobre `#0a0a0a` | **`17.48:1` (AAA)** |

---

## 2. Sistema Tipográfico y Escala Modular

- **Display (`--font-display`):** `Cormorant Garamond` (fallback `Playfair Display`, `Georgia, serif`)
- **Cuerpo (`--font-body`):** `Inter` (fallback `Geist Sans`, `system-ui, sans-serif`)
- **Etiquetas / Coordenadas (`--font-mono`):** `JetBrains Mono` (`monospace`)

Escala modular y espaciado (estrictamente múltiplos de `8px`: `0, 8, 16, 24, 32, 48, 64, 96`):
- **Hero H1:** `clamp(3.2rem, 8vw, 6.5rem)` · `line-height: 0.96`
- **H1 Volumen:** `clamp(2.4rem, 5.5vw, 4.25rem)` · `line-height: 1.05`
- **H2 Sección:** `clamp(1.75rem, 3.5vw, 2.75rem)` · `line-height: 1.12`
- **Body:** `1.125rem` (`18px`) · `line-height: 1.7`
- **Mono Labels:** `0.75rem` (`12px`) · `letter-spacing: 0.16em–0.22em` · `uppercase`

**Radios estrictos:**
- Botones CTA primarios y secundarios: `100px` (`pill`)
- Botones y enlaces de navegación / filtros: `6px`
- Tarjetas e imágenes (`aspect-[3/2]` o `aspect-[4/3]`): `0px` (a sangre, sin bordes redondeados)

---

## 3. Wireframes Estructurales

### A. Wireframe Landing (`/`)
```text
+-------------------------------------------------------------------+
| [Skip-link] Venezuela Interiores     Capítulos  72 Vols  Rutas EN |  <- nav radius 6px
+-------------------------------------------------------------------+
|                       HERO FULL-BLEED (100svh)                    |
|   MONOGRAFÍA DE INTERIORES · 72 VOLÚMENES (JetBrains Mono)        |
|   H1: VENEZUELA / CARACAS (Cormorant Garamond)                    |
|   Síntesis <30s · [CTA Primario 100px] [CTA Secundario 100px]     |
|   [24 Entidades]      [72 Volúmenes]       [Lectura <30s + Audit] |
+-------------------------------------------------------------------+
|  FOLD — EDICIÓN CARACAS + VOLÚMENES DESTACADOS (3:2 full-bleed)   |
|  [Card Vol I]           [Card Vol II]          [Card Vol III]     |
+-------------------------------------------------------------------+
|  ÍNDICE MAESTRO 72 VOLÚMENES (#FAF7F2) · Filtro por entidad/estado |
+-------------------------------------------------------------------+
|  CITA HISTÓRICA (QuoteBlock) + CTA CONCIERGE (/es/reservar)       |
+-------------------------------------------------------------------+
```

### B. Wireframe Página Volumen / Capítulo (`/es/volumes/[estado]/[vol]`)
```text
+-------------------------------------------------------------------+
| Breadcrumb: Inicio / Entidad / Vol I    Estado: Verificado/Validar|
| H1: Título del Volumen + Zona + Coordenadas (Mono)                |
| Imagen Hero Full-Bleed (3:2, radius 0, priority)                  |
+------------------------------------+------------------------------+
| CUERPO PRINCIPAL (Velocidad Audit) | SIDEBAR EXECUTIVE (<30s)     |
| - Por qué importa                  | - 5 a 7 Lugares reales       |
| - Galería 3 fotos (4:3, radius 0)  | - Materialidad editorial     |
|   o láminas "A validar"            | - Distancia / Dificultad     |
| - Timeline histórico               | - [CTA Primario: Reservar]   |
| - Ruta a pie sugerida              | - [CTA Secundario: Vol sig.] |
| - Tabla + FAQ (AEO/GEO JSON-LD)    |                              |
+------------------------------------+------------------------------+
| Footer editorial (Capítulos · 72 Volúmenes · Rutas · Admin)       |
+-------------------------------------------------------------------+
```

---

## 4. Checklist de Accesibilidad Visual

- [x] Contraste verificado matemáticamente >= `4.5:1` en todos los textos normales (claro y dark).
- [x] Botones CTA `100px` pill vs. navegación `6px` vs. imágenes `0px`.
- [x] Espaciado en múltiplos de `8px`.
- [x] Soporte obligatorio `@media (prefers-reduced-motion: reduce)`.
- [x] Anillo `:focus-visible` de `2px–3px` en `#B08D57` y `skip-link` funcional.
- [x] Estados `"a validar"` estilizados con lámina tipográfica de contraste AA cuando no existe fotografía de campo.
