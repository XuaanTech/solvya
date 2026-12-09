# Estado del proyecto — Solvya

> **Última actualización:** 2026-12-04  
> **Proyecto:** `solvya-main` (Astro 7, estático, Cloudflare Pages)  
> **Dominio actual:** `https://solvya.pages.dev` (proyecto de pruebas)

## 1. Estado actual verificado

| Área | Estado | Detalle |
|---|---|---|
| Build | ✅ OK | `npm run build` completa sin errores. **200 páginas** generadas, sitemap creado. |
| Herramientas | ✅ 41/41 | 41 herramientas con ruta ES y EN, widget presente en `dist/`. |
| Artículos | ✅ 47 pares ES/EN | 94 artículos MDX (mismo slug ES/EN por convención `<slug>.mdx` + `<slug>.en.mdx`). |
| Smoke test navegador | ✅ 82/82 | Playwright (Chromium headless) sobre `dist/` local: 41 herramientas × 2 idiomas. Comprobado: HTTP 200, título válido, widget visible, sin `pageerror`, sin errores de consola relevantes, interacción básica de botón. |
| SEO técnico | ✅ Base OK | Canonical, OG/Twitter, hreflang ES/EN/x-default, sitemap, `robots.txt`, RSS, JSON-LD, `noindex` en búsqueda. |
| Búsqueda | ✅ OK | `dist/search-index.json` con 176 entradas; solo indexa URL EN de artículo si existe `.en.mdx`. |
| Cookies/Consent | ✅ Base OK | Consent Mode v2 `denied` por defecto; GA4/AdSense no se cargan sin consentimiento e IDs reales; revocación limpia cookies `_ga*`. |
| Legal base | 🟡 Parcial | Privacidad, aviso legal, términos y contacto presentes. Falta cerrar antes de comercializar/activar AdSense. Ver `AUDITORIA_LEGAL.md`. |
| Producción | ⚠️ Desfasada | `solvya.pages.dev` servía sitemap antiguo (181 URLs, sin `descuento`). El build local actual genera 196 URLs. **Hace falta redesplegar**. |

> **Límite de la verificación:** el smoke test confirma carga/render/errores JS básicos. No certifica corrección matemática/lógica de cada cálculo ante todos los casos borde, ni accesibilidad/UX móvil completa.

## 2. Correcciones recientes (2026-12-04)

- **`src/data/site.js`**: eliminadas claves duplicadas en I18N (`calc.units`, `calc.calculate` en descuento) en ES/EN.
- **`src/components/CookieConsent.astro`**: eliminados `checked` iniciales en checkboxes de analytics/ads; el estado real lo marca JS (denegado por defecto).
- **`astro.config.mjs`**: el índice de búsqueda solo añade URL EN de artículo si existe `.en.mdx`.
- **`src/pages/search.astro` y `src/pages/en/search.astro`**: escape HTML en resultados de búsqueda (defensa en profundidad).
- **Privacidad ES/EN**: “tres preferencias” → “dos preferencias” (tema y consentimiento), alineado con almacenamiento real.
- **About ES/EN**: “equipo independiente” → “proyecto personal y sin ánimo de lucro, mantenido de forma independiente”.
- **`JwtGenerator.astro`**: corregido `[object Object]` en valores por defecto de header/payload.
- **`DiscountCalculator.astro`**: detección de idioma por URL cuando no recibe `lang`, corrección `novalut` → `novalidate`, limpieza de import no usado.
- **`src/pages/en/herramienta/[slug].astro`**: registrado `DiscountCalculator` (faltaba en el mapa EN).

## 3. Pendientes

### Alta prioridad (publicación/funcionamiento)

- [ ] **Redesplegar producción** a Cloudflare Pages (el build local está correcto; producción va por detrás).
- [ ] **Prueba manual rápida en navegador** tras desplegar: home, búsqueda, 2-3 herramientas por categoría, cambio de idioma, dark mode, banner de cookies, móvil.

### Media prioridad (calidad técnica)

- [ ] **`pdfkit` en `package.json`**: confirmar si se usa; si no, eliminar.
- [ ] **`initLang()` / `solvya-lang`**: lógica no usada en `src/i18n.js`. Decidir eliminarla o implementarla.
- [ ] **Pasada de `innerHTML`** en componentes de herramientas: revisar casos donde se interpolen datos no controlados.
- [ ] **Pruebas funcionales de cálculo**: validar casos borde (decimales, vacíos, negativos, fechas límite, divisiones por cero, formatos).

### Antes de comercializar / activar AdSense o GA4 real

- [ ] **Identificación legal completa** del responsable (nombre/razón social, NIF/CIF si aplica, domicilio, email). No inventar datos.
- [ ] **Definir modelo**: personal/no comercial vs comercial. AdSense implica actualizar textos y obligaciones.
- [ ] **AdSense real**: `PUBLIC_ADSENSE_CLIENT`, slots reales en `src/data/site.js`, `public/ads.txt` real, cumplimiento de políticas, revisión YMYL.
- [ ] **GA4/AdSense en producción**: variables de entorno, consentimiento, revocación, política actualizada.
- [ ] **Privacidad**: añadir Cloudflare como proveedor/encargado; detallar transferencias/DPA según aplique.
- [ ] **Términos**: ley aplicable/jurisdicción, “tal cual/sin garantías”, severabilidad, limitación de responsabilidad más cerrada.
- [ ] **Revisión legal profesional** antes de monetizar o escalar.

Detalle legal completo: **`AUDITORIA_LEGAL.md`**.

## 4. Despliegue y configuración

### Build local

```bash
npm install
npm run build
npm run preview   # opcional
```

Salida: `dist/` (200 páginas).

### Cloudflare Pages

| Campo | Valor |
|---|---|
| Build command | `npm run build` |
| Build output directory | `dist` |
| Production branch | `main` |

Cada push a `main` despliega automáticamente (si está conectado a Git).

### AdSense (cuando se active)

1. Configurar ID real en `src/data/site.js` (`adClient`, `adSlots`).
2. Completar `public/ads.txt` con `google.com, pub-TU_ID_REAL, DIRECT, f08c47fec0942fa0`.
3. Configurar variables de entorno en Cloudflare solo cuando corresponda.
4. Actualizar textos legales y revisar cumplimiento antes de activar.

### Migración a dominio propio (futuro)

1. Comprar dominio y añadirlo en Cloudflare Pages (Custom domains + SSL).
2. Crear redirección 301: `solvya.pages.dev/*` → `https://tu-dominio.com/:splat`.
3. Actualizar `site` en `astro.config.mjs` y `url` en `src/data/site.js`.
4. Añadir nueva propiedad en Google Search Console, verificarla.
5. Usar “Cambio de dirección” en GSC desde la propiedad antigua.
6. Enviar nuevo sitemap: `https://tu-dominio.com/sitemap-index.xml`.
7. No borrar la propiedad antigua de GSC hasta confirmar indexación/tráfico en el nuevo dominio.

## 5. Convenciones útiles

- **Artículos bilingües**: `<slug>.mdx` (ES) + `<slug>.en.mdx` (EN), mismo slug.
- **Herramientas**: registro en `src/data/tools.json`, componente en `src/components/tools/`, mapeo en páginas `herramienta/[slug].astro` ES y EN.
- **No inventar datos legales** (NIF, domicilio, etc.).
- **No activar AdSense/GA4 real** sin completar la sección de pendientes pre-monetización.