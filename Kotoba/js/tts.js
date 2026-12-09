// Audio con la síntesis de voz del sistema (gratis y sin conexión si el sistema tiene voz japonesa).
import { state } from './store.js';
import { reading } from './util.js';

const LANG_CODES = { ja: 'ja-JP', en: 'en-US' };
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

/** Lee un texto. Para japonés usa la lectura en kana para evitar errores de lectura de kanji. */
export function speak(text, { lang = state.settings.lang, rate } = {}) {
  if (!('speechSynthesis' in window)) return Promise.resolve();
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(lang === 'ja' ? reading(text) : text);
  u.lang = LANG_CODES[lang] || lang;
  u.rate = rate ?? state.settings.ttsRate;
  const list = voicesFor(lang);
  const chosen = list.find(v => v.name === state.settings.voice)
    || list.find(v => /natural|online|neural|google/i.test(v.name))
    || list[0];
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
