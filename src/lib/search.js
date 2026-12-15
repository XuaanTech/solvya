/**
 * Lógica compartida del buscador de Solvya (solo navegador, sin dependencias).
 * Normaliza acentos y busca por términos para que "bmi calculator" y
 * "calculadora de imc" funcionen en sus respectivos idiomas.
 */

/** Minúsculas, sin diacríticos y sin espacios sobrantes. */
export function normalize(text) {
  return String(text ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();
}

/** Texto sobre el que se busca: índice + títulos + descripciones + categorías. */
export function haystack(entry) {
  return normalize([
    entry?.text,
    entry?.titleEs,
    entry?.titleEn,
    entry?.descEs,
    entry?.descEn,
    entry?.categoryEs,
    entry?.categoryEn,
  ].join(' '));
}

/**
 * Filtra por idioma de URL y devuelve coincidencias ordenadas por relevancia.
 * Todos los términos de la consulta deben aparecer (AND), así
 * "bmi calculator" encuentra la calculadora aunque no esté como frase exacta.
 */
export function searchIndex(entries, query, lang = 'es') {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(/\s+/).filter(Boolean);
  const wantEn = lang === 'en';

  return (Array.isArray(entries) ? entries : [])
    .filter(Boolean)
    .filter((e) => {
      const url = String(e.url ?? '');
      return wantEn ? url.startsWith('/en/') : !url.startsWith('/en/');
    })
    .map((e) => {
      const hay = haystack(e);
      const title = normalize(`${e.titleEs ?? ''} ${e.titleEn ?? ''}`);
      let score = 0;
      for (const token of tokens) {
        if (!hay.includes(token)) return null;
        score += title.includes(token) ? 3 : 1;
      }
      if (hay.includes(q)) score += 5;
      return { entry: e, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || String(a.entry.titleEs ?? '').localeCompare(String(b.entry.titleEs ?? '')))
    .slice(0, 50)
    .map(({ entry }) => entry);
}
