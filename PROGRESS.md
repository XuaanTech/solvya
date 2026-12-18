# PROGRESS.md — Actualización legal GA4 (estado real en producción)

## Hallazgo
- En producción (`solvya.pages.dev`) el HTML incluye `G-T4CFSQL158` (ID real de GA4) inyectado desde la variable `PUBLIC_GA4_ID` de Cloudflare Pages.
- El tracking NO envía datos sin consentimiento (Consent Mode v2 `denied` por defecto, stub de gtag, GA4 solo se carga tras aceptar).
- `AUDITORIA_LEGAL.md` afirmaba que GA4 estaba "inactivo": documentación desactualizada, corregida.
- AdSense sigue inerte (`ca-pub-XXXX`), sin datos filtrados.

## Plan
- [x] 1. Buscar todas las menciones de GA4 / analítica "inactiva" en archivos legales y de código.
- [x] 2. Actualizar `AUDITORIA_LEGAL.md` al estado real (nueva §0c + corrección de ~10 referencias).
- [x] 3. Ajustar `privacy-policy.astro` y `en/privacy-policy.astro` (GA4 solo carga con consentimiento, fecha 18-12).
- [x] 4. Ajustar `cookie-policy.astro` y `en/cookie-policy.astro` (GA4 configurado pero solo con consentimiento, fecha 18-12).
- [ ] 5. Verificar build de Astro (0 errores).
- [ ] 6. Subir cambios a GitHub (XuaanTech/solvya, rama main).

## Notas
- No se inventan datos personales del titular (identificación legal sigue pendiente, bloque B).
- No se activa AdSense ni se exponen IDs reales en los textos legales (innecesario).
- No se creyó necesario modificar `site.js` ni `BaseLayout.astro`: el código ya implementa correctamente el consentimiento.
