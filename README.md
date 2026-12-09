# Solvya

Proyecto web estático con **Astro 7** orientado a herramientas online gratuitas en español e inglés. Desplegado/probado en Cloudflare Pages (`solvya.pages.dev`).

## Estado actual

- **Build:** OK (`npm run build`, 200 páginas, sitemap generado).
- **Herramientas:** 41 activas, con ruta ES y EN.
- **Artículos:** 47 pares ES/EN (94 MDX).
- **Verificación:** smoke test en navegador (Playwright) 82/82 OK; no sustituye pruebas de casos borde.
- **Producción:** puede estar desfasada respecto al build local; redesplegar cuando corresponda.

Detalle operativo y pendientes: [`ESTADO_PROYECTO.md`](./ESTADO_PROYECTO.md)  
Auditoría legal/compliance: [`AUDITORIA_LEGAL.md`](./AUDITORIA_LEGAL.md)

## Desarrollo

```bash
npm install
npm run dev      # servidor local
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Estructura principal

- `src/pages/` — rutas Astro (ES/EN, herramientas, categorías, legales).
- `src/content/<categoria>/` — artículos MDX (`<slug>.mdx` + `<slug>.en.mdx`).
- `src/components/tools/` — widgets interactivos de herramientas.
- `src/data/tools.json` — catálogo de herramientas.
- `src/data/site.js` — configuración del sitio, I18N, AdSense/slots.
- `src/layouts/BaseLayout.astro` — layout base, SEO, consentimiento.
- `public/` — assets estáticos, `robots.txt`, `ads.txt`.

## AdSense / tracking

La base técnica está preparada (Consent Mode v2, placeholders), pero **no hay AdSense/GA4 real activo por defecto**. Antes de activar:

1. Configurar IDs/slots reales en `src/data/site.js`.
2. Completar `public/ads.txt` con el publisher real.
3. Configurar variables de entorno en Cloudflare.
4. Revisar y actualizar textos legales, identificación del responsable y cumplimiento. Ver `AUDITORIA_LEGAL.md`.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`

## Nota

Este repo no sustituye asesoramiento legal. Antes de monetizar o tratar datos personales más allá del estado actual de pruebas, revisar `AUDITORIA_LEGAL.md`.