// Tarjeta que lleva a la prueba de nivel (Inicio, Curso y Exámenes). Va aparte para evitar importaciones circulares.
import { state } from '../store.js';
import { esc } from '../util.js';
import { course } from '../../data/courses.js';

export const RUN_KEY = 'kotoba:placementRun';
/** Prueba a medias guardada en este dispositivo (o null). */
export function loadRun() {
  try { const r = JSON.parse(localStorage.getItem(RUN_KEY)); return r?.v === 1 ? r : null; } catch { return null; }
}

export function placementCard(lang, { onlyNew = false } = {}) {
  const last = state.placement?.[lang]?.results?.at(-1);
  const run = loadRun();
  const pending = run && run.lang === lang && run.phase !== 'done';
  if (onlyNew && last && !pending) return '';
  const top = course(lang).levels.filter(l => l.available).at(-1)?.id;
  const sub = pending ? 'Tienes una prueba a medias: continúala donde la dejaste'
    : last ? `Último resultado: ${esc(last.label)} · ${new Date(last.date).toLocaleDateString('es-ES')}`
    : top === 'A1' ? 'Descubre si ya dominas el A1 o en qué unidad te conviene empezar' : `Descubre tu nivel (A1–${top}) y en qué unidad te conviene empezar`;
  return `<a class="card unit" href="#/nivel"><div class="num">🧭</div><div style="flex:1"><div class="title">Prueba de nivel</div><div class="small muted">${sub}</div></div>${pending ? '<span class="btn small primary">Seguir</span>' : ''}</a>`;
}
