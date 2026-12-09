// Reconocimiento de voz (Web Speech API) y comparación con la frase objetivo.
// Funciona en Chrome/Edge (necesita internet y permiso de micrófono). No puntúa el acento:
// solo dice si el reconocedor ha entendido lo que tenías que decir.
import { plain, reading, toHiragana } from './util.js';

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const LANG_CODES = { ja: 'ja-JP', en: 'en-US' };

export const canListen = () => !!SR;

let current = null;
/** Detiene la escucha en curso (al cambiar de pantalla, al pulsar parar…). */
export function stopListening() { try { current?.abort(); } catch {} current = null; }
window.addEventListener('hashchange', stopListening);

/**
 * Escucha una frase. Resuelve con { alts: [texto, …], error? }.
 * onInterim(texto) recibe lo que se va reconociendo en directo.
 */
export function listen({ lang = 'ja', onInterim, maxMs = 12000 } = {}) {
  stopListening();
  return new Promise(resolve => {
    if (!SR) return resolve({ alts: [], error: 'unsupported' });
    const r = new SR();
    current = r;
    r.lang = LANG_CODES[lang] || lang;
    r.interimResults = true;
    r.maxAlternatives = 5;
    r.continuous = false;
    let alts = [], error = null, settled = false;
    const timer = setTimeout(() => { try { r.stop(); } catch {} }, maxMs);
    const end = () => { if (settled) return; settled = true; clearTimeout(timer); if (current === r) current = null; resolve({ alts, error }); };
    r.onresult = e => {
      const res = e.results[e.results.length - 1];
      if (res.isFinal) alts = [...res].map(a => a.transcript).filter(Boolean);
      else onInterim && onInterim([...e.results].map(x => x[0].transcript).join(''));
    };
    r.onerror = e => { error = e.error; };   // no-speech, not-allowed, network, aborted…
    r.onend = end;
    try { r.start(); } catch (e) { error = 'start'; end(); }
  });
}

export const ERROR_MSG = {
  unsupported: 'Tu navegador no tiene reconocimiento de voz. Usa Chrome o Edge.',
  'not-allowed': 'No hay permiso para usar el micrófono. Actívalo en el candado de la barra de direcciones.',
  'service-not-allowed': 'El navegador no permite el reconocimiento de voz aquí.',
  'no-speech': 'No te he oído. Pulsa el micro y habla cerca.',
  'audio-capture': 'No se encuentra ningún micrófono.',
  network: 'El reconocimiento de voz necesita conexión a internet.',
  start: 'No se pudo arrancar el micrófono. Inténtalo otra vez.',
};

// ---------- Comparación ----------
const STRIP = /[\s　。、！？!?.,「」『』・〜~…：:（）()]/g;
const norm = s => toHiragana(String(s).normalize('NFKC')).replace(STRIP, '').replace(/ー/g, '');

// Números: el reconocedor suele escribir «3時» donde la frase pone 三時/さんじ.
const KNUM = ['〇', '一', '二', '三', '四', '五', '六', '七', '八', '九'];
function toKanjiNum(n) {
  if (n < 10) return KNUM[n];
  if (n < 100) return (n >= 20 ? KNUM[Math.floor(n / 10)] : '') + '十' + (n % 10 ? KNUM[n % 10] : '');
  if (n < 1000) return (n >= 200 ? KNUM[Math.floor(n / 100)] : '') + '百' + (n % 100 ? toKanjiNum(n % 100) : '');
  return String(n);
}
const kanjiDigits = s => s.replace(/\d+/g, d => toKanjiNum(+d));

/** Divide la frase objetivo en piezas con sus formas aceptadas (kanji o kana). */
function pieces(tokens) {
  return tokens.map((t, i) => {
    const forms = [...new Set([norm(plain(t)), norm(reading(t))])].filter(Boolean);
    return { i, t, forms, len: Math.max(0, ...forms.map(f => f.length)) };
  }).filter(p => p.len > 0);
}

/** Alineación por piezas: cada pieza vale si alguna de sus formas aparece en orden en lo oído. */
function scoreOne(ps, heard) {
  let pos = 0;
  const marks = ps.map(p => {
    let best = -1, bestForm = '';
    for (const f of p.forms) {
      const i = heard.indexOf(f, pos);
      // Si aparece demasiado lejos (más de 6 caracteres de “ruido”), probablemente es otra cosa.
      if (i >= 0 && i - pos <= 6 && (best < 0 || i < best)) { best = i; bestForm = f; }
    }
    if (best >= 0) { pos = best + bestForm.length; return true; }
    return false;
  });
  const total = ps.reduce((a, p) => a + p.len, 0) || 1;
  const got = ps.reduce((a, p, i) => a + (marks[i] ? p.len : 0), 0);
  return { marks, score: got / total };
}

/**
 * Compara lo oído con la frase. tokens: piezas con notación de furigana ("学生[がくせい]").
 * Devuelve { score 0..1, marks: [bool por pieza], pieces, heard } con la mejor alternativa.
 */
export function compareSpeech(tokens, alts) {
  const ps = pieces(tokens);
  let best = { score: 0, marks: ps.map(() => false), heard: alts[0] || '' };
  for (const a of alts) {
    for (const v of new Set([norm(a), norm(kanjiDigits(a))])) {
      const r = scoreOne(ps, v);
      if (r.score > best.score) best = { ...r, heard: a };
    }
  }
  return { ...best, pieces: ps };
}

/** Trocea una frase sin tokens (ejemplos, diálogos) en piezas: bloques de kanji+okurigana y kana. */
export function roughTokens(text) {
  return String(text).match(/[㐀-䶿一-鿿々〆ヶ]+(\[[^\]]+\])?|[ァ-ヺー]+|[ぁ-ゖ]{1,3}|[^\s]/g) || [];
}

export const PASS = 0.8;   // ≥ 80 % de la frase reconocida = bien dicho
export const verdict = s => s >= 0.95 ? { cls: 'ok', txt: '¡Perfecto! Se te entiende todo.' }
  : s >= PASS ? { cls: 'ok', txt: '¡Bien! Se te entiende.' }
  : s >= 0.5 ? { cls: 'mid', txt: 'Casi. Repite fijándote en las partes en rojo.' }
  : { cls: 'bad', txt: 'No se ha entendido bien. Escucha otra vez y repite.' };
