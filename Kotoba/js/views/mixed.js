// Repaso mixto: una sesión que mezcla niveles (A1 a C1) y tipos de ejercicio.
// Reparte las preguntas entre los tipos elegidos y, dentro de cada uno, da prioridad a lo más flojo.
import { state, addXp } from '../store.js';
import { addCards, review, Grade } from '../srs.js';
import { runSession } from '../runner.js';
import * as X from '../exercises.js';
import { englishPools, englishLookup } from './english.js';
import { frenchPools, frenchLookup } from './french.js';
import { kanjiLookup } from './kanji.js';
import { KANJI_LEVELS, kanjiOfLevel } from '../../data/ja/kanji.js';
import { course } from '../../data/courses.js';
import { esc, rubyHtml, ruby, shuffle, pick } from '../util.js';

const app = () => document.getElementById('app');

// weight = cuántas preguntas le tocan en proporción a los demás.
const TYPES = {
  vocab: { name: 'Vocabulario', icon: '🔤', weight: 3 },
  grammar: { name: 'Gramática', icon: '📘', weight: 3 },
  sentences: { name: 'Frases', icon: '💬', weight: 2 },
  dialogue: { name: 'Diálogos', icon: '🎧', weight: 1 },
  kanji: { name: 'Kanji', icon: '漢', weight: 2, lang: ['ja'] },
  pv: { name: 'Phrasal verbs', icon: '🧩', weight: 2, lang: ['en'] },
  ff: { name: 'Falsos amigos', icon: '🎭', weight: 1, lang: ['en', 'fr'] },
  irr: { name: 'Verbos irregulares', icon: '🔀', weight: 1, lang: ['en'] },
  st: { name: 'Small talk', icon: '☕', weight: 1, lang: ['en'] },
  vb: { name: 'Conjugación', icon: '🔀', weight: 2, lang: ['fr'] },
  gen: { name: 'Género', icon: '⚥', weight: 1, lang: ['fr'] },
  pol: { name: 'Cortesía', icon: '🎩', weight: 1, lang: ['fr'] },
};
const SIZES = [10, 20, 40];
const JLPT = { n5: 'A1', n4: 'A2', n3: 'B1', n2: 'B2', n1: 'C1' };
const typesFor = lang => Object.keys(TYPES).filter(t => !TYPES[t].lang || TYPES[t].lang.includes(lang));
const levelsFor = lang => course(lang).levels.filter(l => l.available).map(l => l.id);

// ---------- Preferencias (fuera del progreso) ----------
const prefKey = lang => `kotoba:mixed:${lang}`;
const mem = {};   // por si localStorage no está disponible (modo privado)
function loadPrefs(lang) {
  let p = mem[lang];
  if (!p) try { p = JSON.parse(localStorage.getItem(prefKey(lang))); } catch {}
  const keep = (list, all) => { const ok = (Array.isArray(list) ? list : all).filter(x => all.includes(x)); return ok.length ? ok : all; };
  return {
    scope: p?.scope === 'all' ? 'all' : 'seen',
    levels: keep(p?.levels, levelsFor(lang)),
    types: keep(p?.types, typesFor(lang)),
    size: SIZES.includes(p?.size) ? p.size : 20,
  };
}
function savePrefs(lang, p) { mem[lang] = p; try { localStorage.setItem(prefKey(lang), JSON.stringify(p)); } catch {} }

// ---------- Material disponible ----------
/** Todo lo que puede salir: { type, level, id (tarjeta) o key, seen, make() }. */
function material(lang) {
  const out = [];
  const add = (type, level, id, make, seen = !!state.cards[id]) => out.push({ type, level, id, make, seen });
  for (const L of course(lang).levels) {
    if (!L.available) continue;
    for (const u of L.units) {
      const did = key => !!state.lessons[`${lang}:${u.id}:${key}`];
      u.vocab.forEach(v => add('vocab', L.id, v.id, () => X.vocabExercise(v)));
      u.sentences.forEach((s, i) => {
        // Cada frase ilustra un punto gramatical (mismo reparto que en las lecciones).
        const g = u.grammar[Math.floor(i * u.grammar.length / u.sentences.length)];
        add('sentences', L.id, s.id, () => X.sentenceExercise(s, pick(X.speakingOn() ? ['listen', 'read', 'speak'] : ['listen', 'read'])));
        add('grammar', L.id, s.id, () => withGrammar(X.sentenceExercise(s, s.tokens.some(t => t.p) ? pick(['particle', 'particle', 'order']) : 'order'), g));
      });
      // Los ejemplos de transformación (go → went) no tienen tarjeta.
      u.grammar.forEach((g, gi) => g.examples.forEach((ex, k) => {
        if (ex.jp.includes('→')) add('grammar', L.id, `${lang}:g:${u.id}:${gi}:${k}`, () => withGrammar(X.exampleExercise(ex, g.examples), g), did(`g${gi}`) || did('test'));
      }));
      add('dialogue', L.id, `${lang}:d:${u.id}`, () => X.dialogueLineExercise(u.dialogue), did('dlg') || did('test'));
    }
  }
  if (lang === 'en') for (const x of englishPools()) add(x.type, x.level, x.id, () => englishLookup(x.id));
  if (lang === 'fr') for (const x of frenchPools()) add(x.type, x.level, x.id, () => frenchLookup(x.id));
  if (lang === 'ja') for (const K of KANJI_LEVELS) for (const x of kanjiOfLevel(K.id)) add('kanji', JLPT[K.id], `ja:j:${x.k}`, () => kanjiLookup(`ja:j:${x.k}`));
  return out;
}

/** Añade a la corrección un desplegable con la explicación del punto gramatical. */
function withGrammar(item, g) {
  const brief = item.answer;
  return { ...item, brief, answer: `${brief}<details class="mix-gram"><summary>📘 ${ruby(g.title)}</summary><div>${rubyHtml(g.explain)}</div></details>` };
}

const filtered = (all, p) => all.filter(m => p.levels.includes(m.level) && p.types.includes(m.type) && (p.scope === 'all' || m.seen));

// ---------- Elección de preguntas ----------
function weighted(list, w) {
  let r = Math.random() * list.reduce((n, x) => n + w(x), 0);
  for (const x of list) { r -= w(x); if (r <= 0) return x; }
  return list.at(-1);
}
const isDue = m => { const c = state.cards[m.id]; return !!c && c.state !== 'new' && c.due <= Date.now(); };
/** Cuánto conviene repasarlo: pesa más lo fallado, lo pendiente y lo poco consolidado. */
function need(m) {
  const c = state.cards[m.id];
  if (!c) return 1;
  return 1 + Math.min(4, state.mistakes[m.id] || 0) + (isDue(m) ? 3 : 0) + (c.s < 7 ? 1 : 0);
}
function choose(pool, size) {
  const used = new Set(), got = {}, chosen = [];
  while (chosen.length < size) {
    const free = pool.filter(m => !used.has(m.id));
    if (!free.length) break;
    // El tipo que va más atrasado respecto a su parte.
    const types = shuffle([...new Set(free.map(m => m.type))]);
    const t = types.reduce((a, b) => ((got[b] || 0) + 1) / TYPES[b].weight < ((got[a] || 0) + 1) / TYPES[a].weight ? b : a);
    got[t] = (got[t] || 0) + 1;
    // El nivel: la raíz evita que el nivel con más material se lo lleve todo.
    const byLevel = {};
    const mine = free.filter(m => m.type === t);
    // Más de la mitad de las veces sale algo fallado o pendiente (si lo hay); el resto, de todo.
    const hot = mine.filter(m => state.mistakes[m.id] || isDue(m));
    (hot.length && Math.random() < 0.6 ? hot : mine).forEach(m => { (byLevel[m.level] ||= []).push(m); });
    const lv = weighted(Object.keys(byLevel), l => Math.sqrt(byLevel[l].length));
    const m = weighted(byLevel[lv], need);
    used.add(m.id);
    chosen.push(m);
  }
  return shuffle(chosen);
}

// ---------- Pantallas ----------
const chip = (attr, val, on, label) => `<button class="chip ${on ? 'active' : ''}" type="button" data-${attr}="${val}" aria-pressed="${on}">${label}</button>`;

export function renderMixed() {
  const lang = state.settings.lang;
  const all = material(lang);
  const p = loadPrefs(lang);
  const el = app();
  const draw = () => {
    const pool = filtered(all, p);
    const n = new Set(pool.map(m => m.id)).size;
    const seen = all.some(m => m.seen);
    el.innerHTML = `<a href="#/repaso" class="small">← Repaso</a><h1>🎲 Repaso mixto</h1>
      <p class="muted">Una sesión que mezcla niveles y tipos de ejercicio. Sale más lo que has fallado, lo pendiente y lo que aún no dominas.</p>
      <div class="card">
        <b>¿Qué entra?</b>
        <div class="level-tabs" style="margin-top:8px">${chip('scope', 'seen', p.scope === 'seen', 'Lo que ya he visto')}${chip('scope', 'all', p.scope === 'all', 'Todo el curso')}</div>
        <p class="small muted" style="margin-top:0">${p.scope === 'all' ? 'También saldrán cosas que no has estudiado. Lo nuevo que falles se añade a tu repaso.' : 'Solo lo que has estudiado en las lecciones y las prácticas.'}</p>
        <b>Niveles</b>
        <div class="level-tabs" style="margin-top:8px">${levelsFor(lang).map(l => chip('level', l, p.levels.includes(l), l)).join('')}</div>
        <b>Ejercicios</b>
        <div class="level-tabs" style="margin-top:8px">${typesFor(lang).map(t => chip('type', t, p.types.includes(t), `${TYPES[t].icon} ${TYPES[t].name}`)).join('')}</div>
        <b>Preguntas</b>
        <div class="level-tabs" style="margin:8px 0 0">${SIZES.map(s => chip('size', s, p.size === s, s)).join('')}</div>
      </div>
      <button class="btn primary block" id="go" ${n ? '' : 'disabled'}>▶️ Empezar (${Math.min(p.size, n)} preguntas)</button>
      <p class="small muted" style="text-align:center">${n ? `${n} elementos disponibles con esta selección`
        : !seen ? 'Todavía no has estudiado nada de este idioma. Elige «Todo el curso» o haz una lección primero.'
        : 'Con esta selección no hay nada que ya hayas visto. Añade niveles o ejercicios, o elige «Todo el curso».'}</p>`;
    const on = (attr, fn) => el.querySelectorAll(`[data-${attr}]`).forEach(b => b.addEventListener('click', () => { fn(b.dataset[attr]); savePrefs(lang, p); draw(); }));
    // Siempre queda al menos uno elegido; se conserva el orden de la lista.
    const toggle = (key, order) => v => {
      const next = p[key].includes(v) ? p[key].filter(x => x !== v) : [...p[key], v];
      if (next.length) p[key] = order.filter(x => next.includes(x));
    };
    on('scope', v => { p.scope = v; });
    on('size', v => { p.size = +v; });
    on('level', toggle('levels', levelsFor(lang)));
    on('type', toggle('types', typesFor(lang)));
    el.querySelector('#go').addEventListener('click', () => start(lang, p));
  };
  draw();
}

function start(lang, p) {
  const chosen = choose(filtered(material(lang), p), p.size);
  const log = [];   // primera respuesta a cada pregunta
  const items = chosen.map(m => {
    const item = m.make();
    if (!item) return null;
    const render = item.render;
    let answered = false;
    item.render = (el, done) => {
      render(el, res => {
        if (!answered && !res.info) { answered = true; log.push({ m, ok: res.correct, html: item.brief || item.answer }); }
        done(res);
      });
      el.insertAdjacentHTML('afterbegin', `<div class="row" style="gap:6px;margin-bottom:8px"><span class="badge">${m.level}</span><span class="badge gray">${TYPES[m.type].icon} ${TYPES[m.type].name}</span></div>`);
    };
    return item;
  }).filter(Boolean);
  if (!items.length) { renderMixed(); return; }
  /** Lo nuevo que se ha fallado pasa al repaso normal. */
  const keepNew = () => {
    const fresh = log.filter(x => !x.ok && !state.cards[x.m.id] && !/:(g|d):/.test(x.m.id));
    addCards(fresh.map(x => ({ id: x.m.id, meta: { type: x.m.id.split(':')[1] } })));
    fresh.forEach(x => review(x.m.id, Grade.Again));
    return fresh.length;
  };
  runSession(app(), items, {
    srs: true,
    onQuit: () => { keepNew(); renderMixed(); },
    onFinish: r => { const added = keepNew(); addXp(Math.max(5, r.correct), 'review'); summary(r, log, added, lang, p); },
  });
  window.scrollTo(0, 0);
}

function summary({ root, pct, correct, wrong }, log, added, lang, p) {
  const group = (key, order, label) => order.map(k => {
    const xs = log.filter(x => x.m[key] === k);
    if (!xs.length) return '';
    const ok = xs.filter(x => x.ok).length;
    return `<div style="margin:8px 0"><div class="row spread small"><span>${label(k)}</span><b>${ok}/${xs.length}</b></div><div class="progress"><div style="width:${Math.round(ok / xs.length * 100)}%"></div></div></div>`;
  }).join('');
  const bad = log.filter(x => !x.ok);
  root.innerHTML = `
    <div class="card" style="text-align:center"><div style="font-size:3rem">🎲</div><h1>¡Repaso mixto terminado!</h1>
      <p>${pct}% de aciertos (${correct} de ${correct + wrong}).</p>
      ${added ? `<p class="small muted">${added === 1 ? 'Un elemento nuevo que has fallado se ha añadido' : `${added} elementos nuevos que has fallado se han añadido`} a tu repaso.</p>` : ''}
      <div class="grid" style="gap:8px"><button class="btn primary block" id="again">Otra ronda</button><button class="btn block" id="conf">Cambiar la selección</button><a class="btn block" href="#/repaso">Volver al repaso</a></div></div>
    <div class="grid grid-2">
      <div class="card"><b>Por ejercicio</b>${group('type', typesFor(lang), t => `${TYPES[t].icon} ${TYPES[t].name}`)}</div>
      <div class="card"><b>Por nivel</b>${group('level', levelsFor(lang), esc)}</div>
    </div>
    ${bad.length ? `<h2>Lo que has fallado</h2><div class="card">${bad.map(x => `<div class="vocab-item"><span class="badge gray">${x.m.level}</span><div class="jp" style="flex:1;min-width:0">${x.html}</div></div>`).join('')}</div>` : ''}`;
  root.querySelector('#again').addEventListener('click', () => start(lang, p));
  root.querySelector('#conf').addEventListener('click', renderMixed);
  window.scrollTo(0, 0);
}
