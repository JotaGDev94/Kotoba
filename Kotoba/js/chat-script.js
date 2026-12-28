// Guiones de las charlas guiadas (sin IA): lee el formato de data/<idioma>/chats.js y reconoce lo que dice el alumno.
//   # id | icono | nivel | título | objetivo | interlocutor
//   nodo: frase = traducción
//   + natural = traducción > nodo      ~ mejorable = traducción > nodo ! consejo      - no encaja = traducción ! motivo
import { plain, reading, toHiragana } from './util.js';
import { compareSpeech, roughTokens, SOUNDS } from './speech.js';

const KIND = { '+': 'good', '~': 'fair', '-': 'bad' };

export function parseChats(text) {
  const scenes = [];
  let sc = null, node = null;
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith('# ')) {
      const [id, icon, level, title, goal, who] = line.slice(2).split('|').map(s => s.trim());
      sc = { id, icon, level, title, goal, who, nodes: {}, start: null };
      scenes.push(sc); node = null;
      continue;
    }
    const o = line.match(/^([+~-]) (.+?) = (.+?)(?: > (\w+))?(?: ! (.+))?$/);
    if (o && node) { node.opts.push({ kind: KIND[o[1]], text: o[2], es: o[3], next: o[4] || null, tip: o[5] || '' }); continue; }
    const n = line.match(/^(\w+): (.+?) = (.+)$/);
    if (!n || !sc) throw new Error(`Charla «${sc?.id}»: línea no válida: ${line}`);
    node = sc.nodes[n[1]] = { id: n[1], text: n[2], es: n[3], opts: [] };
    sc.start ||= n[1];
  }
  for (const s of scenes) {
    s.ends = Object.values(s.nodes).filter(x => !x.opts.length).map(x => x.id);
    addReadings(s);
  }
  return scenes;
}

/** Los consejos citan palabras de la escena sin furigana: se les pone la lectura que ya aparece en ella. */
function addReadings(s) {
  // Una misma palabra puede leerse de dos formas (後[あと] / 後[のち]ほど): primero se mira la letra que la sigue.
  const exact = new Map(), all = new Map();
  const src = Object.values(s.nodes).flatMap(n => [n.text, ...n.opts.map(o => o.text)]).join(' ');
  for (const [, k, r, after] of src.matchAll(/([㐀-䶿一-鿿々]+)\[([^\]]+)\](?=(.?))/g)) {
    if (!exact.has(k + after)) exact.set(k + after, r);
    all.set(k, (all.get(k) || new Set()).add(r));
  }
  if (!all.size) return;
  for (const n of Object.values(s.nodes)) for (const o of n.opts) {
    o.tip = o.tip.replace(/([㐀-䶿一-鿿々]+)(?![㐀-䶿一-鿿々]|\[)(?=(.?))/g, (_, k, after) => {
      const r = exact.get(k + after) || (all.get(k)?.size === 1 ? [...all.get(k)][0] : null);
      return r ? `${k}[${r}]` : k;
    });
  }
}

// ---------- Reconocer la respuesta ----------
/** Parecido 0..1 entre dos listas (palabras o letras): 1 = iguales. Penaliza lo que falta y lo que sobra. */
function similar(a, b) {
  if (!a.length || !b.length) return 0;
  let prev = b.map((_, j) => j + 1);
  for (let i = 0; i < a.length; i++) {
    let left = i + 1, diag = i;
    const row = [];
    for (let j = 0; j < b.length; j++) {
      left = Math.min(left + 1, prev[j] + 1, diag + (a[i] === b[j] ? 0 : 1));
      diag = prev[j]; row.push(left);
    }
    prev = row;
  }
  return 1 - prev.at(-1) / Math.max(a.length, b.length);
}
const ja = s => [...toHiragana(String(s).normalize('NFKC')).replace(/[\s。、！？!?.,「」『』・〜~…ー]/g, '')];

function score(opt, heard, lang) {
  const words = SOUNDS[lang];
  const direct = words ? similar(words(opt.text), words(heard))
    : Math.max(similar(ja(plain(opt.text)), ja(heard)), similar(ja(reading(opt.text)), ja(heard)));
  // Respaldo para lo que el micrófono escribe de otra forma (números, kanji distintos): cuenta algo menos.
  return Math.max(direct, compareSpeech(roughTokens(opt.text), [heard], lang).score * 0.85 * Math.min(1, direct + 0.4));
}

function contains(text, heard, lang) {
  const words = SOUNDS[lang];
  if (words) { const h = words(heard).join(' '); return h.length >= 3 && ` ${words(text).join(' ')} `.includes(` ${h} `); }
  const h = ja(heard).join('');
  return h.length >= 2 && [plain(text), reading(text)].some(t => ja(t).join('').includes(h));
}

/** Busca la respuesta del guion que más se parece a lo dicho. Devuelve null si ninguna se parece bastante. */
export function matchReply(opts, alts, lang) {
  let best = null;
  // Las alternativas del micrófono vienen ordenadas: las últimas pesan un poco menos.
  alts.forEach((heard, i) => opts.forEach(opt => {
    const s = score(opt, heard, lang) - i * 0.03;
    if (!best || s > best.s) best = { opt, s, heard };
  }));
  if (best && best.s >= 0.6) return best;
  // Respuesta corta («Small») que solo encaja con una de las del guion.
  for (const heard of alts) {
    const fits = opts.filter(o => contains(o.text, heard, lang));
    if (fits.length === 1) return { opt: fits[0], s: 0.6, heard };
  }
  return null;
}
