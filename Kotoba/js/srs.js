// Repetición espaciada con el algoritmo FSRS (v4.5, parámetros por defecto).
// Cada tarjeta guarda estabilidad (S, días) y dificultad (D, 1–10).
import { state, save } from './store.js';

const W = [0.4872, 1.4003, 3.7145, 13.8206, 5.1618, 1.2298, 0.8975, 0.031, 1.6474, 0.1367, 1.0461, 2.1072, 0.0793, 0.3246, 1.587, 0.2272, 2.8755];
const DECAY = -0.5;
const FACTOR = 19 / 81;
const RETENTION = 0.9;
const DAY = 86400000;
const MAX_IVL = 3650;

export const Grade = { Again: 1, Hard: 2, Good: 3, Easy: 4 };

const clampD = d => Math.min(10, Math.max(1, d));
const initD = g => clampD(W[4] - (g - 3) * W[5]);
const initS = g => Math.max(0.1, W[g - 1]);
const retrievability = (t, s) => Math.pow(1 + FACTOR * t / s, DECAY);
const nextInterval = s => Math.min(MAX_IVL, Math.max(1, Math.round(s / FACTOR * (Math.pow(RETENTION, 1 / DECAY) - 1))));

function nextD(d, g) {
  const nd = d - W[6] * (g - 3);
  return clampD(W[7] * initD(3) + (1 - W[7]) * nd);
}
function recallS(d, s, r, g) {
  const hard = g === 2 ? W[15] : 1;
  const easy = g === 4 ? W[16] : 1;
  return s * (Math.exp(W[8]) * (11 - d) * Math.pow(s, -W[9]) * (Math.exp(W[10] * (1 - r)) - 1) * hard * easy + 1);
}
function forgetS(d, s, r) {
  return Math.min(s, W[11] * Math.pow(d, -W[12]) * (Math.pow(s + 1, W[13]) - 1) * Math.exp(W[14] * (1 - r)));
}

/** Añade tarjetas nuevas (no duplica). meta = { type, ref } para saber cómo preguntarla. */
export function addCards(list) {
  const now = Date.now();
  let added = 0;
  for (const c of list) {
    if (state.cards[c.id]) continue;
    state.cards[c.id] = { ...c.meta, id: c.id, state: 'new', due: now, s: 0, d: 0, reps: 0, lapses: 0, last: 0 };
    added++;
  }
  if (added) save();
  return added;
}

/** Aplica una respuesta a la tarjeta y programa la siguiente revisión. */
export function review(id, g) {
  const c = state.cards[id];
  if (!c) return;
  const now = Date.now();
  if (c.state === 'new') {
    c.d = initD(g);
    c.s = initS(g);
  } else {
    const t = Math.max(0, (now - c.last) / DAY);
    const r = retrievability(t, c.s);
    c.d = nextD(c.d, g);
    c.s = g === 1 ? forgetS(c.d, c.s, r) : recallS(c.d, c.s, r, g);
  }
  c.reps++;
  c.last = now;
  if (g === 1) {
    if (c.state === 'review') c.lapses++;
    c.state = 'learning';
    c.due = now + 60 * 1000;         // vuelve en 1 minuto (en la misma sesión)
    state.mistakes[id] = (state.mistakes[id] || 0) + 1;
  } else if (c.state === 'new' && g === 2) {
    c.state = 'learning';
    c.due = now + 10 * 60 * 1000;    // 10 minutos
  } else {
    c.state = 'review';
    c.due = now + nextInterval(c.s) * DAY;
  }
  save();
}

export function dueCards(lang, limit = Infinity) {
  const now = Date.now();
  return Object.values(state.cards)
    .filter(c => c.id.startsWith(lang + ':') && c.state !== 'new' && c.due <= now)
    .sort((a, b) => a.due - b.due)
    .slice(0, limit);
}
export function cardsFor(lang, filter = () => true) {
  return Object.values(state.cards).filter(c => c.id.startsWith(lang + ':') && filter(c));
}
export function stats(lang) {
  const all = cardsFor(lang);
  const now = Date.now();
  return {
    total: all.length,
    due: all.filter(c => c.state !== 'new' && c.due <= now).length,
    mature: all.filter(c => c.state === 'review' && c.s >= 21).length,
    learning: all.filter(c => c.state === 'learning').length,
  };
}
/** Texto humano del próximo repaso. */
export function dueLabel(c) {
  const ms = c.due - Date.now();
  if (ms <= 0) return 'ahora';
  const days = ms / DAY;
  if (days < 1) return `en ${Math.max(1, Math.round(ms / 60000))} min`;
  if (days < 30) return `en ${Math.round(days)} d`;
  return `en ${Math.round(days / 30)} meses`;
}
