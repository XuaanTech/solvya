# Auditoría legal — Solvya

> **Documento generado por IA tras una revisión técnica del código. NO es asesoramiento legal.**
> **No soy abogado.** Este informe separa **hechos verificados en el código** de **riesgos/huecos**, pero la confirmación de cumplimiento requiere revisión por un profesional legal cualificado.
>
> **Fecha del análisis:** 3 de diciembre de 2026 · **Actualizado:** 18 de diciembre de 2026 (ver §0b y §0c) · **Web:** Solvya (Astro 7 + Cloudflare Pages, sitio estático sin backend)
> **URL de prueba:** `https://solvya.pages.dev` (dominio `.pages.dev`, proyecto personal sin ánimo de lucro, sin AdSense real, GA4 con ID real pero **solo con consentimiento** —ver §0c—, sin vínculos contractuales con usuarios, **no hay por ahora problema legal demostrable**, pero esto **no** equivale a "imposible demandar").
>
> **Marcadores:** ✅ implementado y verificado · 🟡 implementado parcial / con matices · ❌ pendiente / no implementado · 💡 recomendación (no obligación automática).

---

## 0. Resumen ejecutivo (veredicto)

- **Como sitio estático sin backend, sin recopilar datos personales propios, sin publicidad ni monetización, sin contenido de terceros copiado ni engaños, la exposición legal hoy es mínima.** GA4 tiene un ID real en producción pero **solo trata datos con consentimiento** (§0c); sin consentimiento no se envía nada.
- Ya existe base seria de cumplimiento: **RGPD**, **cookies/ePrivacy**, **LSSI-CE**, **aviso legal**, **términos**, **disclaimers**, **no asesoramiento profesional**, **no garantía de exactitud**, **propiedad intelectual**, **contacto**, **transparencia**.
- **Lo más importante que falta** (no urgente hoy, crítico antes de comercializar): **identificación legal completa** (nombre, domicilio, NIF/CIF, email), **decidir no-lucro vs comercial**, **alinear aviso legal + privacidad + AdSense**, y **activar AdSense bien** (IDs reales + `ads.txt` + revisión de políticas + contenido YMYL + LSSI comercial + RGPD).
- **No es culpa del código**; son **decisiones/contenido legal** que requieren **datos tuyos reales** + **abogado**. No inventaré nombre/CIF/domicilio ni contenido legal.
- **Estado del despliegue (15-12-2026):** producción alineada con el build local (196 URLs, sitemap y buscador verificados) y cambios publicados en GitHub. Ya no hay desfase de 15 URLs.

---

## 0b. Actualización 15 de diciembre de 2026 (correcciones aplicadas)

> Esta sección tiene prioridad sobre las observaciones antiguas de este documento cuando entren en conflicto. Los cambios son técnicos y editoriales; **no sustituyen la revisión de un abogado**.

**Corregido y verificado:**

- ✅ Privacidad ES/EN ya no afirma que AdSense está activo: indica que hoy está inactivo y que solo se cargaría con consentimiento e identificador real. **GA4:** el código solo carga con consentimiento; ver nota 18-12-2026 sobre el ID real en producción (§0c).
- ✅ Privacidad ES/EN: «tres preferencias» → **dos** (tema y consentimiento); se eliminó la referencia a `idioma` como dato almacenado.
- ✅ `about.astro`: «equipo independiente» → «proyecto personal y sin ánimo de lucro», coherente con aviso legal y privacidad.
- ✅ Banner de cookies: **sin atributo `checked` inicial**; el estado real lo aplica JS (denegado por defecto).
- ✅ Añadida **política de cookies separada** (`/cookie-policy/` y `/en/cookie-policy/`), enlazada desde el pie y desde el banner.
- ✅ Formulario de contacto ES/EN: añadida finalidad, base jurídica, conservación destinatario y aviso de que `mailto:` requiere cliente de correo.
- ✅ Términos ES/EN: añadidos **ley aplicable y jurisdicción**, cláusula **«tal cual / sin garantías»** y **severabilidad**.
- ✅ Privacidad ES/EN: añadido **Cloudflare** como proveedor de hosting/CDN con enlace a su política y DPA, además de Google.
- ✅ `LICENSE` propio: **todos los derechos reservados** para el contenido original; dependencias bajo sus licencias. Aclara que los emojis son puntos Unicode renderizados por el sistema del visitante, no arte incluido.
- ✅ **Sin publicidad falsa**: `AdSlot` solo genera `<ins adsbygoogle>` con client y slot reales; `ads.txt` es plantilla comentada. AdSense sigue inactivo (`ca-pub-XXXX`). GA4: ver §0c.
- ✅ Divisas: la interfaz muestra **fecha de actualización** y la nota de tasas orientativas ahora advierte expresamente **no usarlas para operaciones bancarias reales**.
- ✅ Inflación: nota visible de que las tasas predefinidas son **medias de referencia** de organismos públicos, no datos oficiales año por año, y que el resultado no sirve para decisiones financieras/fiscales.
- ✅ Erratas de contenido financiero corregidas; fechas de revisión (`updated`) añadidas a los 18 artículos de salud/finanzas.

**Sigue pendiente (requiere tus datos o profesional, NO inventado):**

- ❌ **Identificación legal completa** (nombre/titular, domicilio, NIF/CIF, email de contacto legal). El sitio sigue siendo un proyecto personal sin ánimo de lucro; **antes de activar AdSense o cualquier actividad comercial** hay que publicarla (art. 10 LSSI) y actualizar aviso legal + privacidad.
- ❌ **Decisión formal no-lucro vs comercial** y revisión por abogado de todos los textos.
- ❌ **DPA** de Cloudflare y Google; verificar transferencias internacionales.
- ❌ Revisión de exactitud YMYL por profesional sanitario y asesor fiscal (IVA 2026, salud, préstamos, inflación).
- ❌ Auditoría **WCAG / EU Accessibility Act** formal; revisión de accesibilidad con navegador.
- 🟡 Confirmar con el profesional el **DPA de Google Analytics** y las transferencias (GA4 sí tiene ID real en producción; ver §0c). `PUBLIC_ADSENSE_CLIENT` sigue inerte (`ca-pub-XXXX`).

- ✅ **Hallazgo 16-12-2026 y corregido en los textos:** el HTML servido por Cloudflare Pages incluye el beacon de **Cloudflare Web Analytics** (`static.cloudflareinsights.com/beacon.min.js`), que no aparece en `dist/` local porque lo inyecta la plataforma en el edge. Es cookieless y agregado, pero estaba omitido. Ahora se declara en privacidad y en la política de cookies ES/EN, con la opción de desactivarlo en el panel de Cloudflare Pages.

**Sobre los emojis:** su uso como iconos decorativos (categorías, avisos ⚠️/ℹ️, banner 🍪) es de riesgo muy bajo. Son puntos de código Unicode estándar y los dibuja el sistema del visitante; no se distribuye arte de terceros ni se usan como marca. No hay licencia que cumplir por ese uso.

---

## 0c. Actualización 18 de diciembre de 2026 — GA4 real en producción

> Sección de prioridad máxima: corrige las afirmaciones anteriores de este documento que decían «GA4 inactivo / sin ID». Verificado visitando el HTML servido en `https://solvya.pages.dev`.

**Hecho verificado:**
- ✅ El HTML servido por Cloudflare Pages incluye un **identificador real de Google Analytics 4** (`G-T4CFSQL158`) inyectado desde la variable de entorno `PUBLIC_GA4_ID` de Cloudflare. Las afirmaciones anteriores («`analyticsId: null`», «sin GA4 activo», «no se puede verificar el panel») **quedan corregidas**.
- ✅ **No se envían datos a Google sin consentimiento**: el snippet de `gtag` se ejecuta antes que cualquier script y registra `consent default` con `analytics_storage: denied` (o `granted` solo si hay decisión previa guardada). El script `googletagmanager.com/gtag/js?id=...` **solo se inyecta** desde `loadGA()` cuando `consent.analytics === true`.
- ✅ Salvaguardas activas: `ads_data_redaction: true`, `url_passthrough: true`, `anonymize_ip: true` y `wait_for_update: 500`.
- ✅ **AdSense continúa inerte**: `adsClient = "ca-pub-XXXX"` en producción; sin anuncios reales ni `<ins adsbygoogle>` con cliente válido.
- ✅ No se han encontrado secretos, API keys ni datos personales de usuarios en el HTML; el único dato personal visible es el email de contacto público (declarado).

**Implicación legal (para la consulta profesional):**
- 🟡 GA4 **sí puede tratar datos personales** (IP anonimizada, páginas, tiempo, origen, dispositivo) **cuando el visitante acepta**. La base jurídica es consentimiento (art. 6.1.a RGPD), documentada en privacidad ES/EN.
- 🟡 Confirma con el abogado/asesor: **DPA de Google Analytics**, **`ads.txt`** (solo al activar AdSense) y si el uso de analítica conlleva alguna obligación adicional en tu situación (no-lucro vs comercial).
- 🟡 Si se decide desactivar GA4 temporalmente, basta con eliminar/vaciar `PUBLIC_GA4_ID` en Cloudflare Pages y redesplegar (el código ya soporta `null`).

---

## 1. Contexto actual verificado

- **Tecnología:** Astro 7, salida estática, `dist/`, **sin backend propio**, **sin base de datos**, **sin servidor de aplicaciones**, **sin API propia**. Hosting **Cloudflare Pages**.
- **Proyecto personal sin ánimo de lucro**, declarado de forma coherente en aviso legal, privacidad y `about.astro` (corregido el 15-12-2026). 
- **Sin AdSense real**: `SITE.adsClient = 'ca-pub-XXXX'` (o `PUBLIC_ADSENSE_CLIENT` si se setea), slots dummy `1111111111…`, `public/ads.txt` con `pub-XXXXXXXXXXXXXXXX`. **El código no carga ningún anuncio** (`loadAdSense()` bloquea `XXXX`, exige consentimiento `ads`, `AdSlot` queda vacío).
- **Google Analytics 4 (ID real en producción)**: `SITE.analyticsId = PUBLIC_GA4_ID || null`; en Cloudflare Pages la variable está configurada con un ID real (ver §0c). GA4 **no se carga** sin consentimiento `analytics` (Consent Mode v2 `denied` por defecto). Sí trataría datos (IP anonimizada, páginas, etc.) si el visitante acepta.
- **Sin cobros, sin cuentas, sin registros, sin pagos, sin contenido generado por usuarios, sin comentarios, sin newsletter.**
- **Sin tracking propio antes de consentimiento**, sin pixels propios, sin `sendBeacon` propio, sin `sessionStorage`, sin contenido de terceros, sin `target=_blank` sin `noopener`. **Matiz verificado el 16-12-2026:** Cloudflare Pages inyecta por su cuenta `static.cloudflareinsights.com/beacon.min.js` (Cloudflare Web Analytics, sin cookies) en el HTML servido; está declarado en privacidad y política de cookies. No depende de nuestro banner.
- **Canonical/sitemap/robots** permiten indexar; `robots.txt` `Allow: /`, sitemap, `index, follow`. El sitio es **público e indexable**, aunque sea "de pruebas". (Ver §9.)

---

## 2. Privacidad y protección de datos (RGPD / GDPR)

### Base legal y principio

- **Aviso verificado:** el RGPD **no se apaga por no tener ánimo de lucro**; aplica a cualquier tratamiento de datos personales. Excepción de **actividad exclusivamente personal/familiar sin conexión profesional** (art. 2(2)(c)), pero un **sitio público** no encaja plenamente.
- **Principio de minimización:** tu web está muy bien posicionada — **no tratas datos que no necesitas**.
- **No hay obligación de DPO** a esta escala (no se ha verificado ninguno; no es requisito en tu caso típico).

### 2.1 Implementado ✅ / 🟡

| Requisito | Estado | Evidencia |
|---|---|---|
| Política de privacidad | ✅ | `privacy-policy.astro` + `en/privacy-policy.astro` |
| Responsable del tratamiento | 🟡 | Declara "proyecto personal sin ánimo de lucro" + email; **sin datos completos** (ver §10). |
| Finalidades del tratamiento | ✅ | Funcionamiento local, contacto, GA4, AdSense |
| Base jurídica | ✅ | art. 6.1.a (consentimiento) + art. 6.1.f (interés legítimo para preferencias necesarias) |
| Qué datos se tratan | ✅ | LocalStorage (2 prefs); GA4 anonimizado; AdSense; contacto; **nada de calculadoras** |
| Minimización / procesamiento local | ✅ | Herramientas 100 % en navegador; sin envío de cifras |
| **No** se recopilan datos de salud/financieros | ✅ | Las cifras no salen del navegador; sin registros |
| Conservación | ✅ | Preferencias hasta borrar; GA `_ga` hasta 14 meses (o revocar); AdSense variable; contacto → tu correo |
| Destinatarios | ✅ | Lista **Google** y **Cloudflare** (hosting/CDN), con enlaces a sus políticas |
| Transferencias internacionales | ✅ | Google EE. UU. con **Data Privacy Framework UE–EE. UU.** + **cláusulas contractuales tipo**; enlaza políticas Google |
| Derechos del interesado | ✅ | Acceso, rectificación, supresión, oposición, limitación, portabilidad |
| Reclamación ante autoridad | 🟡 | **AEPD** (ES); la versión EN también cita AEPD; recomendar autoridad del país del usuario |
| Contacto para privacidad | ✅ | `mailto:` email |
| Cambios + fecha de revisión | ✅ | §8 + fecha (última revisión 16/09/2026) |
| Contacto sin servidor | ✅ | `mailto:`, "no se almacenan ni transmiten a nuestros servidores", enlace a privacidad |
| Consentimiento explícito (tracking) | ✅ | Consent Mode v2 + banner; nada no esencial antes de aceptar |

### 2.2 Pendiente ❌ / 🟡

- **Identificación completa del responsable** (nombre completo, domicilio, NIF/CIF, email). El propio sitio lo promete antes de comercial. **RGPD + LSSI lo exigen cuando apliquen.**
- ~~**Cloudflare como encargado**: no listado~~ → **corregido**: privacidad ES/EN lista Cloudflare como proveedor de hosting/CDN y enlaza su política. Sigue pendiente verificar/adjuntar su **DPA** (estándar del proveedor).
- **Google como encargado**: confirmar **contrato de tratamiento** con Google (Analytics/AdSense) al activarlos; revisar restricciones AdSense.
- **Formulario de contacto**: añadir **finalidad + conservación** de los mensajes; nota de privacidad **en el propio formulario**; considerar **email institucional** en vez de Gmail personal; confirmar fiabilidad `mailto`.
- ~~**Precisión interna**: "tres preferencias"~~ → **corregido**: la privacidad indica ahora **dos** (tema y consentimiento). El código inerte `solvya-lang` no se escribe.
- ~~**Privacidad dice AdSense activo**~~ → **corregido**: la privacidad indica que AdSense está inactivo hoy y solo se cargaría con consentimiento e identificador real. GA4: ver §0c (ID real en producción, solo carga con consentimiento).
- **Reclamación**: autoridad de control del país del usuario (no solo AEPD).
- **No se verifica** contrato de tratamiento con Cloudflare ni aceptación de términos de Google al activar tracking.

---

## 3. Cookies, almacenamiento local y ePrivacy

### 3.1 Implementado ✅

| Requisito | Estado | Evidencia |
|---|---|---|
| Banner de cookies | ✅ | `CookieConsent.astro`, `role="dialog"`, se muestra sin decisión previa |
| **Aceptar todas** | ✅ | `#cc-accept` → `applyConsent({analytics:true,ads:true})` |
| **Rechazar todas** | ✅ | `#cc-reject` / `#cc-modal-reject` → `removeTracking()`; **misma relevancia que aceptar**; no oculto |
| **Personalizar** | ✅ | `#cc-customize`; categorías necesarias / análisis / publicidad |
| **Revocar** | ✅ | Pie "Ajustes de cookies" → `openCookieSettings`; reabre modal; revertir consentimiento |
| **Por defecto denied** | ✅ | Consent Mode v2 `*_denied`; `ads_data_redaction`, `url_passthrough`; `adsbygoogle` stub sin consentimiento ads |
| **Nada no esencial antes de consentir** | ✅ | `loadGA`/`loadAdSense` solo tras consentimiento + IDs reales |
| Consentimiento **no pre-marcado** | ✅ | **Corregido**: no hay `checked` inicial en el HTML; `openModal()` aplica el estado real (denegado por defecto) y sin JS no se carga tracking. |
| Rechazar igual de fácil que aceptar | ✅ | Botones equivalentes |
| Transparencia + enlace privacidad | ✅ | Describe categorías + enlace |
| Política de cookies | ✅ | Página separada `/cookie-policy/` + `/en/cookie-policy/`, enlazada desde el pie y el banner; además del resumen en privacidad |
| Almacenamiento estrictamente necesario | ✅ | `theme`, `solvya-cookie-consent`, `solvya-lang`(inerte); **no se envía**; no requiere consentimiento |
| `_ga*` limpiadas al revocar | ✅ | `removeTracking()` |
| `anonymize_ip` (GA4) | ✅ | `anonymize_ip: true` |
| Sin cookies de terceros hoy | ✅ | Nada no esencial se carga |
| No consentimiento obligatorio hoy | ✅ | Si no se instala nada no esencial, no se exige; **tu banner va más allá** |

### 3.2 Almacenamiento verificado

- `localStorage` únicamente: **`theme`**, **`solvya-cookie-consent`**, y código inerte `solvya-lang`. Nada se transmite. No se usa `sessionStorage`.
- `consent` guarda `{analytics, ads}` + por defecto denegado. Persiste hasta borrar / revocar.
- Sin cookies propias de servidor (no hay backend). Sin `Set-Cookie` propio.

### 3.3 Pendiente ❌ / 🟡

- ~~Quitar atributo `checked` inicial~~ → **corregido**.
- ~~Página de **política de cookies** separada~~ → **corregida** (`/cookie-policy/` y `/en/cookie-policy/`).
- Precisar lista exacta de almacenamiento (**2** vs "3"). 
- Revisión final contra **guías AEPD de cookies** + **Consent Mode v2** al activar GA4/AdSense.
- `PUBLIC_GA4_ID` sí está seteada en Cloudflare (§0c): revisar DPA/transferencias con Google. `PUBLIC_ADSENSE_CLIENT` no está seteada.

---

## 4. Publicidad — Google AdSense (y análisis GA4)

### 4.1 Estado hoy ✅ / 🟡

- **AdSense NO está activo**: `ca-pub-XXXX`, slots dummy, `ads.txt` placeholder, no se inyecta script, `<ins>` vacío. **No se sirve publicidad** → **no hay aún obligaciones AdSense ni publicidad comercial.**
- **`AdSlot.astro`** (actualizado 15-12-2026): espacio **inerte** sin anuncio real; solo genera `<ins adsbygoogle>` si existen client y slot reales. No se sirve publicidad etiquetada de prueba.
- **`public/ads.txt`** presente (placeholder).
- **GA4** con ID real en producción + Consent Mode v2 + `anonymize_ip`; **solo carga con consentimiento** (ver §0c). AdSense inactivo.
- **Consentimiento de publicidad separado** (`ads`) + `ad_user_data` + `ad_personalization`; `ads_data_redaction`.
- Privacidad explica AdSense + GA4 + Google como encargado + transferencias + cookies + revocación + enlaces Google (`policies.google.com`, `adssettings.google.com`).
- Aviso legal: **no comercial** + promete identificación si pasa a comercial. 
- Contenido educativo/orientativo + disclaimers (salud/YMYL especialmente sensible para AdSense).

### 4.2 Pendiente para activar AdSense correctamente ❌

1. **IDs reales**: `PUBLIC_ADSENSE_CLIENT`/`SITE.adsClient = ca-pub-XXXXXXXXXXXXXXXX`, slots reales `SITE.adSlots`.
2. **`ads.txt` real**: `google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0` → tu `pub-` real. *(Bug de doc: `PLAN_DE_ACCIÓN` dice `adClient`, el código usa `adsClient`.)*
3. **Solicitud y aprobación AdSense** + cumplir **políticas de Google AdSense**.
4. **Categorías restringidas**: salud/médico, contenido YMYL, etc. Revisar si tus calculadoras/artículos sanitarios + financieros están permitidos / con restricciones.
5. **Contenido original y suficiente**, navegación clara, **sin publicidad engañosa**, respetar límites de publicidad intrusiva; **no** requerir click; política de cookies + privacidad + **contacto**.
6. **Consent Mode v2** correcto (ya hay estructura) + `ads.txt`.
7. **LSSI-CE comercial**: AdSense → **actividad comercial** → **identificación completa art. 10** + revisar aviso.
8. **RGPD**: Google encargado + transferencias + consentimiento `ads` + privacidad actualizada; **no** tracking sin consentimiento.
9. ~~**Alinear texto**: aviso ("no comercial") vs privacidad ("mostramos AdSense")~~ → **corregido** (privacidad dice que AdSense hoy está inactivo y que se activaría solo con consentimiento; GA4 ver §0c). 
10. Revisar **ePrivacy** para publicidad + conservación de cookies AdSense.

---

## 5. LSSI-CE (España, comercio electrónico / servicios de la sociedad de la información)

### 5.1 Implementado ✅ / 🟡

- **Aviso legal** (`disclaimer.astro` + EN).
- **Medio de contacto** (formulario + `mailto:` + email `xuaninformatica@gmail.com` + footer).
- **Identificación** parcial + **no comercial** + **promesa** de completar ID si pasa a comercial + contacto.
- **Condiciones de uso** (`terms.astro` + EN).
- **Política de privacidad** + **cookies**.
- **Propiedad intelectual** básica.
- **No spam**, no engaño, enlaces externos transparentes, no responsabilidad por terceros.
- Sitio informativo sin venta → **probablemente no aplica art. 10 comercial hoy**. *(Autoevaluación; confirmar con abogado.)*

### 5.2 Pendiente ❌ / 🟡

- **Identificación completa** si hay **actividad comercial/onerosa** (incl. **AdSense**): nombre, domicilio, NIF/CIF, email; y sociedad si la hubiera. *(Cumplir antes de activar.)*
- **Decidir y unificar** "sin ánimo de lucro/no comercial" vs "preparado para publicidad AdSense". 
- ~~**Ley aplicable / jurisdicción** en términos~~ → **añadido** (con «tal cual / sin garantías» y severabilidad; confirmar con abogado).
- ~~**Política de cookies** separada~~ → **añadida**.
- Verificación de **propiedad intelectual** de todo contenido. 
- **RSS/contenido reutilizado**: tu RSS no es restricción; no se sabe qué hagan terceros. 
- Email personal Gmail como contacto legal → considerar institucional. 
- Revisión legal formal. 

---

## 6. Contenido: responsabilidad, exactitud, YMYL, disclaimers

### 6.1 Implementado ✅

- **No asesoramiento profesional**: sanitario, financiero, legal, técnico. 
- **Salud** (`toolDisclaimer.health`): orientativo; no sustituye diagnóstico ni profesional sanitario.
- **Finanzas** (`toolDisclaimer.finance`): estimaciones; consulta asesor; tasas orientativas.
- **Seguridad** (`toolDisclaimer.security`): procesamiento local.
- **General** + **`articleDisclaimer`** por artículo + `ArticleDisclaimer`.
- **No garantía de exactitud**; puede haber errores/omisiones; tasas/fórmulas/estándares pueden cambiar; verificar con profesional. (`disclaimer.astro` §2-4; aviso `articleDisclaimer`.)
- **No responsabilidad** por decisiones basadas en resultados. 
- **Sin garantía de exactitud + sin responsabilidad** (secciones 2-4 del aviso legal) + `resultados orientativos`. La cláusula «tal cual / sin garantías y sin garantía de disponibilidad» se añadió a los términos el 15-12-2026 (sección 8).
- **Contenido educativo/divulgativo** + fuentes públicas (OMS, ISO, NIST, ECB, INE, BCE, BLS, ONS…). 
- **Salud**: fórmulas estándar (OMS IMC, Mifflin-St Jeor, Karvonen, Naegele…) + disclaimers; **embarazo/ovulación** no son diagnóstico; **no reemplaza ginecólogo**.
- **Finanzas**: orientativo; no recomendación; **IVA España** marcado; **"no asesoramiento fiscal"** vía disclaimer general; hipoteca sin comisiones/seguros especificado; interés simple/compuesto notas.
- **JWT generador**: "para desarrollo y pruebas", no producción. **MD5**: checksum, no se afirma seguridad criptográfica. **Contraseñas/UUID**: Web Crypto local. **QR/Code39**: local. **Conversión numérica** determinista.
- **No se presenta como profesional/oficial**. 

### 6.2 Pendiente ❌ / 🟡 (reducen riesgo pero no lo eliminan)

- **Exactitud real no verificable por mí.** Disclaimers **mitigan**, no curan. Revisar especialmente:
  - **Guía IVA España 2026 + Calculadora IVA** (tipos 21/10/4 %, cambios legales, vigencia) con **asesor fiscal**.
  - **Contenido sanitario** con **profesional médico/sanitario**; cumplir políticas **YMYL** de Google; embarazo/salud especialmente sensible.
  - **Finanzas** (hipoteca, interés, inflación, divisas) con **asesor financiero**; 
  - **Divisas estáticas** `exchange-rates.js` (`LAST_UPDATED=2026-09-01`, base EUR, "orientativas"; muestra "Actualizado"; **hoy 2026-12-03 ~3 meses**; no para transacciones reales) → **actualizar periódicamente + mostrar fuente**; no se puede usar para transacciones. 
  - **Inflación** (INE/BCE/BLS/ONS): verificar **origen + fecha** de datos + metodología. 
  - **"Tasas de referencia orientativas"** + disclaimer; añadir **no usar para transacciones**. 
- **`about.astro`**: dice fuentes OMS/ISO/NIST y "verificable"; confirmar que todo dato tenga fuente/fecha. 
- ~~**Términos**: reforzar "tal cual / sin garantías"~~ → **añadido** (sección 8). 
- **Propiedad intelectual del output generado** (QR, barcode, hashes, conversiones, JWT…): normalmente output no es contenido protegido de la web; **input del usuario** no se toca; el usuario responde de su input (esp. contraseñas/JWT/datos sensibles; aunque nada sale del navegador). 
- **Datos sensibles**: aunque se procesan localmente, conviene advertir no introducir datos sensibles (salud, etc.) en herramientas online; **todo local** mitiga. 
- **Accesibilidad** no es contenido legal pero relacionada; ver §9. 

---

## 7. Propiedad intelectual / copyright

### 7.1 Implementado ✅

- **Contenido original** propio (artículos, diseño, código, logo/favicon). 
- **Puedes compartir artículos citando la fuente**. 
- **Sin contenido de terceros copiado** (no scraping; no imágenes externas; no fuentes externas). 
- **Sin afiliación falsa** con Google/OMS/etc. 
- **Herramientas de código abierto** bajo sus respectivas licencias (p. ej. `qrcode-generator` MIT; `pdfkit` **sin uso**); `package.json`/`package-lock`. 
- **No se incluye código con licencia incompatible** detectado. 
- **Output generado por el usuario** no es contenido copiado de la web. 
- **RSS** expone contenido propio; no restringe reutilización explícitamente (no hay cláusula de prohibición total; "puedes compartir citando"). 

### 7.2 Pendiente 🟡

- ~~Revisar **licencia del propio proyecto**~~ → **añadido `LICENSE`** (todos los derechos reservados; dependencias bajo sus licencias). 
- Revisar **licencia de imágenes/iconos/emoji** si en el futuro se añaden recursos externos. 
- Confirmar fuente de **contenido factual** (IVA, salud…). 
- Posible cláusula anti-scraping (ya hay "no bots que sobrecarguen" en términos). 

---

## 8. Contacto

### 8.1 Implementado ✅ / 🟡

- **`contact.astro` + `en/contact.astro`** + email `xuaninformatica@gmail.com` en pie + aviso + privacidad. 
- Formulario `mailto:` (`name/email/message` o `Nombre/Email/Mensaje`; EN `Name/Email/Message`); `enctype=text/plain`; `method=post` a `mailto:`. 
- **No almacena ni transmite a tu servidor**; usa **tu propio correo**; nota honesta + enlace a privacidad. 
- Privacidad §B documenta contacto. 
- GDPR contacto + derechos contacto. 

### 8.2 Pendiente 🟡 / ❌

- Fiabilidad `mailto:`: **sin cliente de correo no se envía nada**; no hay confirmación. Email directo en pie mitiga. **Considerar formulario real + nota + procesador** o al menos aclarar. 
- "Te responderemos lo antes posible": honesto pero sin garantía de plazo; no es ilegal, reforzar. 
- **Finalidad + conservación** de mensajes de contacto + nota en formulario + base jurídica. 
- **Email personal Gmail** vs **institucional** para contacto legal. 
- Nota GDPR **dentro** del formulario (hoy solo enlaza privacidad). 

---

## 9. "Cosas raras", no engaño, seguridad, accesibilidad, despliegue

### 9.1 No hay "cosas raras" (verificado) ✅

- Sin **dark patterns**, sin **consentimiento pre-marcado efectivo**, sin rechazo escondido, sin engaño. 
- Sin **seguimiento encubierto propio**, sin pixels propios, sin telemetría propia, sin venta de datos, sin compartir salvo Google con consentimiento. Cloudflare Web Analytics es inyectado por la plataforma y ya está **declarado** en privacidad y política de cookies (ver §0b). 
- Sin **contenido oculto, cloaking, keyword stuffing, spam, publicidad no etiquetada, afiliación falsa**. 
- Publicidad **etiquetada**. Sitio honesto. 
- **Sin XSS de datos del usuario** en lo revisado (`escapeHtml` en RegexTester; sin inyección de input). *(Nit cosmético/defensa en profundidad abajo.)*

### 9.2 Seguridad / no fuga ✅ / 🟡

- Sin backend, sin secretos, sin `.env` expuesto, `.env*`/`node_modules`/`dist` gitignored. 
- `target=_blank` + `rel=noopener noreferrer`. 
- Sin fuentes/CDN externos; sin imágenes de terceros. 
- `escapeHtml` para input del usuario donde se inserta en DOM. 
- **Nit (no fuga, no legal):** `search.astro` inserta datos **propios** del índice en `innerHTML` sin escapar (datos de confianza; recomendable escapar). 
- **Nit (cosmético):** `RegexTester` resalta con `escapeHtml` y luego indexa sobre string no escapado → resaltado puede descuadrarse; no es fuga. 
- **`pdfkit` sin uso**; claves duplicadas `units`/`calculate` en `site.js`. 
- ~~**Procesador hosting** Cloudflare no listado~~ → **listado** en privacidad ES/EN (ver §2); DPA por verificar. 

### 9.3 Accesibilidad (EU Accessibility Act / WCAG) 🟡

- HTML semántico, `lang`, `aria`, `role`, `label`, `alt`, focus, responsive, tema claro/oscuro, `noopener`, `skip` no verificado. **No es una auditoría WCAG 2.1/2.2 AA.** Si sales de prueba/UE, revisar. **No es fuga legal**, pero puede ser riesgo.

### 9.4 Despliegue (no legal, pero "todo correcto") 🟡 / ❌

- ~~**Producción desactualizada**~~ → **corregido**: sitemap publicado con 196 URLs, canonical/hreflang y buscador verificados; cambios publicados en GitHub el 15-12-2026.
- `.pages.dev` test vs **dominio propio**; `canonical`/sitemap vs dominio final; **301** si migras; **Google Search Console** (`google934a8f7ee2c73c9a.html` ya). **No es ilegal**, pero afecta corrección. 
- `trailingSlash` consistente. 

---

## 10. Hoja de acción (pendiente, por prioridad)

> Distingue **A) técnico seguro** (no toca texto legal; no rompe; no inventa datos) de **B) legal** (requiere tus datos + abogado).

### A) Técnico seguro — estado 16-12-2026 (no es asesoramiento legal)
1. ✅ **Redesplegar y verificar**: 196 URLs, sitemap y buscador correctos; cambios en GitHub.
2. ✅ Atributo `checked` inicial eliminado del modal de cookies.
3. ✅ Privacidad corregida: **dos** preferencias, sin referencia a `idioma` almacenado.
4. ✅ «Proyecto personal sin ánimo de lucro» uniforme en aviso, privacidad y about.
5. ✅ Aviso legal / privacidad / AdSense alineados: AdSense hoy **inactivo** y solo con consentimiento; GA4 con ID real solo carga con consentimiento (§0c).
6. ✅ Cloudflare y Google listados en privacidad. 🟡 Quedan los **DPA** por verificar.
7. 🟡 `ads.txt`/slots: plantilla **inerte** hasta que se active AdSense (no tocar ahora).
8. ✅ `search.astro` escapa los resultados; `RegexTester` usa `escapeHtml`.
9. ✅ `LICENSE` propio añadido (todos los derechos reservados).
10. ✅ Divisas: fecha visible y nota «no para operaciones bancarias reales». Inflación: nota de tasas de referencia.
11. ✅ Nota en el formulario de contacto (finalidad, base, conservación y destinatario).
12. ✅ Política de cookies separada y enlazada.
13. 🟡 `PUBLIC_GA4_ID` sí está activo en Cloudflare (§0c): confirmar DPA de Google. `PUBLIC_ADSENSE_CLIENT` sigue inerte.

### B) Legal (revisión profesional; necesitas tus datos)
1. **Identificación legal completa** + NIF/CIF + domicilio + email. 
2. **Decidir no-lucro vs comercial**; si AdSense → **LSSI comercial**. 
3. Revisar **políticas AdSense + categorías restringidas (salud/YMYL)** antes de activar. 
4. **Abogado** revise **aviso legal, privacidad, términos, cookies** + `ads.txt`. 
5. **Asesor fiscal** revise **IVA/España 2026** y contenido financiero. 
6. **Profesional sanitario** revise contenido sanitario + disclaimers. 
7. **DPAs**: Cloudflare + Google; transferencias internacionales. 
8. ✅ **Términos** con ley aplicable + jurisdicción + «tal cual/sin garantías» + severabilidad. **Confirmar con abogado** la elección de ley española.
9. 🟡 Contacto: nota y retención ya documentadas; sigue pendiente valorar **email institucional** frente a Gmail personal.
10. **Accesibilidad** formal si sales de prueba. 
11. Reevaluar **producción pública/indexable** vs prueba (`noindex`, robots, auth). 

---

## 11. Anexo técnico verificado

### 11.1 Datos tratados / no tratados

- ✅ **No** se envían datos de calculadoras. 
- ✅ **No** se recopilan datos sanitarios/financieros. 
- ✅ **No** hay cuentas/registros/pagos/UGC. 
- ✅ **No** hay backend propio/DB. 
- 🟡 Hosting **Cloudflare** recibe conexión (IP/logs) como servicio. 
- 🟡 **Google GA4** (ID real en producción; solo trata datos con consentimiento; ver §0c) / **AdSense** (inactivo). 
- 🟡 Contacto `mailto`: datos del usuario → **tu** correo (no servidor web). 

### 11.2 LocalStorage

| Clave | Valor | Esencial | Se envía |
|---|---|---|---|
| `theme` | `dark`/`light` | sí | no |
| `solvya-cookie-consent` | `{analytics,ads}` | sí | no |
| `solvya-lang` | `es`/`en` | (código inerte; no se escribe) | no |

### 11.3 Terceros cargados (y cuándo)

- **Google Tag Manager / gtag GA4** `googletagmanager.com/gtag/js` → solo `analytics` + `PUBLIC_GA4_ID`. `anonymize_ip`. 
- **Google AdSense** `pagead2.googlesyndication.com/...adsbygoogle.js` → solo `ads` + cliente real no-`XXXX`. 
- **Cloudflare Pages** hosting/CDN. 
- *(Sin* Google Fonts, sin CDN propio, sin trackers adicionales.*)

### 11.4 Legales presentes en el sitio

- `/privacy-policy/` + `/en/privacy-policy/` ✅
- `/disclaimer/` (aviso legal) + EN ✅
- `/terms/` + EN ✅
- Banner cookies + política + Ajustes ✅
- `/contact/` + `/en/contact/` ✅
- `mailto:` + email footer ✅
- `public/ads.txt` (**placeholder**) ✅🟡
- `public/robots.txt`, sitemap, canonical, hreflang ✅
- `google934a8f7ee2c73c9a.html` (Search Console) ✅
- `disclaimer` `role="note"`, disclaimers herramienta/artículo ✅
- `LICENSE` propio ✅ (todos los derechos reservados)
- ✅ Política de Cookies separada (`/cookie-policy/` y `/en/cookie-policy/`)
- **No** identificación legal completa ❌ (pendiente: requiere datos reales del titular + abogado)

### 11.5 Tracking / consent

- Consent Mode v2 default `denied`. 
- `analytics` / `ads` separados. 
- `ad_user_data`, `ad_personalization`, `ads_data_redaction`, `url_passthrough`. 
- `anonymize_ip`. 
- Revoke + limpiar `_ga*`. 
- Nada no esencial antes de decidir. 
- ~~Nit: `checked` inicial en modal~~ → **corregido** (sin atributo inicial; estado aplicado por JS). 

### 11.6 Corrección (no legal)

- Duplicados `units`/`calculate`. `pdfkit`. `initLang` no llamada. `initLang` `solvya-lang`. 
- Producción stale. 
- Buscador `innerHTML` no escapado (datos propios). 
- RegexTester resaltado. 
- Doc `adClient` vs código `adsClient`. 

---

## 12. Conclusión

**En tu estado real — sitio estático público sin backend, sin tratar datos personales propios, sin tracking activo, sin monetización, sin contenido copiado, sin engaños, con aviso legal + privacidad + términos + cookies + disclaimers + contacto honestos — la exposición legal hoy es mínima.** Tu conclusión es razonable.

**Pero:** (a) **GDPR no se apaga por no tener ánimo de lucro** (aplica cuando se trate cualquier dato personal: contacto, hosting, GA4, AdSense); (b) **LSSI-CE comercial** se activa con **publicidad/AdSense** o venta; (c) **no hay identificación legal completa**; (d) **AdSense no está realmente puesto**; (e) **tus disclaimers reducen riesgo pero no curen errores**; (f) **no puedo garantizar cero reclamaciones**. 

**Recomendación final:** mantén el principio (no tratar datos innecesarios; nada no esencial sin consentimiento; transparencia total; disclaimers; no profesional; no garantía de exactitud), completa **identificación + alineación legal + AdSense** **antes** de comercializar, **redespliega** tu build local, y **haz revisar todo por un abogado** (y contenido por asesor fiscal/sanitario). 

---

*Este documento no es asesoramiento legal. Verifica contra la normativa vigente en tu jurisdicción y con un profesional.*
