// Repaso: tarjetas pendientes (SRS), errores frecuentes y repaso libre por unidad.
import { state, addXp } from '../store.js';
import { dueCards, stats, cardsFor } from '../srs.js';
import { runSession } from '../runner.js';
import { exerciseForCard, vocabExercise, sentenceExercise, dialogueLineExercise } from '../exercises.js';
import { kanaLookup } from './course.js';
import { kanjiLookup } from './kanji.js';
import { allUnits, INDEX } from '../../data/courses.js';
import { esc, shuffle, sample } from '../util.js';

const app = () => document.getElementById('app');

export function renderReviewHome() {
  const lang = state.settings.lang;
  const st = stats(lang);
  const mistakes = Object.entries(state.mistakes).filter(([id]) => id.startsWith(lang + ':') && state.cards[id]).length;
  const units = allUnits(lang).filter(u => u.vocab.some(v => state.cards[v.id]));
  app().innerHTML = `
    <h1>Repaso</h1>
    <p class="muted">Lo que has aprendido vuelve justo antes de que lo olvides (repetición espaciada). También puedes repasar lo que quieras, cuando quieras.</p>
    <div class="grid grid-2">
      <div class="card stat"><div class="num">${st.due}</div><div class="muted small">pendientes ahora</div></div>
      <div class="card stat"><div class="num">${st.total}</div><div class="muted small">elementos aprendidos</div></div>
      <div class="card stat"><div class="num">${st.mature}</div><div class="muted small">consolidados (+21 días)</div></div>
      <div class="card stat"><div class="num">${mistakes}</div><div class="muted small">con fallos anteriores</div></div>
    </div>
    <a class="btn primary block" href="#/repaso/sesion" ${st.due ? '' : 'aria-disabled="true"'}>${st.due ? `🔁 Repasar ahora (${Math.min(st.due, state.settings.reviewLimit)})` : '✅ No tienes repasos pendientes'}</a>
    <div class="grid grid-2" style="margin-top:12px">
      <a class="btn block" href="#/repaso/errores">❗ Repasar mis errores</a>
      <a class="btn block" href="#/repaso/mezcla">🎲 Repaso libre (mezcla)</a>
    </div>
    <h2>Repasar por unidad</h2>
    ${units.length ? units.map(u => `<a class="card unit" href="#/repaso/unidad/${u.id}"><div class="num">${u.icon}</div><div class="title">${esc(u.title)}</div></a>`).join('')
      : '<p class="muted">Cuando completes lecciones, aparecerán aquí para repasarlas.</p>'}`;
}

function finishScreen(root, { pct, correct }, title = '¡Repaso terminado!') {
  addXp(Math.max(5, correct), 'review');
  root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🧠</div><h1>${title}</h1><p>${pct}% de aciertos.</p>
    <div class="grid" style="gap:8px"><a class="btn primary block" href="#/repaso">Volver al repaso</a><a class="btn block" href="#/">Inicio</a></div></div>`;
}

function itemsFromCards(cards) {
  return cards.map(c => exerciseForCard(c, kanaLookup, kanjiLookup)).filter(Boolean);
}

export function renderReviewSession() {
  const cards = dueCards(state.settings.lang, state.settings.reviewLimit);
  if (!cards.length) { location.hash = '#/repaso'; return; }
  runSession(app(), itemsFromCards(cards), { srs: true, onQuit: () => location.hash = '#/repaso', onFinish: r => finishScreen(r.root, r) });
}

export function renderMistakes() {
  const lang = state.settings.lang;
  const ids = Object.entries(state.mistakes).filter(([id]) => id.startsWith(lang + ':') && state.cards[id])
    .sort((a, b) => b[1] - a[1]).slice(0, 20).map(([id]) => state.cards[id]);
  if (!ids.length) { app().innerHTML = '<h1>Sin errores</h1><p>¡Todavía no has fallado nada! Vuelve aquí cuando tengas fallos.</p><a class="btn" href="#/repaso">Volver</a>'; return; }
  runSession(app(), itemsFromCards(shuffle(ids)), {
    srs: true, onQuit: () => location.hash = '#/repaso',
    onFinish: r => {
      // Si aciertas todo en el repaso de errores, se reduce su “peso”.
      ids.forEach(c => { if (state.mistakes[c.id] > 0) state.mistakes[c.id]--; if (!state.mistakes[c.id]) delete state.mistakes[c.id]; });
      finishScreen(r.root, r, '¡Errores repasados!');
    },
  });
}

export function renderMix() {
  const cards = sample(cardsFor(state.settings.lang), 20);
  if (!cards.length) { location.hash = '#/repaso'; return; }
  runSession(app(), itemsFromCards(cards), { srs: false, onQuit: () => location.hash = '#/repaso', onFinish: r => finishScreen(r.root, r) });
}

export function renderUnitReview(unitId) {
  const u = INDEX.units[`${state.settings.lang}:${unitId}`];
  const items = [
    ...sample(u.vocab, 12).map(v => vocabExercise(v)),
    ...sample(u.sentences, 6).map(s => sentenceExercise(s)),
    dialogueLineExercise(u.dialogue),
  ];
  runSession(app(), shuffle(items), { srs: true, onQuit: () => location.hash = `#/unidad/${unitId}`, onFinish: r => finishScreen(r.root, r, `Repaso de «${u.title}» terminado`) });
}
