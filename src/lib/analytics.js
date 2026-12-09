/**
 * Analítica ligera de eventos para Solvya.
 * Solo registra eventos de interacción agregada. Nunca envía contenido
 * introducido por el usuario, datos personales ni resultados sensibles.
 *
 * Integración:
 *  - Si existe window.gtag y hay consentimiento de analytics, se envía a GA4.
 *  - Si no hay gtag, el evento se guarda en localStorage (fallback ligero,
 *    sin red) para que el propietario pueda leerlo localmente.
 *
 * Nombres de eventos (consistentes y documentados):
 *  - solvya_page_view        visita a una página (página, origen)
 *  - solvya_search           búsqueda de herramienta/artículo (consulta)
 *  - solvya_tool_open        apertura de una herramienta (slug, categoría)
 *  - solvya_tool_complete    ejecución completada con éxito (slug)
 *  - solvya_tool_error       error de validación (slug, campo)
 *  - solvya_tool_copy        clic en copiar resultado (slug)
 *  - solvya_tool_download    clic en descargar resultado (slug)
 */
import { SITE } from '../data/site.js';

const STORAGE_KEY = 'solvya-events';
const MAX_EVENTS = 200;

/** Determina si hay consentimiento de analytics (según Consent Mode v2). */
function hasAnalyticsConsent() {
  try {
    const c = JSON.parse(localStorage.getItem('solvya-cookie-consent'));
    return !!c && c.analytics === true;
  } catch {
    return false;
  }
}

/** Envía un evento a GA4 si está disponible y hay consentimiento. */
function sendToGA4(name, params = {}) {
  if (typeof window.gtag === 'function' && hasAnalyticsConsent()) {
    window.gtag('event', name, {
      ...params,
      // Nunca enviar PII ni contenido de usuario.
      page_location: window.location.href,
      page_title: document.title,
    });
  }
}

/** Guarda el evento en localStorage (fallback ligero, sin red). */
function storeLocally(name, params = {}) {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const events = raw ? JSON.parse(raw) : [];
    if (!Array.isArray(events)) return;
    events.push({
      name,
      params,
      ts: Date.now(),
      url: window.location.pathname,
    });
    if (events.length > MAX_EVENTS) events.splice(0, events.length - MAX_EVENTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  } catch {
    /* almacenamiento no disponible: se ignora silenciosamente */
  }
}

/** Registra un evento de analítica ligera. */
export function trackEvent(name, params = {}) {
  // Filtrar claves que pudieran contener PII o contenido de usuario.
  const safeParams = {};
  const allowedKeys = [
    'slug', 'category', 'query', 'field', 'action', 'result_type',
    'page_location', 'page_title',
  ];
  for (const [k, v] of Object.entries(params)) {
    if (allowedKeys.includes(k)) safeParams[k] = v;
  }
  sendToGA4(name, safeParams);
  storeLocally(name, safeParams);
}

/** Registro de visita a página (origen de tráfico). */
export function trackPageView() {
  const referrer = document.referrer || 'directo';
  let source = 'directo';
  if (referrer) {
    try {
      const host = new URL(referrer).hostname;
      source = host;
    } catch {
      source = 'otro';
    }
  }
  trackEvent('solvya_page_view', { source, page_location: window.location.pathname });
}

/** Apertura de una herramienta. */
export function trackToolOpen(slug, category) {
  trackEvent('solvya_tool_open', { slug, category });
}

/** Ejecución completada con éxito. */
export function trackToolComplete(slug) {
  trackEvent('solvya_tool_complete', { slug });
}

/** Error de validación en una herramienta. */
export function trackToolError(slug, field) {
  trackEvent('solvya_tool_error', { slug, field });
}

/** Clic en copiar resultado. */
export function trackToolCopy(slug) {
  trackEvent('solvya_tool_copy', { slug });
}

/** Clic en descargar resultado. */
export function trackToolDownload(slug) {
  trackEvent('solvya_tool_download', { slug });
}

/** Búsqueda de herramienta/artículo. */
export function trackSearch(query) {
  trackEvent('solvya_search', { query });
}

/** Exporta los eventos almacenados localmente (para revisión del propietario). */
export function getStoredEvents() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

/** Limpia los eventos almacenados localmente. */
export function clearStoredEvents() {
  try { localStorage.removeItem(STORAGE_KEY); } catch {}
}

export { hasAnalyticsConsent };
export default {
  trackEvent,
  trackPageView,
  trackToolOpen,
  trackToolComplete,
  trackToolError,
  trackToolCopy,
  trackToolDownload,
  trackSearch,
  getStoredEvents,
  clearStoredEvents,
};
