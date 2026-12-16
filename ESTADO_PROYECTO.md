# Estado del proyecto — Solvya

> **Última actualización:** 2026-12-15  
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
| Producción | ✅ Alineada (verificado 2026-12-15) | `solvya.pages.dev` servía un sitemap con 196 URLs, igual que el build local. Tras los cambios de esta sesión **hay que redesplegar** para publicarlos. |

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

## 2b. Correcciones 2026-12-15 (auditoría SEO)

- **Dominio centralizado:** nuevo `src/data/site-url.js` con `SITE_URL`; lo importan `astro.config.mjs` y `src/data/site.js`.
- **`robots.txt` dinámico:** reemplazado `public/robots.txt` por `src/pages/robots.txt.ts`, que apunta a `sitemap-index.xml` usando el `site` de Astro.
- **`<link rel="sitemap">`** añadido al `<head>` en `BaseLayout.astro`.
- **Valor por defecto del QR** ahora usa `SITE.url` en lugar de una URL escrita a mano.
- **JSON-LD válido:** las páginas de artículo emitían varios objetos en un mismo `<script>`; ahora emiten un `<script>` por esquema (94 páginas corregidas).
- **Títulos y descripciones únicos:** 6 pares herramienta/artículos compartían título y descripción; se diferenciaron los artículos (ES/EN).
- **Fechas de revisión:** 18 artículos de salud/finanzas (36 archivos ES/EN) añaden `updated` igual a su `date` real; no se inventaron fechas posteriores.
- **Erratas:** «generates» → «genera» y «Monta final» → «Monto final» en `guia-interes-compuesto`.
- **Textos legales:** privacidad ES/EN ya no afirma que GA4/AdSense están activos.
- **Publicidad:** `AdSlot.astro` solo genera `<ins adsbygoogle>` si hay client y slot reales; `ads.txt` queda como plantilla comentada.
- **Buscador corregido:** la página EN llamaba a `trackSearch` sin importarlo dentro del `<script>` (`ReferenceError`, sin resultados). Nueva lógica compartida en `src/lib/search.js`: búsqueda insensible a acentos, por términos y con filtro por idioma de URL. El fallback SSR de EN apunta ahora a URLs `/en/`. 12/12 consultas de prueba correctas.
- **Paridad ES/EN corregida:** `en/herramienta/[slug].astro` usaba un glob `../../content` que no encontraba artículos (debía ser `../../../content`); por eso faltaban «About this tool» y «How to use». Se sincronizaron `tool`/`steps` en 34 `.en.mdx` desde sus homólogos ES. Ahora 37/41 herramientas tienen «Cómo usar» en ambos idiomas y las categorías EN muestran las mismas tarjetas de artículo.
- **Contenido ampliado:** `src/data/tool-guides.js` + `ToolGuide.astro` añaden «Guía rápida» (cómo se calcula, ejemplo, interpretación y limitaciones) a 41/41 herramientas en ES y EN. Las 4 categorías incluyen introducción, criterio de elección y 3 FAQs con `FAQPage` en ambos idiomas. Contenido basado en las fórmulas reales de `src/lib/`, sin texto genérico ni fuentes inventadas.
- **SEO de portada:** `HOME_SEO` centraliza título y descripción únicos (ES/EN), el H1 incluye palabras clave y se añade `CollectionPage` además de `WebSite`. Desaparece el último título duplicado («Solvya» en ambas home).
- **Cierre legal (16-12-2026, sin activar AdSense):** política de cookies separada ES/EN; privacidad con Cloudflare como hosting y finalidad/conservación del formulario de contacto; términos con ley aplicable, «tal cual/sin garantías» y severabilidad; `LICENSE` de todos los derechos reservados; notas de no transacciones reales en divisas e inflación; `AUDITORIA_LEGAL.md` actualizado al estado real. **Sigue pendiente y requiere datos del titular + abogado:** identificación legal completa, DPA de Cloudflare/Google y decisión no-lucro vs comercial antes de activar publicidad.
- **Enlace roto corregido:** la home EN del buscador generaba `/en/en/...` porque `ArticleCard` ya añade el prefijo; se revirtió la URL base. 0 enlaces rotos en 202 páginas.
- **Verificación:** `npm run build` (200 páginas), `npm test` (193/193), 18/18 comprobaciones automáticas de SEO técnico y 12/12 casos del buscador ES/EN.

Detalle completo: `SEO_AUDIT.md`, `SEO_KEYWORD_MAP.md` y `SEO_FINAL_REPORT.md`.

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