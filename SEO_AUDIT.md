# SEO_AUDIT.md — Auditoría inicial de Solvya

> **Fecha de la inspección:** 2026-12-15
> **Repositorio:** `D:\ProyectosWeb\solvya-main\solvya-main`
> **Sitio:** `https://solvya.pages.dev/`
> **Fase:** 0 — Auditoría y diagnóstico. **No se modificó ningún archivo durante esta inspección.**

---

## 0. Resumen ejecutivo

Solvya es un proyecto **Astro 7 estático** desplegado en Cloudflare Pages. La capa SEO técnica ya está mayoritariamente implementada por una iteración anterior: canonical autorreferente, hreflang `es`/`en`/`x-default`, Open Graph, Twitter Cards, sitemap generado automáticamente, `robots.txt`, `noindex` en búsqueda y 404, JSON-LD, Consent Mode v2 y analítica ligera.

**Lo que no se completó no es tanto la implementación como la documentación y el cierre de detalles editoriales/legales.** En particular, no existen los tres entregables exigidos por el plan maestro (`SEO_AUDIT.md`, `SEO_KEYWORD_MAP.md`, `SEO_FINAL_REPORT.md`).

La afirmación del encargo («las páginas interiores llevan meses sin indexarse») **no se ha dado por buena ni atribuida a `pages.dev`**: se han comprobado las señales técnicas que podrían explicarla (canonical, sitemap, `robots.txt`, HTML inicial, hreflang, duplicados). El estado real de indexación solo puede confirmarse en Google Search Console; este informe **no afirma** que ninguna página esté o no indexada.

### Estado verificado en esta inspección

| Comprobación | Resultado |
|---|---|
| Framework / build | Astro 7, `output` estático, MDX + sitemap. `npm test` → **193 pasan / 0 fallan**. |
| Inventario | 41 herramientas, 4 categorías, 47 pares ES/EN de artículos (94 MDX). |
| Metadatos por herramienta | 41/41 con `seo.title`, `seo.metaDescription`, `keywords` y FAQs. Sin títulos ni descripciones duplicadas. |
| Sitemap publicado | 196 URLs absolutas, con `xhtml:link` hreflang `es`/`en` recíprocos. |
| `robots.txt` | `Allow: /` para todos los agentes; no bloquea CSS/JS. |
| Canonical / hreflang | Autorreferentes y correctos en las rutas comprobadas (`/`, `/herramienta/imc/`, artículos, `/en/...`). |
| HTML inicial | Todo el contenido (incluidos artículos y FAQs) está prerenderizado; el JS solo alterna idioma, tema y progreso. No aparecen `{0}`, `undefined` ni `null` sin resolver en el HTML comprobado. |
| Datos estructurados | WebSite, Organization, Article, BreadcrumbList, FAQPage, HowTo, CollectionPage y SoftwareApplication. |
| Analítica | Eventos definidos, sin PII; GA4/AdSense bloqueados hasta consentimiento. |
| Artículos | 322–1053 palabras (media 670). Sin títulos ni descripciones duplicadas. |

---

## 1. Problemas encontrados

### P1 — Ausencia de los tres entregables documentales del plan maestro

- **Gravedad:** Alta.
- **Ubicación:** raíz del repositorio (no existen `SEO_AUDIT.md`, `SEO_KEYWORD_MAP.md`, `SEO_FINAL_REPORT.md`). Existen en su lugar `ESTADO_PROYECTO.md`, `AUDITORIA_LEGAL.md` y `README.md`.
- **Impacto:** no hay registro de problemas, prioridades, estrategia de palabras clave ni verificación final. El plan exige explícitamente estos tres archivos.
- **Solución recomendada:** crear los tres documentos con el contenido exigido (este archivo cubre el primero).
- **Cambios realizados:** este `SEO_AUDIT.md` se crea al finalizar la inspección. Los otros dos se crearán en las fases 2 y 8.

### P2 — Sin fechas de revisión explícitas en artículos de salud y finanzas

- **Gravedad:** Media.
- **Ubicación:** los 18 artículos de `src/content/salud/` (10) y `src/content/finanzas/` (8); ninguno tiene campo `updated`. El campo `lastUpdated` de `src/data/site.js:63` y `:723` está definido pero no se usa.
- **Impacto:** `articleSchema()` en `src/lib/seo.js:62` usa `updated || date`, por lo que `dateModified` equivale a la fecha de publicación. No hay una fecha de revisión diferenciada, algo que el plan exige para contenido YMYL. El `<time>` de la cabecera (`src/pages/[category]/[slug].astro:145`) tampoco muestra revisión.
- **Solución recomendada:** añadir `updated` con una fecha **real**. No inventar fechas posteriores: si no hubo revisión, igualar `updated` a `date` existente y documentar el criterio.
- **Cambios realizados:** ninguno durante la inspección.

### P3 — Erratas lingüísticas en artículo financiero

- **Gravedad:** Media.
- **Ubicación:**
  - `src/content/finanzas/guia-interes-compuesto.mdx:62`: «el siguiente periodo **generates** intereses» (palabra inglesa en texto español).
  - `src/content/finanzas/guia-interes-compuesto.mdx:23` y `:73`, y `.en.mdx:23`: «**Monta** final» (debe ser «Monto final»).
- **Impacto:** error lingüístico visible en contenido YMYL; el plan pide artículos sin errores de lenguaje.
- **Solución recomendada:** corregir las tres cadenas en ambos idiomas sin alterar el resto del artículo.
- **Cambios realizados:** ninguno durante la inspección.

### P4 — Textos legales describen GA4/AdSense como activos cuando no lo están

- **Gravedad:** Media.
- **Ubicación:** `src/pages/privacy-policy.astro:34-38` («Utilizamos Google Analytics», «Mostramos anuncios a través de Google AdSense»); `src/pages/en/privacy-policy.astro:31-35` (equivalente en inglés).
- **Impacto:** contradicción con `SITE.analyticsId: null` y `SITE.adsClient: 'ca-pub-XXXX'` (`src/data/site.js:8-9`). El plan prohíbe afirmar hechos no ciertos y exige información legal veraz.
- **Solución recomendada:** redactar en condicional («si se activa…» / «cuando se active…») manteniendo la estructura legal y sin inventar datos del titular.
- **Cambios realizados:** ninguno durante la inspección.

### P5 — Marcas publicitarias de prueba y slots ficticios en el HTML

- **Gravedad:** Media.
- **Ubicación:** `src/components/AdSlot.astro:13-21` (`<ins class="adsbygoogle" data-adtest="on">` con `data-ad-client="ca-pub-XXXX"` y slots `1111111111`…`5555555555`); `public/ads.txt:1` (`pub-XXXXXXXXXXXXXXXX`); `src/data/site.js:8,12-18`.
- **Impacto:** aunque el cargador de AdSense está bloqueado (`CookieConsent.astro:137` comprueba `XXXX`), el HTML publica etiquetas de anuncio de prueba. El plan pide «preparar ubicaciones futuras sin introducir anuncios falsos» y «no añadir publicidad hasta que esté aprobada y configurada».
- **Solución recomendada:** renderizar el `<ins>` solo cuando existan client y slot reales; si no, dejar un marcador neutral. Convertir `ads.txt` en plantilla comentada hasta tener el publisher real.
- **Cambios realizados:** ninguno durante la inspección.

### P6 — `robots.txt` apunta a `sitemap-0.xml` en lugar del índice

- **Gravedad:** Baja.
- **Ubicación:** `public/robots.txt:13` → `Sitemap: https://solvya.pages.dev/sitemap-0.xml`.
- **Impacto:** funciona hoy (hay un único archivo), pero la documentación de `@astrojs/sitemap` recomienda señalar `sitemap-index.xml`; si el sitemap se divide en varios archivos, solo se informaría del primero. Además, la URL está codificada a mano.
- **Solución recomendada:** generar `robots.txt` desde un endpoint que use el `site` de la configuración y apunte a `sitemap-index.xml`.
- **Cambios realizados:** ninguno durante la inspección.

### P7 — Dominio base no completamente centralizado

- **Gravedad:** Baja.
- **Ubicación:** `astro.config.mjs:189` (`site`), `src/data/site.js:4` (`url`), `public/robots.txt:13`, `src/components/tools/QRGenerator.astro:9` (valor por defecto `https://solvya.pages.dev`), y los propios `.md` del repositorio.
- **Impacto:** en una futura migración a dominio propio habría que tocar varios sitios. canonical, OG y JSON-LD ya usan `SITE.url`, pero no hay una única fuente compartida con la configuración de Astro.
- **Solución recomendada:** definir la URL base en un único módulo importable desde `astro.config.mjs` y `site.js`; usar `SITE.url` en el valor por defecto del QR; generar `robots.txt` dinámicamente.
- **Cambios realizados:** ninguno durante la inspección.

### P8 — Falta `<link rel="sitemap">` en el `<head>`

- **Gravedad:** Baja.
- **Ubicación:** `src/layouts/BaseLayout.astro:73-128` (hay RSS en `:128`, pero no enlace al sitemap).
- **Impacto:** no impide la indexación (robots.txt ya lo declara), pero dificulta el descubrimiento y es una recomendación oficial de Astro.
- **Solución recomendada:** añadir `<link rel="sitemap" href={`${SITE.url}/sitemap-index.xml`} />`.
- **Cambios realizados:** ninguno durante la inspección.

### P9 — Sin medición de Core Web Vitals ni auditoría de accesibilidad documentada

- **Gravedad:** Media.
- **Ubicación:** no hay evidencia en el repositorio. `ESTADO_PROYECTO.md:14` registra un smoke test de 82/82 que comprueba carga, títulos, widget y ausencia de errores JS, pero **no** LCP/INP/CLS ni accesibilidad completa.
- **Impacto:** el plan exige revisar diseño móvil, contraste, teclado y CWV. No se puede afirmar que esté verificado.
- **Solución recomendada:** documentar el alcance real de las pruebas en el informe final y señalar qué requiere medición en navegador/herramienta externa. No introducir dependencias nuevas sin necesidad.
- **Cambios realizados:** ninguno durante la inspección.

### P10 — Documentación operativa desactualizada

- **Gravedad:** Baja.
- **Ubicación:** `ESTADO_PROYECTO.md:19` afirma que producción «servía sitemap antiguo (181 URLs)» y que «hace falta redesplegar».
- **Impacto:** comprobado en vivo el 2026-12-15: `https://solvya.pages.dev/sitemap-0.xml` contiene **196 URLs**, igual que el build local. El enunciado ya no es cierto.
- **Solución recomendada:** actualizar el estado documental para reflejar que el despliegue está alineado con el build local.
- **Cambios realizados:** ninguno durante la inspección.

### P11 — Posible canibalización entre artículos relacionados

- **Gravedad:** Media.
- **Ubicación:** pares con intención cercana (no idéntica):
  - `generadores/generador-codigos-qr` ↔ `generadores/que-es-un-codigo-qr`
  - `generadores/generador-passwords-seguros` ↔ `generadores/como-crear-contrasenas-seguras`
  - `conversores/hex-rgb-hsl-cmyk` ↔ `conversores/codigos-color-hex-rgb-hsl`
  - `salud/macronutrientes-perder-peso` ↔ `salud/macros-calculator`
- **Impacto:** no son duplicados (títulos y descripciones son únicos y la intención difiere: herramienta vs. información), pero conviene registrar la diferenciación para que varias páginas no compitan por la misma consulta.
- **Solución recomendada:** documentar keyword principal, intención y diferenciación de cada artículo en `SEO_KEYWORD_MAP.md`. No fusionar ni eliminar páginas sin justificación.
- **Cambios realizados:** ninguno durante la inspección.

### P12 — Indexación real no verificable desde el repositorio

- **Gravedad:** Informativa / intervención externa.
- **Ubicación:** Google Search Console. Existe el archivo de verificación `public/google934a8f7ee2c73c9a.html`.
- **Impacto:** el plan prohíbe afirmar que una página está indexada sin comprobarlo en Search Console. Se han revisado todas las señales técnicas, pero el estado de indexación y las razones de cobertura solo se pueden consultar allí.
- **Solución recomendada:** revisar en GSC: Informes de cobertura, «Páginas excluidas», inspección de URL de varias páginas interiores y envío del sitemap `https://solvya.pages.dev/sitemap-index.xml`. No modificar la propiedad actual.
- **Cambios realizados:** ninguno; requiere intervención externa.

---

## 2. Lo que NO se ha encontrado (comprobaciones negativas)

- No hay bloqueos en `robots.txt` para CSS/JS.
- No hay títulos ni meta descripciones duplicadas entre las 41 herramientas ni entre los 47 artículos.
- No hay valores sin resolver (`{0}`, `undefined`, `null`, `NaN`) en el HTML inicial comprobado.
- No hay errores de compilación (`build.log` / estado del proyecto) ni fallos en los 193 tests unitarios.
- No hay dependencias innecesarias añadidas: `package.json` solo contiene MDX, sitemap, Astro y `qrcode-generator`.
- No hay anuncios reales ni GA4 activo: nada que aprobar o desactivar por ahora.

---

## 3. Problemas que requieren intervención externa

1. **Google Search Console:** verificar cobertura real de páginas interiores y motivos de exclusión (P12).
2. **Identidad legal:** no hay datos del titular (nombre/NIF/domicilio). El plan prohíbe inventarlos; deben aportarlos ellos antes de cualquier comercialización (ver `AUDITORIA_LEGAL.md`).
3. **Google AdSense / GA4:** IDs reales y aprobación; hasta entonces los placeholders deben permanecer inertes.
4. **Revisión legal profesional:** RGPD/LOPDGDD/LSSI antes de monetizar.
5. **Medición CWV y accesibilidad completa:** requiere herramientas de navegador no disponibles en este repositorio (P9).
6. **Dominio propio:** no se migra; solo se prepara la configuración (Fase 9).

---

## 4. Cambios realizados en la Fase 0

| Archivo | Cambio |
|---|---|
| `SEO_AUDIT.md` | Creado con el diagnóstico completo. |
| Resto del repositorio | **Ninguno.** |

La implementación de las soluciones recomendadas se realizará en las fases 1 a 9, con cambios pequeños y verificables, y se documentará en `SEO_FINAL_REPORT.md`.
