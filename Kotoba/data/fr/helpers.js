// Francés: formato de texto de las unidades y tipografía francesa.
//   # id | icono | título | título en francés | objetivo
//   v palabra | significado | tipo | pronunciación (AFI) | nota      (tipo nm/nf = nombre que empieza por vocal: se añade su género)
//   g id | título | patrón        e explicación (HTML)        x ejemplo = traducción        r nota «cómo se dice de verdad»
//   d título | escena             l Personaje: frase = traducción                           R nota del diálogo
//   s frase = traducción          (piezas separadas por «|»; con * delante, palabra gramatical que se puede preguntar;
//                                  «*y~en~lui~là» añade sus tres opciones falsas; sin ellas salen de js/french.js)

/** Apóstrofo tipográfico y espacio fijo delante de ? ! : ; como en los textos franceses. */
export const typo = s => s.replace(/'/g, '’').replace(/ ([?!:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');

/** Aplica typo() a todos los textos de un objeto o lista. */
export function tidy(x) {
  if (typeof x === 'string') return typo(x);
  if (Array.isArray(x)) return x.map(tidy);
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [typo(k), k === 'id' ? v : tidy(v)]));
  return x;
}

export function parseUnits(text) {
  const units = [];
  let u, g;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    const kind = line[0], body = typo(line.slice(2).trim());
    const cols = () => body.split('|').map(s => s.trim());
    const pair = () => { const i = body.lastIndexOf(' = '); if (i < 0) throw new Error(`Francés: falta « = » en: ${line}`); return [body.slice(0, i).trim(), body.slice(i + 3).trim()]; };
    if (kind === '#') {
      const [id, icon, title, fr, goal] = cols();
      u = { id, icon, title, fr, goal, vocab: [], grammar: [], dialogue: null, sentences: [] };
      units.push(u);
    } else if (kind === 'v') {
      const [w, es, type, ipa, note] = cols();
      const gender = type === 'nf' ? 'Femenino' : type === 'nm' ? 'Masculino' : '';
      u.vocab.push({ w, es, t: gender ? 'n' : type, ipa: ipa ? `/${ipa}/` : '', note: [gender && `${gender}.`, note].filter(Boolean).join(' ') || undefined });
    } else if (kind === 'g') {
      const [id, title, pattern] = cols();
      g = { id, title, pattern, explain: '', examples: [] };
      u.grammar.push(g);
    } else if (kind === 'e') g.explain += body;
    else if (kind === 'x') { const [fr, es] = pair(); g.examples.push({ fr, es }); }
    else if (kind === 'r') g.real = body;
    else if (kind === 'd') { const [title, scene] = cols(); u.dialogue = { title, scene, lines: [] }; }
    else if (kind === 'l') { const [fr, es] = pair(); const i = fr.search(/\u00a0?:/); u.dialogue.lines.push([fr.slice(0, i), fr.slice(i).replace(/^\u00a0?:\s*/, ''), es]); }
    else if (kind === 'R') u.dialogue.real = body;
    else if (kind === 's') { const [fr, es] = pair(); u.sentences.push({ fr, es }); }
    else throw new Error(`Francés: línea no válida: ${line}`);
  }
  return units;
}
