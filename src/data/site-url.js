/**
 * Única fuente de la URL base de Solvya.
 * Para migrar a un dominio propio, cambiar únicamente esta constante.
 * astro.config.mjs (sitemap, canonical de Astro) y src/data/site.js
 * (canonical, OG, JSON-LD y enlaces internos) importan este valor.
 */
export const SITE_URL = 'https://solvya.pages.dev';
