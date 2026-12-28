// Estado persistente en el dispositivo (localStorage) con exportar/importar.
import { todayKey, daysBetween } from './util.js';

const KEY = 'kotoba:v1';

const DEFAULTS = {
  version: 1,
  settings: {
    lang: 'ja',
    furigana: true,
    romajiHints: false,
    dailyGoal: 50,            // XP diaria (solo orientativa, no bloquea nada)
    reminders: false,
    reminderTime: '20:00',
    ttsRate: 0.9,
    voice: '',
    apiKey: '',
    model: 'claude-opus-5-5',
    theme: 'auto',
    reviewLimit: 100,
    strokeLevel: 'normal',    // exigencia al corregir trazos de kanji: lenient | normal | strict
    speakExercises: true,     // ejercicios de repetir en voz alta dentro de lecciones/repaso
  },
  lessons: {},     // { 'ja:u3:l2': { date, score, best } }
  cards: {},       // estado SRS por tarjeta
  days: {},        // { 'YYYY-MM-DD': { xp, lessons, reviews } }
  streak: { count: 0, last: null, best: 0 },
  chats: {},       // charlas guiadas: finales vistos, { 'en:cafe': ['endin'] }
  placement: {},   // prueba de nivel: { ja: { start: 'u27', results: [...] } }
  exams: [],       // historial de exámenes
  mistakes: {},    // { cardId: veces fallada } para el repaso de errores
};

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return structuredClone(DEFAULTS);
    const data = JSON.parse(raw);
    return { ...structuredClone(DEFAULTS), ...data, settings: { ...DEFAULTS.settings, ...(data.settings || {}) } };
  } catch {
    return structuredClone(DEFAULTS);
  }
}

export const state = load();
const listeners = new Set();

export function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { console.warn('No se pudo guardar', e); }
  listeners.forEach(fn => fn(state));
}
export function onChange(fn) { listeners.add(fn); }

export function today() {
  const k = todayKey();
  if (!state.days[k]) state.days[k] = { xp: 0, lessons: 0, reviews: 0 };
  return state.days[k];
}

/** Suma XP y actualiza la racha (un día cuenta si haces cualquier actividad). */
export function addXp(n, kind) {
  const d = today();
  d.xp += n;
  if (kind === 'lesson') d.lessons++;
  if (kind === 'review') d.reviews++;
  const k = todayKey();
  const s = state.streak;
  if (s.last !== k) {
    s.count = s.last && daysBetween(s.last, k) === 1 ? s.count + 1 : 1;
    s.last = k;
    s.best = Math.max(s.best || 0, s.count);
  }
  save();
}

/** Racha vigente: si el último día activo fue antes de ayer, se considera rota. */
export function currentStreak() {
  const s = state.streak;
  if (!s.last) return 0;
  const gap = daysBetween(s.last, todayKey());
  return gap <= 1 ? s.count : 0;
}

export function exportData() {
  const copy = structuredClone(state);
  copy.settings.apiKey = ''; // nunca exportar la clave
  return JSON.stringify(copy, null, 2);
}
export function importData(json) {
  const data = JSON.parse(json);
  if (!data || data.version !== 1) throw new Error('Archivo no válido');
  const key = state.settings.apiKey;
  Object.keys(state).forEach(k => delete state[k]);
  Object.assign(state, structuredClone(DEFAULTS), data);
  state.settings = { ...DEFAULTS.settings, ...data.settings, apiKey: key };
  save();
}
export function resetAll() {
  const key = state.settings.apiKey;
  Object.keys(state).forEach(k => delete state[k]);
  Object.assign(state, structuredClone(DEFAULTS));
  state.settings.apiKey = key;
  save();
}
