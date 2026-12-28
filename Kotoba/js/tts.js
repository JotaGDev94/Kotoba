// Audio con la síntesis de voz del sistema (gratis y sin conexión si el sistema tiene voz japonesa).
import { state } from './store.js';
import { reading } from './util.js';

const LANG_CODES = { ja: 'ja-JP', en: 'en-GB', fr: 'fr-FR' };   // inglés británico y francés de Francia (base de los cursos)
let voices = [];

function loadVoices() { voices = speechSynthesis.getVoices(); }
if ('speechSynthesis' in window) {
  loadVoices();
  speechSynthesis.onvoiceschanged = loadVoices;
}

export function voicesFor(lang) {
  const code = LANG_CODES[lang] || lang;
  return voices.filter(v => v.lang.replace('_', '-').startsWith(code.slice(0, 2)));
}
// Si el navegador aún no ha cargado la lista de voces, no avisamos (evita falsos “no hay voz”).
export function hasVoice(lang = state.settings.lang) { return voices.length === 0 || voicesFor(lang).length > 0; }

/** Voces del idioma de mejor a peor: la elegida en Ajustes, las del acento exacto (en-GB) naturales, el resto. */
function rankedVoices(lang) {
  const code = LANG_CODES[lang] || lang;
  const list = voicesFor(lang);
  const good = v => /natural|online|neural|google/i.test(v.name);
  const exact = list.filter(v => v.lang.replace('_', '-') === code);   // p. ej. en-GB antes que en-US
  const ranked = [list.find(v => v.name === state.settings.voice), ...exact.filter(good), ...exact, ...list.filter(good), ...list].filter(Boolean);
  return [...new Set(ranked)];
}

/** Lee un texto. Para japonés usa la lectura en kana para evitar errores de lectura de kanji. */
export function speak(text, { lang = state.settings.lang, rate, voice, pitch } = {}) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(lang === 'ja' ? reading(text) : text);
  u.lang = LANG_CODES[lang] || lang;
  u.rate = rate ?? state.settings.ttsRate;
  if (pitch) u.pitch = pitch;
  const chosen = voice || rankedVoices(lang)[0];
  if (chosen) u.voice = chosen;
  return new Promise(res => { u.onend = res; u.onerror = res; speechSynthesis.speak(u); });
}

/** Lee varias frases seguidas (diálogos, ejercicios de comprensión auditiva). */
export async function speakSequence(lines, opts) {
  for (const l of lines) {
    await speak(l, opts);
    await new Promise(r => setTimeout(r, 350));
  }
}

// ---------- Diálogos con una voz por personaje ----------
// Pistas de género por el nombre de la voz del sistema (Windows, Chrome, macOS…). “female” se comprueba antes que “male”.
const FEMALE_VOICE = /female|zira|hazel|susan|sonia|libby|maisie|mia|kate|serena|samantha|victoria|karen|moira|tessa|fiona|haruka|ayumi|nanami|sayaka|kyoko|aoi|mayu|shiori|emily|bella|olivia|amy|jenny|aria|hortense|julie|denise|am[eé]lie|audrey|[eé]lo[iï]se|vivienne|brigitte|c[eé]line|coralie|jacqueline|jos[eé]phine|yvette|aur[eé]lie|marie/i;
const MALE_VOICE = /\bmale|george|ryan|thomas|daniel|david|mark|ichiro|keita|naoki|otoya|alex|oliver|arthur|james|guy|brian|ethan|noah|eric|hattori|daichi|paul|henri|claude|r[eé]my|alain|j[eé]r[oô]me|maurice|yves|nicolas/i;
export function voiceGender(v) { return FEMALE_VOICE.test(v.name) ? 'f' : MALE_VOICE.test(v.name) ? 'm' : null; }
// Género del personaje según su etiqueta en el guion (F/M en los exámenes; W/Woman/Man en inglés).
function speakerGender(who) {
  const w = String(who).trim();
  if (/^(f\d?|femme|fille|m[eè]re|madame|mme|w\d?|woman|girl|mum|mother|mrs|ms|女|女の人|女性)$/i.test(w)) return 'f';
  if (/^(m\d?|homme|gar[cç]on|p[eè]re|monsieur|serveur|vendeur|man|boy|dad|father|mr|男|男の人|男性)$/i.test(w)) return 'm';
  return null;
}
/** Asigna a un personaje una voz distinta de las ya usadas; si no quedan voces, cambia el tono. */
function voiceForSpeaker(who, used, lang) {
  const ranked = rankedVoices(lang);
  const g = speakerGender(who);
  const free = ranked.filter(v => !used.some(u => u.voice === v));
  const voice = (g && free.find(v => voiceGender(v) === g)) || (g ? null : free[0]) || free.find(v => !voiceGender(v));
  if (voice) return { voice, pitch: 1 };
  // Sin voz libre: la mejor del género (o la primera) con otro tono para que se distingan.
  const base = (g && ranked.find(v => voiceGender(v) === g)) || ranked[0] || null;
  const pitches = g === 'f' ? [1.2, 1.35] : g === 'm' ? [0.8, 0.7] : [1, 0.8, 1.25];
  const pitch = pitches[used.filter(u => u.voice === base).length % pitches.length];
  return { voice: base, pitch };
}
/** Lee un diálogo [[quién, texto], …] con una voz (o un tono) por personaje. */
export async function speakDialogue(lines, opts = {}) {
  const lang = opts.lang || state.settings.lang;
  const byWho = new Map();
  for (const [who, text] of lines) {
    if (!byWho.has(who)) byWho.set(who, voiceForSpeaker(who, [...byWho.values()], lang));
    await speak(text, { ...opts, lang, ...byWho.get(who) });
    await new Promise(r => setTimeout(r, 350));
  }
}
