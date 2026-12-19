// Atajos para escribir las unidades de inglés de forma compacta (desde el A2).
/** Palabra: inglés británico, español, tipo, pronunciación británica y extras ({ note, us }). */
export const V = (w, es, t, ipa, extra = {}) => ({ w, es, t, ipa, ...extra });
/** Punto de gramática. examples: [[inglés, español], …]. */
export const G = (id, title, pattern, explain, examples, real) =>
  ({ id, title, pattern, explain, examples: examples.map(([en, es]) => ({ en, es })), ...(real ? { real } : {}) });
/** Frase en piezas separadas por «|» («*» = palabra gramatical que se puede preguntar). */
export const S = (en, es) => ({ en, es });
