// Sección de kanji por niveles (N5, N4…): tabla por grupos, ficha con trazos animados y lienzo,
// lecciones por grupo y ejercicios para el repaso (tarjetas ja:j:<kanji>).
import { KANJI_LEVELS, ALL_GROUPS, ALL_KANJI, KANJI_INDEX, kanjiOfLevel, groupsOfLevel, levelInfo } from '../../data/ja/kanji.js';
import { allVocab } from '../../data/courses.js';
import { state, addXp } from '../store.js';
import { addCards, review, Grade } from '../srs.js';
import { runSession } from '../runner.js';
import { ruby, esc, plain, reading, shuffle, sample, pick, uniqBy, toast } from '../util.js';
import { readingVariants, sayBtn } from '../exercises.js';
import { kanjiSvg, strokeOrderStrip, strokeCount, mountPlayer, mountPad } from '../kanji-draw.js';

const app = () => document.getElementById('app');
const cardId = k => `ja:j:${k}`;
const known = k => !!state.cards[cardId(k)];
const href = k => `#/kanji/${encodeURIComponent(k)}`;

// ---------- Datos derivados ----------
const kunHtml = r => { const [a, b] = r.split('.'); return esc(a) + (b ? `<span class="oku">${esc(b)}</span>` : ''); };
const kunPlain = r => r.replace(/[.-]/g, '');
/** Lectura para el audio: la primera kun (sin puntos) o la primera on. */
const sayOf = x => x.kun.length ? kunPlain(x.kun[0]) : x.on[0];

const wordCache = {};
/** Palabras del curso que contienen el kanji (las más cortas primero). */
export function wordsFor(k) {
  if (!wordCache[k]) {
    wordCache[k] = uniqBy(allVocab('ja').filter(v => plain(v.w).includes(k)), v => plain(v.w))
      .sort((a, b) => plain(a.w).length - plain(b.w).length);
  }
  return wordCache[k];
}

/** Progreso de un nivel ('n5', 'n4'…) o de todos si no se indica. */
export function kanjiProgress(level) {
  const pool = level ? kanjiOfLevel(level) : ALL_KANJI;
  return { learned: pool.filter(x => known(x.k)).length, total: pool.length };
}

// Nivel elegido en las pestañas (preferencia de este navegador, fuera del progreso).
const LEVEL_KEY = 'kotoba:kanjiLevel';
let levelMem = null;   // por si localStorage no está disponible (modo privado)
export function currentKanjiLevel() {
  let v = levelMem;
  if (!v) try { v = localStorage.getItem(LEVEL_KEY); } catch {}
  return KANJI_LEVELS.some(L => L.id === v) ? v : KANJI_LEVELS[0].id;
}
function setKanjiLevel(id) { levelMem = id; try { localStorage.setItem(LEVEL_KEY, id); } catch {} }

function readingsHtml(x) {
  return `<div class="kreadings">
    <div><span class="badge">音 on</span> <span class="jp">${x.on.map(esc).join('、') || '—'}</span></div>
    <div><span class="badge">訓 kun</span> <span class="jp">${x.kun.map(kunHtml).join('、') || '—'}</span></div>
  </div>`;
}

function wordsHtml(x, n = 6) {
  const ws = wordsFor(x.k).slice(0, n);
  if (!ws.length) return '<p class="muted small">Todavía no hay palabras del curso con este kanji.</p>';
  return `<div class="vocab-list">${ws.map(v => `<div class="vocab-item">${sayBtn(v.w)}<span class="jp">${ruby(v.w)}</span><span>${esc(v.es)}</span></div>`).join('')}</div>`;
}

// ---------- Tabla de kanji ----------
export function renderKanjiHome() {
  const level = currentKanjiLevel();
  const L = levelInfo(level);
  const p = kanjiProgress(level);
  app().innerHTML = `
    <a href="#/curso" class="small">← Curso</a>
    <h1>漢字 Kanji ${L.exam}</h1>
    <div class="level-tabs" role="tablist">
      ${KANJI_LEVELS.map(x => { const q = kanjiProgress(x.id); return `<button class="chip ${x.id === level ? 'active' : ''}" role="tab" aria-selected="${x.id === level}" data-level="${x.id}">${x.exam} <span class="small muted">${q.learned}/${q.total}</span></button>`; }).join('')}
    </div>
    <p class="muted">${level === 'n5' ? `Los ${p.total} kanji del JLPT N5` : `Los ${p.total} kanji nuevos del JLPT ${L.exam} (los del nivel anterior están en su pestaña)`}, en grupos temáticos. Ya has empezado ${p.learned}.</p>
    <div class="progress"><div style="width:${(p.learned / p.total) * 100}%"></div></div>
    <details class="card soft" style="margin-top:14px"><summary><b>¿Cómo funcionan los kanji?</b></summary>
      <p>Cada kanji tiene un <b>significado</b> y normalmente dos tipos de lectura:</p>
      <ul>
        <li><b>音読み (on'yomi)</b>, de origen chino, en katakana. Se usa sobre todo en palabras de varios kanji: 学校 (<i>gakkō</i>).</li>
        <li><b>訓読み (kun'yomi)</b>, japonesa, en hiragana. Se usa cuando el kanji va solo o con okurigana (la parte en kana que sigue: 食<span class="oku">べる</span>).</li>
      </ul>
      <p>El <b>orden de los trazos</b> importa: hace que tu letra sea legible y te ayuda a reconocer kanji escritos a mano. Regla general: de arriba abajo y de izquierda a derecha.</p>
      <p class="small muted">No memorices listas de lecturas: apréndelas a través de las palabras de ejemplo.</p>
    </details>
    ${groupsOfLevel(level).map(g => {
      const done = g.kanji.filter(x => known(x.k)).length;
      return `
      <h2>${g.icon} ${esc(g.title)} <span class="muted small">${done}/${g.kanji.length}</span></h2>
      <div class="kanji-grid">
        ${g.kanji.map(x => `<a class="kana-cell kanji-cell ${known(x.k) ? 'learned' : ''}" href="${href(x.k)}"><div class="k">${x.k}</div><div class="r">${esc(x.es.split(' / ')[0])}</div></a>`).join('')}
      </div>
      <div class="row" style="margin-top:10px"><a class="btn primary" href="#/kanji/practica/${g.id}">${done === g.kanji.length ? 'Repasar el grupo' : done ? 'Seguir aprendiendo' : 'Aprender este grupo'}</a></div>`;
    }).join('')}
    <p class="small muted" style="margin-top:24px">Trazos: <a href="https://kanjivg.tagaini.net" target="_blank" rel="noopener">KanjiVG</a> © Ulrich Apel y colaboradores, licencia CC BY-SA 3.0.</p>`;
  app().querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
    setKanjiLevel(b.dataset.level);
    renderKanjiHome();
  }));
}

// ---------- Ficha de un kanji ----------
export function renderKanjiDetail(k) {
  const x = KANJI_INDEX[k];
  if (!x) { location.hash = '#/kanji'; return; }
  // Al abrir una ficha, la tabla recordará su nivel al volver.
  setKanjiLevel(x.level);
  const same = kanjiOfLevel(x.level);
  const i = same.indexOf(x);
  const prev = same[i - 1], next = same[i + 1];
  const el = app();
  el.innerHTML = `
    <div class="row" style="justify-content:space-between">
      <a href="#/kanji" class="small">← Kanji</a>
      <span class="small">${prev ? `<a href="${href(prev.k)}">‹ ${prev.k}</a>` : ''} &nbsp; ${next ? `<a href="${href(next.k)}">${next.k} ›</a>` : ''}</span>
    </div>
    <div class="kdetail">
      <div class="card" data-player></div>
      <div>
        <h1 style="margin-bottom:4px">${esc(x.es)}</h1>
        <p class="muted" style="margin-top:0"><span class="badge">${levelInfo(x.level).exam}</span> ${strokeCount(k)} trazos ${known(k) ? '· <span class="badge ok">en tu repaso</span>' : ''}</p>
        ${readingsHtml(x)}
        <div style="margin-top:10px">${sayBtn(sayOf(x))}</div>
      </div>
    </div>
    <h2>Orden de trazos</h2>
    ${strokeOrderStrip(k)}
    <h2>Palabras con ${k}</h2>
    ${wordsHtml(x, 8)}
    <h2>Practica a mano</h2>
    <p class="small muted">Dibuja trazo a trazo con el dedo o el ratón: la app corrige cada trazo (orden, dirección y forma). Calca con la guía y luego quítala para escribirlo de memoria.</p>
    <div class="kpad-wrap" data-pad></div>
    <div class="row" style="justify-content:center;margin-top:8px">
      <label class="row small" style="gap:6px"><input type="checkbox" data-guide checked> Guía</label>
      <button class="btn small" data-hint>💡 Pista</button>
      <button class="btn small" data-reset>↺ Empezar de nuevo</button>
    </div>
    <p class="small muted" style="text-align:center">Cuando lo escribes sin guía, el resultado se guarda en tu repaso.</p>`;
  mountPlayer(el.querySelector('[data-player]'), k);
  const guideBox = el.querySelector('[data-guide]');
  const pad = mountPad(el.querySelector('[data-pad]'), k, {
    guide: true, level: state.settings.strokeLevel,
    onComplete: ({ quality }) => {
      if (guideBox.checked) { toast('¡Hecho! Prueba ahora sin guía.'); return; }
      addCards([{ id: cardId(k), meta: { type: 'j' } }]);
      review(cardId(k), { good: Grade.Good, hard: Grade.Hard, again: Grade.Again }[quality]);
      addXp(quality === 'again' ? 1 : 3, 'review');
      toast(quality === 'again' ? 'Anotado: lo verás pronto en el repaso.' : '¡Bien! Guardado en tu repaso.');
    },
  });
  guideBox.addEventListener('change', e => pad.setGuide(e.target.checked));
  el.querySelector('[data-hint]').addEventListener('click', () => pad.hint());
  el.querySelector('[data-reset]').addEventListener('click', () => pad.reset());
}

// ---------- Ejercicios ----------
function distractorKanji(x, n = 3) {
  const pool = ALL_KANJI.filter(y => y.k !== x.k && y.es !== x.es);
  const sameLevel = pool.filter(y => y.level === x.level);
  return uniqBy([...sample(pool.filter(y => y.group === x.group), 2), ...sample(sameLevel, n + 2), ...sample(pool, n)], y => y.k).slice(0, n);
}

/**
 * Datos de una pregunta de opción múltiple sobre un kanji (sin interfaz):
 * type 'meaning' | 'pick' | 'word'. Lo usan los ejercicios y el control de kanji.
 * Devuelve { type, prompt, main, options: [html], answer, explain, say, jp }.
 */
export function kanjiQuestion(x, type) {
  const build = (correct, wrongs, fmt) => { const o = shuffle([correct, ...wrongs]); return { options: o.map(fmt), answer: o.indexOf(correct) }; };
  if (type === 'word') {
    const ws = wordsFor(x.k).filter(v => reading(v.w).length >= 2 && plain(v.w) !== reading(v.w));
    if (ws.length) {
      const v = pick(ws);
      const r = reading(v.w);
      const len = [...r].length;
      const others = allVocab('ja').map(o => reading(o.w)).filter(o => [...o].length === len);
      const wrongs = uniqBy([...readingVariants(r).slice(0, 2), ...ws.map(o => reading(o.w)), ...sample(others, 6)], s => s)
        .filter(s => s !== r).slice(0, 3);
      return { type, prompt: '¿Cómo se lee esta palabra?', main: `<div class="jp-big" style="text-align:center">${esc(plain(v.w))}</div>`,
        ...build(r, wrongs, esc), explain: `${ruby(v.w)} = ${esc(v.es)}`, say: v.w, jp: true };
    }
    type = 'meaning';
  }
  if (type === 'pick') {
    return { type, prompt: `¿Qué kanji significa «${esc(x.es)}»?`, main: '',
      ...build(x, distractorKanji(x), y => y.k), explain: answerOf(x), say: sayOf(x), jp: true };
  }
  return { type: 'meaning', prompt: '¿Qué significa este kanji?', main: `<div class="jp-huge">${x.k}</div>`,
    ...build(x, distractorKanji(x), y => esc(y.es)), explain: answerOf(x), say: sayOf(x), jp: false };
}

function mcItem(x, type) {
  const q = kanjiQuestion(x, type);
  return {
    kind: 'kanji-' + q.type, cardId: cardId(x.k), graded: true, answer: q.explain, say: q.say,
    render(el, done) {
      el.innerHTML = `<div class="prompt">${q.prompt}</div>${q.main}
        <div class="choices">${q.options.map((o, i) => `<button class="choice ${q.jp ? 'jp kchoice' : ''}" data-i="${i}">${o}</button>`).join('')}</div>`;
      el.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
        el.querySelectorAll('.choice').forEach(c => c.disabled = true);
        b.classList.add(+b.dataset.i === q.answer ? 'correct' : 'wrong');
        el.querySelector(`.choice[data-i="${q.answer}"]`).classList.add('correct');
        done({ correct: +b.dataset.i === q.answer });
      }));
    },
  };
}

export const answerOf = x => `<span style="font-size:1.6rem">${x.k}</span> = ${esc(x.es)} · <span class="small">${x.on.join('、')}${x.on.length && x.kun.length ? ' / ' : ''}${x.kun.map(kunHtml).join('、')}</span>`;

export const kanjiMeaning = x => mcItem(x, 'meaning');
export const kanjiPick = x => mcItem(x, 'pick');
/** Leer una palabra real que contiene el kanji (con lecturas trampa estilo JLPT). */
export const kanjiWord = x => mcItem(x, 'word');

/**
 * Escribir a mano el kanji, corregido trazo a trazo.
 * Cuenta como acierto si se termina sin pistas y con 2 correcciones como mucho.
 */
export function kanjiWrite(x, { guide = false } = {}) {
  return {
    kind: 'kanji-write', cardId: cardId(x.k), graded: true, answer: answerOf(x), say: sayOf(x),
    render(el, done) {
      const total = strokeCount(x.k);
      el.innerHTML = `
        <div class="prompt">${guide ? 'Calca el kanji siguiendo el orden de trazos' : 'Escribe el kanji de memoria'}</div>
        <div style="text-align:center;font-size:1.3rem;font-weight:700">${esc(x.es)} <span class="muted small">(${total} trazos)</span></div>
        <div class="kpad-wrap" data-pad style="margin-top:8px"></div>
        <div class="row" style="justify-content:center" data-tools>
          <button class="btn small" data-hint>💡 Pista</button>
          <button class="btn small" data-giveup>No lo sé</button>
        </div>`;
      let finished = false;
      const tools = el.querySelector('[data-tools]');
      const pad = mountPad(el.querySelector('[data-pad]'), x.k, {
        guide, level: state.settings.strokeLevel,
        onComplete: ({ quality, mistakes, hinted }) => {
          if (finished) return;
          finished = true;
          tools.classList.add('hidden');
          const parts = [];
          if (mistakes) parts.push(`${mistakes} ${mistakes === 1 ? 'trazo corregido' : 'trazos corregidos'}`);
          if (hinted) parts.push(`${hinted} con pista`);
          done({ correct: quality !== 'again', explain: parts.length ? parts.join(' · ') : 'Todos los trazos a la primera.' });
        },
      });
      el.querySelector('[data-hint]').addEventListener('click', () => pad.hint());
      el.querySelector('[data-giveup]').addEventListener('click', () => {
        if (finished) return;
        finished = true;
        tools.classList.add('hidden');
        pad.giveUp();
        done({ correct: false });
      });
    },
  };
}

function kanjiIntro(x) {
  return {
    kind: 'intro', graded: false,
    render(el, done) {
      el.innerHTML = `<div class="prompt">Kanji nuevo</div>
        <div class="kdetail">
          <div data-player></div>
          <div>
            <div style="font-size:1.4rem;font-weight:700">${esc(x.es)}</div>
            <p class="muted small" style="margin:2px 0 8px">${strokeCount(x.k)} trazos</p>
            ${readingsHtml(x)}
          </div>
        </div>
        <div style="margin-top:10px">${wordsHtml(x, 3)}</div>`;
      mountPlayer(el.querySelector('[data-player]'), x.k);
      done({ correct: true, info: true });
    },
  };
}

/** Ejercicio variado para una tarjeta de kanji del repaso. */
export function kanjiExercise(x) {
  return pick([kanjiMeaning, kanjiPick, kanjiWord, kanjiWord, kanjiWrite])(x);
}

export function kanjiLookup(id) {
  const x = KANJI_INDEX[id.split(':')[2]];
  return x && kanjiExercise(x);
}

// ---------- Lección por grupo ----------
export function renderKanjiPractice(groupId) {
  const g = ALL_GROUPS.find(g => g.id === groupId);
  if (!g) { location.hash = '#/kanji'; return; }
  setKanjiLevel(g.level);
  const group = g.kanji.map(x => KANJI_INDEX[x.k]);
  const fresh = group.filter(x => !known(x.k)).slice(0, 5);
  const old = sample(group.filter(x => !fresh.includes(x) && known(x.k)), fresh.length ? 4 : 8);
  addCards(fresh.map(x => ({ id: cardId(x.k), meta: { type: 'j' } })));
  const items = [];
  // Se presentan de dos en dos para no saturar.
  for (let i = 0; i < fresh.length; i += 2) {
    const pair = fresh.slice(i, i + 2);
    pair.forEach(x => items.push(kanjiIntro(x)));
    pair.forEach(x => items.push(kanjiMeaning(x)));
  }
  shuffle(fresh).forEach(x => items.push(kanjiPick(x)));
  shuffle(fresh).forEach(x => items.push(kanjiWord(x)));
  fresh.forEach(x => items.push(kanjiWrite(x, { guide: true })));
  old.forEach(x => items.push(kanjiExercise(x)));
  runSession(app(), items, {
    srs: true,
    onQuit: () => { location.hash = '#/kanji'; },
    onFinish: ({ correct, pct, root }) => {
      addXp(5 + correct * 2, 'lesson');
      const left = group.filter(x => !known(x.k)).length;
      root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🖌️</div><h1>¡Bien hecho!</h1><p>${pct}% de aciertos.</p>
        <p class="muted">${left ? `Te quedan ${left} kanji nuevos en «${esc(g.title)}».` : 'Ya has visto todos los kanji de este grupo. Volverán en tu repaso diario.'}</p>
        <div class="grid" style="gap:8px"><a class="btn primary block" href="#/kanji/practica/${g.id}">${left ? 'Seguir aprendiendo' : 'Practicar otra vez'}</a><a class="btn block" href="#/kanji">Volver a los kanji</a></div></div>`;
    },
  });
}
