# SEO_FINAL_REPORT.md — Informe final de Solvya

> **Fecha:** 2026-12-15
> **Repositorio:** `D:\ProyectosWeb\solvya-main\solvya-main`
> **Dominio actual:** `https://solvya.pages.dev`
> **Documentos asociados:** `SEO_AUDIT.md` (diagnóstico) y `SEO_KEYWORD_MAP.md` (estrategia de keywords).

---

## 1. Resumen

Se ha ejecutado el plan maestro por fases, con cambios pequeños y verificables. El proyecto ya tenía implementada la mayor parte de la capa SEO técnica; este trabajo ha cerrado la documentación exigida y corregido los problemas reales detectados en la auditoría, entre ellos **un fallo de JSON-LD que afectaba a las 94 páginas de artículos**.

**Estado final del build:** 200 páginas generadas, `sitemap-index.xml` + `sitemap-0.xml` (196 URLs), `robots.txt` dinámico, 193/193 tests unitarios y 18/18 comprobaciones automáticas de SEO técnico.

**Importante:** los cambios están en local. Hay que **redesplegar en Cloudflare Pages** para publicarlos. No se ha afirmado en ningún momento que una página esté indexada: eso solo puede comprobarse en Google Search Console.

---

## 2. Tabla de tareas

| Tarea | Estado | Archivo modificado | Resultado | Observaciones |
|---|---|---|---|---|
| Fase 0 — Informe de auditoría | ✅ Completado | `SEO_AUDIT.md` (nuevo) | 12 hallazgos con ubicación, gravedad y solución | No se modificó nada durante la inspección. |
| Fase 1 — Dominio base centralizado | ✅ Completado | `src/data/site-url.js` (nuevo), `astro.config.mjs`, `src/data/site.js` | Una sola constante `SITE_URL` para Astro y metadatos | Para migrar a dominio propio basta cambiar esa constante. |
| Fase 1 — `robots.txt` dinámico | ✅ Completado | `src/pages/robots.txt.ts` (nuevo), `public/robots.txt` (eliminado) | Apunta a `sitemap-index.xml`; sin `Disallow` | Se usa el `site` de Astro; ya no hay URL escrita a mano. |
| Fase 1 — Descubrimiento del sitemap | ✅ Completado | `src/layouts/BaseLayout.astro` | `<link rel="sitemap">` en las 200 páginas | Recomendación oficial de Astro. |
| Fase 1 — QR con dominio centralizado | ✅ Completado | `src/components/tools/QRGenerator.astro` | Valor por defecto = `SITE.url` | Se eliminó la referencia literal a `pages.dev`. |
| Fase 1.1 — Arquitectura de URL | ✅ Verificado | Sin cambios | 41 herramientas y 94 artículos con URL única ES/EN | No se cambió ninguna URL existente. |
| Fase 1.2 — Metadatos centralizados | ✅ Completado | `src/data/site.js` | `terms.description` añadido a ES/EN | Eliminada descripción repetida entre `about` y `terms`. |
| Fase 1.3 — Sitemap | ✅ Verificado | Sin cambios | 196 URLs absolutas, sin `/search` ni `/404`, hreflang es/en recíprocos | `lastmod` sigue viniendo de `date`/`updated` reales. |
| Fase 1.4 — Robots | ✅ Verificado | `src/pages/robots.txt.ts` | CSS/JS y páginas públicas accesibles | Verificado en el `dist/` generado. |
| Fase 1.5 — Canonical / hreflang | ✅ Verificado | Sin cambios | 200/200 canonical autorreferentes; 200/200 con es/en/x-default | Comprobado página a página. |
| Fase 1.6 — Renderizado e indexabilidad | ✅ Verificado | Sin cambios | 200/200 con título, descripción y contenido en HTML inicial | Sin `{0}`, `undefined` ni `NaN` en `<head>`. |
| Fase 2.1 — Páginas de herramientas | ✅ Verificado | Sin cambios | 41/41 con nombre, descripción, widget, FAQs y enlaces relacionados | No se generó texto automático de baja calidad. |
| Fase 2.2 — Páginas de categoría | ✅ Verificado | Sin cambios | 4/4 con intro, herramientas, descripciones y artículos | No son simples listados. |
| Fase 2.3 — Artículos | ✅ Completado | 12 archivos MDX (6 artículos ES/EN) | Títulos y descripciones diferenciados de la herramienta equivalente | Sin eliminar ni fusionar páginas. |
| Fase 2.3 — Errores lingüísticos | ✅ Completado | `src/content/finanzas/guia-interes-compuesto.mdx` y `.en.mdx` | «generates» → «genera»; «Monta final» → «Monto final» | Artículo YMYL corregido. |
| Fase 2.3 — Fechas de revisión | ✅ Completado | 36 archivos MDX de salud/finanzas | `updated` = `date` real en los 18 artículos (ES/EN) | No se inventaron fechas posteriores. |
| Fase 2.4 — Mapa de palabras clave | ✅ Completado | `SEO_KEYWORD_MAP.md` (nuevo) | 41 herramientas con keyword principal, secundarias, intención, público, competencia y diferenciación | Competencia es valoración cualitativa, no métrica inventada. |
| Fase 3 — Herramientas y cálculos | ✅ Verificado | Sin cambios | 193/193 tests unitarios pasan | No se añadieron funcionalidades innecesarias. |
| Buscador ES/EN | ✅ Completado | `src/lib/search.js` (nuevo), `src/pages/search.astro`, `src/pages/en/search.astro` | 12/12 casos de búsqueda correctos en ES y EN | La página EN llamaba a `trackSearch` sin importarlo en el `<script>`: `ReferenceError` que abortaba la búsqueda. Ahora está importado y la lógica es compartida, insensible a acentos y por términos. |
| Paridad de contenido ES/EN | ✅ Completado | `src/pages/en/herramienta/[slug].astro`, `src/pages/herramienta/[slug].astro`, 34 archivos `.en.mdx`, `src/data/site.js` | «Cómo usar» en 37/41 herramientas ES y 37/41 EN; categorías con el mismo número de tarjetas de artículo | El glob de `en/herramienta/[slug].astro` apuntaba a `../../content` (debió ser `../../../content`), por lo que no encontraba artículos vinculados. Se sincronizaron `tool`/`steps` desde los homólogos ES sin inventar contenido. El texto «Sobre esta herramienta» usaba `description?.es/.en` sobre un campo plano; ahora usa `pick()`. |
| Fase 2 — Contenido útil de páginas hijas | ✅ Completado | `src/data/tool-guides.js` (nuevo), `src/components/ToolGuide.astro` (nuevo), ambas páginas de herramienta, `src/data/categories.json`, ambas páginas de categoría, `src/data/site.js` | Guía rápida en 41/41 herramientas ES y 41/41 EN (4 apartados cada una); introducción, criterio de elección y 3 FAQs por categoría en ambos idiomas | Contenido original basado en las fórmulas implementadas en `src/lib/` y en los métodos ya documentados. No se generaron textos automáticos genéricos ni fuentes inventadas. |
| Fase 1/2 — SEO de la portada | ✅ Completado | `src/data/site.js` (`HOME_SEO`, textos `hero`), `src/pages/index.astro`, `src/pages/en/index.astro` | Título y descripción únicos y con palabras clave en ES/EN; H1 descriptivo; `WebSite` + `CollectionPage` | Antes ambas portadas compartían el título «Solvya» y la descripción genérica. Ahora: «Calculadoras y herramientas online gratis \| Solvya» / «Free online calculators and tools \| Solvya». |
| Legal (sin AdSense) | ✅ Completado | `AUDITORIA_LEGAL.md`, `src/pages/privacy-policy.astro` + EN, `src/pages/terms.astro` + EN, `src/pages/contact.astro` + EN, `src/pages/cookie-policy.astro` + EN (nuevos), `LICENSE` (nuevo), `src/layouts/BaseLayout.astro`, `src/components/CookieConsent.astro`, `src/components/tools/InflationCalculator.astro`, `src/data/site.js` | Política de cookies separada; Cloudflare como hosting; contacto con finalidad/conservación; términos con ley, «tal cual» y severabilidad; notas de divisas/inflación; informe legal alineado | Sin activar GA4 ni AdSense. Pendiente externo: identificación del titular, DPA y decisión comercial antes de monetizar. |
| Corrección de enlace EN | ✅ Completado | `src/pages/en/search.astro` | 0 enlaces rotos en 202 páginas | `ArticleCard` ya prefija `/en`; se eliminó el doble prefijo `/en/en/` en el fallback SSR del buscador. |
| Fase 4 — UX y diseño | 🟡 Parcial | Sin cambios | No se rediseñó nada; se conserva la identidad visual | **Pendiente:** auditoría visual/CWV en navegador (ver §5). |
| Fase 5 — Datos estructurados | ✅ Completado | `src/pages/[category]/[slug].astro`, `src/pages/en/[category]/[slug].astro` | 1040 scripts JSON-LD válidos; 0 inválidos | Antes: 94 páginas con varios objetos en un mismo `<script>` (JSON inválido). |
| Fase 6.1 — AdSense | ✅ Completado | `src/components/AdSlot.astro`, `public/ads.txt` | Sin anuncios falsos; `<ins>` solo con client/slot reales | Aprobación de AdSense: intervención externa. |
| Fase 6.2 — Afiliación | ✅ Preparado | Sin cambios | Arquitectura de enlaces existente | Al añadir enlaces comerciales: `rel="sponsored"` e identificarlos. No se ha añadido ninguno. |
| Fase 6.3 — Legal | ✅ Completado | `src/pages/privacy-policy.astro`, `src/pages/en/privacy-policy.astro` | Los textos ya no afirman que GA4/AdSense están activos | Identidad del titular: intervención externa. |
| Fase 7 — Analítica | ✅ Verificado | Sin cambios | Eventos sin PII; GA4/AdSense bloqueados hasta consentimiento | Documentación de GSC/Analytics en §4. |
| Fase 8 — Build y rutas | ✅ Completado | `dist/` (regenerado) | 200 páginas; 41/41 herramientas ES y 41/41 EN; 0 enlaces internos rotos | `npm run build` sin errores. |
| Fase 8 — Tests | ✅ Completado | `test/calculo.test.js` | 193 pasan / 0 fallan | Sin cambios en el archivo de tests. |
| Fase 8 — Verificación SEO automática | ✅ Completado | — | 18/18 comprobaciones correctas | Detalle en §3. |
| Fase 8 — Informe final | ✅ Completado | `SEO_FINAL_REPORT.md` (nuevo) | Este documento | — |
| Fase 9 — Dominio propio | ✅ Preparado | `src/data/site-url.js` | Configuración centralizada; sin migración ni redirecciones | No se tocó la propiedad de Search Console. |
| Documentación operativa | ✅ Completado | `ESTADO_PROYECTO.md` | Estado de producción actualizado | El sitemap publicado ya estaba alineado con el build local. |

---

## 3. Resultado de la verificación automática (Fase 8)

| Comprobación | Resultado |
|---|---|
| `robots.txt` apunta a `sitemap-index.xml` y no bloquea recursos | ✅ |
| `sitemap-index.xml` referencia `sitemap-0.xml` | ✅ |
| Sitemap: 196 URLs absolutas, sin `/search` ni `/404` | ✅ |
| Sitemap: 196 hreflang `es` y 196 `en` recíprocos | ✅ |
| Canonical autorreferente en 200/200 páginas | ✅ |
| hreflang `es`/`en`/`x-default` en 200/200 páginas | ✅ |
| Meta description no vacía en 200/200 páginas | ✅ |
| Open Graph + Twitter Cards en 200/200 páginas | ✅ |
| `<link rel="sitemap">` en 200/200 páginas | ✅ |
| JSON-LD: 1040 scripts válidos, 0 inválidos | ✅ |
| Sin unidades publicitarias falsas en el HTML | ✅ |
| Sin placeholders sin resolver en `<head>` | ✅ |
| Títulos únicos (salvo «Solvya» en home ES/EN, marca intencionada) | ✅ |
| Descripciones únicas (0 duplicados) | ✅ |
| Enlaces internos: 0 rutas rotas | ✅ |
| Herramientas ES/EN generadas: 41/41 y 41/41 | ✅ |
| `npm run build`: 200 páginas, sin errores | ✅ |
| `npm test`: 193 pasan / 0 fallan | ✅ |
| Buscador: 12/12 consultas ES/EN devuelven resultados del idioma correcto (incluye «bmi calculator», «calculadora de imc», acentos y varias palabras) | ✅ |
| Paridad: 37/41 herramientas con «Cómo usar» en ES y 37/41 en EN; FAQs, widget, artículos relacionados y tarjetas de categoría iguales en ambos idiomas | ✅ |
| Guía rápida (cómo se calcula, ejemplo, interpretación y limitaciones) en 41/41 herramientas ES y 41/41 EN | ✅ |
| Categorías con introducción, criterio de elección y 3 FAQs visibles + `FAQPage` válido en ES y EN | ✅ |
| Portada con título/descripción únicos y H1 descriptivo en ES y EN; 12/12 comprobaciones SEO (incluye títulos sin duplicados) | ✅ |
| 202 páginas (añadidas las 2 de política de cookies); 0 enlaces internos rotos; 193/193 tests | ✅ |

Se excluyó de la comprobación de páginas el archivo `google934a8f7ee2c73c9a.html` (verificación de Search Console, no es una página indexable) y se consideró válido `/404/` porque Cloudflare lo sirve desde `404.html` (comprobado en vivo, HTTP 200).

---

## 4. Cómo configurar Search Console y Analytics

### Google Search Console

1. Añadir la propiedad `https://solvya.pages.dev/` (el archivo `public/google934a8f7ee2c73c9a.html` ya está publicado).
2. Enviar el sitemap: `https://solvya.pages.dev/sitemap-index.xml`.
3. Revisar **Cobertura** → «Páginas excluidas» para identificar las páginas interiores no indexadas y el motivo real (sin atribuirlo a `pages.dev`).
4. Usar **Inspección de URL** en varias páginas interiores → «Solicitar indexación» solo tras confirmar que no hay problemas técnicos.
5. No modificar ni borrar la propiedad actual.

### Google Analytics 4

1. Crear la propiedad GA4 y obtener elMeasurement ID.
2. Configurar la variable de entorno `PUBLIC_GA4_ID` en Cloudflare Pages.
3. Verificar que el banner de cookies sigue bloqueando GA4 hasta el consentimiento explícito (Consent Mode v2 ya implementado).
4. Enviar los eventos documentados en `src/lib/analytics.js`: `solvya_page_view`, `solvya_search`, `solvya_tool_open`, `solvya_tool_complete`, `solvya_tool_error`, `solvya_tool_copy`, `solvya_tool_download`. Ninguno incluye datos introducidos por el usuario.

### Dominio propio (futuro)

1. Cambiar `SITE_URL` en `src/data/site-url.js`.
2. Redesplegar; canonical, OG, JSON-LD, sitemap, `robots.txt` y enlaces internos se actualizan solos.
3. Añadir la nueva propiedad en GSC y usar «Cambio de dirección» desde la antigua.
4. No crear redirecciones especulativas ni tocar la propiedad actual hasta confirmar la migración.

---

## 5. Limitaciones y problemas que requieren intervención externa

1. **Indexación real:** solo se puede confirmar en Google Search Console. Este informe no afirma que ninguna página esté indexada.
2. **Auditoría visual y Core Web Vitals (Fase 4):** no se ha realizado medición de LCP/INP/CLS ni revisión visual completa de contraste, móvil y teclado; requiere herramientas de navegador. No se han introducido cambios de diseño ni dependencias nuevas.
3. **Identidad legal (Fase 6.3):** no hay nombre/NIF/domicilio del titular. No se han inventado. Revisión profesional recomendada antes de monetizar.
4. **AdSense (Fase 6.1):** aprobación e IDs reales. `ads.txt` y los slots están como plantilla inerte hasta entonces.
5. **Artículos YMYL:** las fechas `updated` igualan la fecha de publicación real; cuando se revise editorialmente un artículo, actualizar ese campo. No se han inventado fuentes ni credenciales.
6. **Publicación:** los cambios están en local y en `dist/`; falta redesplegar en Cloudflare Pages.

---

## 6. Archivos modificados (resumen)

**Nuevos:** `SEO_AUDIT.md`, `SEO_KEYWORD_MAP.md`, `SEO_FINAL_REPORT.md`, `src/data/site-url.js`, `src/pages/robots.txt.ts`, `src/lib/search.js`, `src/data/tool-guides.js`, `src/components/ToolGuide.astro`, `LICENSE`, `src/pages/cookie-policy.astro`, `src/pages/en/cookie-policy.astro`.
**Eliminados:** `public/robots.txt` (sustituido por el endpoint dinámico).
**Modificados:** `astro.config.mjs`, `src/data/site.js`, `src/data/tools.json`, `src/data/categories.json`, `src/layouts/BaseLayout.astro`, `src/components/AdSlot.astro`, `src/components/tools/QRGenerator.astro`, `src/pages/[category]/[slug].astro`, `src/pages/en/[category]/[slug].astro`, `src/pages/search.astro`, `src/pages/en/search.astro`, `src/pages/privacy-policy.astro`, `src/pages/en/privacy-policy.astro`, `src/pages/terms.astro`, `src/pages/en/terms.astro`, `src/pages/en/herramienta/[slug].astro`, `ESTADO_PROYECTO.md`, 36 archivos MDX de salud/finanzas (`updated`), 12 archivos MDX de artículos con título/descripción duplicados y 34 archivos `.en.mdx` (campos `tool`/`steps` sincronizados desde su homólogo español).

**No modificados:** estructura de rutas, URLs existentes, framework, dependencias, funcionalidades de herramientas ni tests.
