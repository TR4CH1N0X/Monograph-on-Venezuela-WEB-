# Integraciones Externas: Penpot, Mautic y Astro Microsites

Este repositorio incluye todo el código Next.js 15 + Tailwind v4 + shadcn/ui + Storybook + Decap CMS + Umami + n8n listo para desplegar en Vercel. Para los servicios que requieren contenedores Docker separados o microsites independientes, se dejan las configuraciones listas sin levantar Docker en local:

## 1. Penpot (Tokens)
- Archivo de intercambio maestro en la raíz: [`tokens.json`](../tokens.json).
- Mapeado directamente a variables CSS en [`app/globals.css`](../app/globals.css).
- Si se despliega Penpot con Docker (`git clone https://github.com/penpot/penpot && docker compose up -d`), exportar hacia `tokens.json`.

## 2. Mautic (CRM & Secuencias de 3 correos)
- Variables requeridas en `.env.local` o Vercel:
  - `MAUTIC_BASE_URL`
  - `MAUTIC_FORM_ID`
  - `N8N_LEAD_WEBHOOK_URL`
- El endpoint Next.js `POST /api/leads` valida los campos (`email`, `volume`, `profile`, `estado`) y reenvía el payload a `N8N_LEAD_WEBHOOK_URL`, el cual alimenta el flujo [`n8n/workflow-lead-intake.json`](../n8n/workflow-lead-intake.json) hacia Mautic.

## 3. Astro (Microsites de campaña por volumen)
- Regla arquitectónica: nunca mezclar rutas de Astro dentro del árbol `app/` de Next.js.
- Para campañas pagas por volumen (ej. `/campana-canaima` en subdominio o proyecto aparte):
  ```bash
  npm create astro@latest microsite-campana
  ```
- Configurar el CTA del microsite apuntando con enlaces canónicos + parámetros UTM hacia `/es/volumes/bolivar/vol-3` y `/es/reservar`.
