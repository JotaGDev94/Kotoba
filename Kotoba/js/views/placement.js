// Prueba de nivel adaptativa (japonés e inglés). Tres fases:
//  1. locate: 4 preguntas rápidas por nivel, de A1 hacia arriba, hasta que el alumno falla.
//  2. block:  prueba completa del nivel estimado (vocabulario, kanji, gramática, lectura y audición). Con ≥ 70 % se sube
//             un nivel y con menos se baja, hasta encontrar el nivel superado y el primero sin superar.
//  3. unit:   búsqueda por tramos dentro del nivel recomendado para aconsejar una unidad concreta.
// El estado de la prueba es JSON puro: se guarda tras cada respuesta y se puede continuar otro día.
import { state, save, addXp } from '../store.js';
import { course, joinTokens } from '../../data/courses.js';
import { langInfo } from '../langs.js';
import { kanjiUpTo, kanjiOfLevel, LOOKALIKE } from '../../data/ja/kanji.js';
import { PLACEMENT_GRAMMAR_N5 } from '../../data/ja/placement.js';
import { READING_N5, LISTENING_N5 } from '../../data/ja/exam-n5.js';
import { GRAMMAR_N4, READING_SHORT_N4, READING_MID_N4, LISTENING_N4 } from '../../data/ja/exam-n4.js';
import { GRAMMAR_N3, READING_SHORT_N3, READING_MID_N3, LISTENING_N3 } from '../../data/ja/exam-n3.js';
import { GRAMMAR_N2, READING_SHORT_N2, READING_MID_N2, LISTENING_N2 } from '../../data/ja/exam-n2.js';
import { GRAMMAR_N1, READING_SHORT_N1, READING_MID_N1, LISTENING_N1 } from '../../data/ja/exam-n1.js';
import { PLACEMENT_EN } from '../../data/en/placement.js';
import { PLACEMENT_FR } from '../../data/fr/placement.js';
import { makeGen, levelData, grammarQs, readQs, listeningQ } from './exam.js';
import { functionWrongs } from '../exercises.js';
import { speak, speakSequence, speakDialogue, hasVoice } from '../tts.js';
import { ruby, plain, esc, shuffle, sample, pick, normEs, uniqBy } from '../util.js';
import { setCourseLevel } from './course.js';
import { RUN_KEY, loadRun } from './placement-card.js';

const app = () => document.getElementById('app');
const IDS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const BANKS = { en: PLACEMENT_EN, fr: PLACEMENT_FR };
/** Último nivel que se puede evaluar en ese idioma. */
const lastOf = lang => BANKS[lang] ? IDS.findLastIndex(id => BANKS[lang][id]) : IDS.length - 1;
const LOCATE_PASS = 3;      // de 4
const BLOCK_PASS = 0.7;
const UNIT_PASS = 3;        // de 4
export const SKILLS = { vocab: 'Vocabulario', kanji: 'Kanji', grammar: 'Gramática', reading: 'Lectura', listening: 'Audición' };
const PHASES = { locate: 'Fase 1 de 3 · Localizando tu nivel', block: 'Fase 2 de 3 · Prueba completa', unit: 'Fase 3 de 3 · Buscando tu unidad' };

const JA = [
  { n: 'n5', grammar: PLACEMENT_GRAMMAR_N5, short: [], mid: READING_N5, listening: LISTENING_N5 },
  { n: 'n4', grammar: GRAMMAR_N4, short: READING_SHORT_N4, mid: READING_MID_N4, listening: LISTENING_N4 },
  { n: 'n3', grammar: GRAMMAR_N3, short: READING_SHORT_N3, mid: READING_MID_N3, listening: LISTENING_N3 },
  { n: 'n2', grammar: GRAMMAR_N2, short: READING_SHORT_N2, mid: READING_MID_N2, listening: LISTENING_N2 },
  { n: 'n1', grammar: GRAMMAR_N1, short: READING_SHORT_N1, mid: READING_MID_N1, listening: LISTENING_N1 },
];

// ---------- Construcción de preguntas ----------
/** Coge n elementos no usados todavía en esta prueba y los marca como usados. */
function fresh(S, list, keyOf, n) {
  const free = list.filter(x => !S.used.includes(keyOf(x)));
  const out = sample(free, n);
  S.used.push(...out.map(keyOf));
  return out;
}
function mixed(options) {
  const o = shuffle(options.map((x, k) => ({ x, k })));
  return { options: o.map(y => y.x), answer: o.findIndex(y => y.k === 0) };
}
const tag = (skill, qs) => qs.map(q => ({ skill, part: q.part, instr: q.instr, stem: q.stem, options: q.options, answer: q.answer, explain: q.explain || '', passage: q.passage || null, listening: q.listening || null }));
const big = html => `<div class="jp-big" style="font-size:1.6rem">${html}</div>`;

// Significados sueltos de una entrada («coger / tomar»), para no poner como falsa una opción que también valdría.
const senses = es => String(es).split(/[/,;(]/).map(x => normEs(x)).filter(Boolean);
/** Pregunta de vocabulario: palabra → español o español → palabra. */
function vocabQ(v, pool, toEs = true) {
  const mine = new Set(senses(v.es));
  const ok = x => x.id !== v.id && plain(x.w) !== plain(v.w) && !senses(x.es).some(s => mine.has(s));
  const same = pool.filter(x => ok(x) && x.t === v.t);
  const wrongs = uniqBy([...sample(same, 6), ...sample(pool.filter(ok), 6)], x => normEs(x.es)).slice(0, 3);
  const { options, answer } = mixed([v, ...wrongs].map(x => toEs ? esc(x.es) : ruby(x.w)));
  return { part: 'Vocabulario', instr: toEs ? '¿Qué significa?' : '¿Cómo se dice?', stem: big(toEs ? ruby(v.w) : esc(v.es)), options, answer, explain: `${ruby(v.w)} = ${esc(v.es)}` };
}
const levelUnits = (lang, i) => course(lang).levels[i].units;
const wordsOf = units => units.flatMap(u => u.vocab).filter(v => v.t !== 'exp');

// Japonés
function jaGen(i, units) {
  const all = levelData(IDS.slice(0, i + 1));
  return makeGen({
    sentences: units.flatMap(u => u.sentences), vocab: all.vocab, ctxVocab: wordsOf(levelUnits('ja', i)),
    kanjiOK: new Set(kanjiUpTo(JA[i].n).map(x => x.k)), prefer: new Set(kanjiOfLevel(JA[i].n).map(x => x.k)), lookalike: LOOKALIKE,
  });
}
const jaVocab = (S, i, n) => { const pool = wordsOf(levelUnits('ja', i)); return fresh(S, pool, v => v.id, n).map(v => vocabQ(v, pool)); };
const jaGrammar = (S, i, n) => grammarQs(fresh(S, JA[i].grammar, g => g.s, n), n).map(q => ({ ...q, part: 'Gramática' }));
function jaReading(S, i) {
  const L = JA[i];
  const texts = [...fresh(S, L.short, r => r.id + i, 2), ...fresh(S, L.mid, r => r.id + i + 'm', 1)];
  // El texto acompaña a cada una de sus preguntas (aquí salen de una en una).
  return texts.flatMap(t => readQs('Lectura', 'Lee el texto y responde.', [t]).map(q => ({ ...q, passage: t.text })));
}
function jaListening(S, i) {
  const byType = uniqBy(shuffle(JA[i].listening.filter(l => !S.used.includes(l.id))), l => l.type).slice(0, 3);
  S.used.push(...byType.map(l => l.id));
  return byType.map(l => ({ ...listeningQ(l), part: 'Audición' }));
}

// Inglés y francés
const enItem = part => ([s, ...opts]) => {
  const { options, answer } = mixed(opts.map(esc));
  return { part, instr: 'Elige la opción que completa la frase.', stem: `<div style="font-size:1.25rem">${esc(s).replace('___', '<b>______</b>')}</div>`, options, answer, explain: esc(s.replace('___', opts[0])) };
};
const enBank = (S, i, kind, n) => fresh(S, BANKS[S.lang][IDS[i]][kind], x => x[0], n).map(enItem(SKILLS[kind]));
function enReading(S, i) {
  return fresh(S, BANKS[S.lang][IDS[i]].reading, r => r.id, 1).flatMap(r => r.questions.map(([q, ...opts]) => {
    const { options, answer } = mixed(opts.map(esc));
    return { part: 'Lectura', instr: 'Lee el texto y responde.', passage: r.text, stem: `<b>${esc(q)}</b>`, options, answer };
  }));
}
function enListening(S, i) {
  return fresh(S, BANKS[S.lang][IDS[i]].listening, l => l.script[0][1], 3).map(l => {
    const { options, answer } = mixed(l.options.map(esc));
    return { part: 'Audición', instr: 'Escucha y responde.', listening: { script: l.script, q: l.q }, stem: `<b>${esc(l.q)}</b>`, options, answer, explain: l.script.map(([, t]) => esc(t)).join('<br>') };
  });
}

function locateQs(S) {
  const i = S.lvl;
  return S.lang === 'ja'
    ? [...tag('vocab', jaVocab(S, i, 2)), ...tag('grammar', jaGrammar(S, i, 2))]
    : [...tag('vocab', enBank(S, i, 'vocab', 2)), ...tag('grammar', enBank(S, i, 'grammar', 2))];
}
function blockQs(S) {
  const i = S.lvl;
  if (S.lang === 'ja') {
    const g = jaGen(i, levelUnits('ja', i));
    return [
      ...tag('vocab', [...jaVocab(S, i, 2), ...g.bunmyaku(2)]), ...tag('kanji', g.yomi(3)),
      ...tag('grammar', [...jaGrammar(S, i, 4), ...g.star(1)]), ...tag('reading', jaReading(S, i)),
      ...(S.audio ? tag('listening', jaListening(S, i)) : []),
    ];
  }
  return [
    ...tag('vocab', enBank(S, i, 'vocab', 5)), ...tag('grammar', enBank(S, i, 'grammar', 6)),
    ...tag('reading', enReading(S, i)), ...(S.audio ? tag('listening', enListening(S, i)) : []),
  ];
}

// --- Fase 3: tramos de unidades ---
function chunksOf(units) {
  const n = Math.min(6, Math.max(3, Math.round(units.length / 4)));
  return [...Array(n).keys()].map(k => units.slice(Math.floor(k * units.length / n), Math.floor((k + 1) * units.length / n)));
}
function unitQs(S) {
  const all = levelUnits(S.lang, S.startLvl);
  const units = chunksOf(all)[S.unit.mid];
  const pool = wordsOf(all);
  const words = fresh(S, wordsOf(units), v => v.id, 3);
  const qs = words.map((v, k) => vocabQ(v, pool, k < 2));
  if (S.lang === 'ja') qs.push(...jaGen(S.startLvl, units).star(1).map(q => ({ ...q, g: 1 })));
  else {
    const cands = units.flatMap(u => u.sentences).filter(s => s.tokens.some(t => t.p && !/^(a|an|the|some|any)$/i.test(t.t)));
    const [s] = fresh(S, cands, x => x.id, 1);
    if (s) {
      const bi = pick(s.tokens.map((t, k) => t.p && !/^(a|an|the|some|any)$/i.test(t.t) ? k : -1).filter(k => k >= 0));
      const { options, answer } = mixed([s.tokens[bi].t, ...(s.tokens[bi].w || functionWrongs(s.tokens[bi].t, S.lang))].map(esc));
      qs.push({ g: 1, part: 'Gramática', instr: 'Elige la palabra que falta.', stem: `<div style="font-size:1.25rem">${joinTokens(S.lang, s.tokens.map((t, k) => k === bi ? '<b>______</b>' : esc(t.t)))}</div><div class="small muted">${esc(s.es)}</div>`, options, answer, explain: esc(s.full) });
    }
  }
  return qs.flatMap(q => tag(q.g ? 'grammar' : 'vocab', [q]));
}

// ---------- Motor de la prueba ----------
export function newTest(lang, audio) {
  const S = { v: 1, lang, audio, phase: 'locate', lvl: 0, qs: [], i: 0, log: [], blocks: {}, used: [], startLvl: null, passed: -1, unit: null, unitId: null };
  S.qs = locateQs(S);
  return S;
}
/** Apunta la respuesta (índice, o null si «No lo sé») y prepara la siguiente pregunta. */
export function answerTest(S, a) {
  const q = S.qs[S.i];
  S.log.push({ phase: S.phase, lvl: S.lvl, skill: q.skill, ok: a === q.answer, a, q: { part: q.part, stem: q.stem, options: q.options, answer: q.answer, explain: q.explain } });
  S.i++;
  if (S.i < S.qs.length) return S;
  const batch = S.log.slice(-S.qs.length);
  const ok = batch.filter(x => x.ok).length;
  S.i = 0;
  if (S.phase === 'locate') {
    if (ok >= LOCATE_PASS && S.lvl < lastOf(S.lang)) { S.lvl++; S.qs = locateQs(S); } else { S.phase = 'block'; S.qs = blockQs(S); }
  } else if (S.phase === 'block') {
    const pass = ok / batch.length >= BLOCK_PASS;
    S.blocks[S.lvl] = { ok, n: batch.length, pass };
    if (pass) S.passed = Math.max(S.passed, S.lvl);
    const next = pass ? S.lvl + 1 : S.lvl - 1;
    if (next >= 0 && next <= lastOf(S.lang) && !S.blocks[next]) { S.lvl = next; S.qs = blockQs(S); } else endLevels(S);
  } else {
    if (ok >= UNIT_PASS) S.unit.lo = S.unit.mid + 1; else S.unit.hi = S.unit.mid;
    nextChunk(S);
  }
  return S;
}
function endLevels(S) {
  S.startLvl = S.passed + 1;
  const lvl = course(S.lang).levels[S.startLvl];
  if (!lvl || !lvl.available) { S.phase = 'done'; return; }
  // Muy pocos aciertos en A1: se empieza por el principio sin más preguntas.
  if (S.startLvl === 0 && S.blocks[0] && S.blocks[0].ok / S.blocks[0].n < 0.35) { S.unitId = lvl.units[0].id; S.phase = 'done'; return; }
  S.phase = 'unit';
  S.lvl = S.startLvl;
  S.unit = { lo: 0, hi: chunksOf(lvl.units).length };
  nextChunk(S);
}
function nextChunk(S) {
  const { lo, hi } = S.unit;
  const chunks = chunksOf(levelUnits(S.lang, S.startLvl));
  if (lo >= hi) { S.unitId = chunks[Math.min(lo, chunks.length - 1)][0].id; S.phase = 'done'; return; }
  S.unit.mid = Math.floor((lo + hi) / 2);
  S.qs = unitQs(S);
}

// ---------- Pantallas ----------
const saveRun = S => { try { localStorage.setItem(RUN_KEY, JSON.stringify(S)); } catch {} };
const clearRun = () => { try { localStorage.removeItem(RUN_KEY); } catch {} };
const levelName = (lang, i) => { const l = course(lang).levels[i]; return lang === 'ja' ? `${l.id} (${l.exam})` : l.id; };
/** ¿Ha superado todo lo que cubre el curso (hasta C1)? */
const isTop = S => S.passed === IDS.length - 1;

export function renderPlacement() {
  const lang = state.settings.lang;
  const c = course(lang);
  const run = loadRun();
  const pending = run && run.lang === lang && run.phase !== 'done' ? run : null;
  const P = state.placement?.[lang] || {};
  const start = c.levels.flatMap(l => l.units).find(u => u.id === P.start);
  const voice = hasVoice(lang);
  const el = app();
  el.innerHTML = `
    <a href="#/curso" class="small">← Curso</a>
    <h1>🧭 Prueba de nivel ${c.flag}</h1>
    <p class="muted">${lastOf(lang) ? `Averigua tu nivel de ${esc(c.name.toLowerCase())}, de A1 a ${IDS[lastOf(lang)]}, y en qué unidad te conviene empezar.` : `Averigua si ya dominas el A1 de ${esc(c.name.toLowerCase())} o en qué unidad te conviene empezar. Crecerá con cada nivel nuevo del curso.`}</p>
    ${pending ? `<div class="card banner"><b>Tienes una prueba a medias</b><p class="small">Llevas ${pending.log.length} preguntas respondidas.</p><a class="btn primary" href="#/nivel/test">Continuar</a></div>` : ''}
    <div class="card">
      <h3 style="margin-top:0">Cómo funciona</h3>
      <ol class="small">
        <li><b>Localización:</b> preguntas rápidas que van subiendo de nivel.</li>
        <li><b>Prueba completa</b> de tu nivel: ${lang === 'ja' ? 'vocabulario, kanji, gramática, lectura y audición' : 'vocabulario, gramática, lectura y audición'}. Se adapta: sube o baja según tus respuestas.</li>
        <li><b>Punto de partida:</b> unas pocas preguntas más para encontrar tu unidad.</li>
      </ol>
      <p class="small muted">Suele tener entre ${lastOf(lang) ? '40 y 90' : '20 y 35'} preguntas, según tu nivel. No hay tiempo límite y puedes parar y seguir otro día. Si no sabes una, pulsa «No lo sé»: adivinar te pondría en un nivel demasiado alto.</p>
      <label class="switch"><input type="checkbox" id="plAudio" ${voice ? 'checked' : ''}> 🎧 Incluir audición${voice ? '' : ' (tu dispositivo no tiene voz para este idioma)'}</label>
      <div class="grid" style="gap:8px;margin-top:10px">
        <button class="btn ${pending ? '' : 'primary'} block" id="plGo">${pending ? 'Empezar una prueba nueva' : 'Empezar la prueba'}</button>
        <a class="btn block" href="${lang === 'ja' ? '#/kana/hiragana' : `#/unidad/${c.levels[0].units[0].id}`}">Empiezo desde cero, no la necesito</a>
      </div>
    </div>
    ${start ? `<div class="card soft"><b>Tu punto de partida:</b> ${start.icon} ${esc(start.title)} (${start.level})<div style="margin-top:8px"><button class="btn small" id="plClear">Quitar y seguir desde la primera unidad</button></div></div>` : ''}
    ${P.results?.length ? `<h2>Resultados anteriores</h2><table class="scores"><tr><th>Fecha</th><th>Resultado</th><th>Aciertos</th></tr>${P.results.slice().reverse().map(r => `<tr><td>${new Date(r.date).toLocaleDateString('es-ES')}</td><td>${esc(r.label)}</td><td>${r.ok}/${r.n}</td></tr>`).join('')}</table>` : ''}`;
  el.querySelector('#plGo').addEventListener('click', () => {
    if (pending && !confirm('Se perderá la prueba que tienes a medias. ¿Empezar otra?')) return;
    saveRun(newTest(lang, el.querySelector('#plAudio').checked));
    location.hash = '#/nivel/test';
  });
  el.querySelector('#plClear')?.addEventListener('click', () => { state.placement[lang].start = null; save(); renderPlacement(); });
}

export function renderPlacementTest() {
  const S = loadRun();
  if (!S || S.lang !== state.settings.lang || S.phase === 'done') { location.replace('#/nivel'); return; }
  const el = app();

  function draw() {
    const q = S.qs[S.i];
    let sel = null, plays = 0;
    el.innerHTML = `
      <div class="ex-head">
        <a class="icon-btn" href="#/nivel" aria-label="Salir (se guarda)">✕</a>
        <div class="progress"><div style="width:${(S.i / S.qs.length) * 100}%"></div></div>
        <span class="small muted">${S.i + 1}/${S.qs.length}</span>
      </div>
      <p class="small muted" style="margin:4px 0 10px">${PHASES[S.phase]}</p>
      ${q.passage ? `<div class="card soft ${S.lang === 'ja' ? 'jp' : ''}" style="white-space:pre-wrap;line-height:${S.lang === 'ja' ? 2 : 1.7}">${S.lang === 'ja' ? ruby(q.passage) : esc(q.passage)}</div>` : ''}
      <div class="card">
        <div class="prompt">${esc(q.part)} · ${esc(q.instr)}</div>
        ${q.listening ? `<div class="row" style="margin:8px 0"><button class="btn small" id="plPlay">▶️ Escuchar</button><span class="small muted" id="plPlays">Puedes oírlo dos veces</span></div>` : ''}
        <div style="margin:10px 0 14px">${q.stem}</div>
        <div class="choices">${q.options.map((o, k) => `<button class="choice ${S.lang === 'ja' ? 'jp' : ''}" data-a="${k}">${o}</button>`).join('')}</div>
      </div>
      <div class="footer-actions row"><button class="btn" id="plSkip">No lo sé</button><button class="btn primary" id="plNext" style="flex:1" disabled>Siguiente</button></div>`;
    const next = el.querySelector('#plNext');
    el.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
      sel = +b.dataset.a;
      el.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('selected', x === b));
      next.disabled = false;
    }));
    el.querySelector('#plPlay')?.addEventListener('click', async e => {
      const btn = e.currentTarget;
      if (plays >= 2) return;
      plays++;
      btn.disabled = true;
      el.querySelector('#plPlays').textContent = `${plays}/2`;
      const l = q.listening;
      await speakDialogue(l.script);
      if (S.lang === 'ja') {
        const rest = l.speakOptions ? l.options.map((o, k) => `${k + 1}。${o}`) : [];
        if (l.script.length) rest.push(l.q);
        await speakSequence(rest);
      } else await speak(l.q);
      btn.disabled = plays >= 2;
    });
    const go = a => {
      speechSynthesis?.cancel();
      answerTest(S, a);
      if (S.phase === 'done') { finish(); return; }
      saveRun(S);
      draw();
      window.scrollTo(0, 0);
    };
    next.addEventListener('click', () => { if (sel !== null) go(sel); });
    el.querySelector('#plSkip').addEventListener('click', () => go(null));
  }

  function finish() {
    clearRun();
    const r = resultOf(S);
    state.placement ||= {};
    const P = state.placement[S.lang] ||= { start: null, results: [] };
    P.results = [...(P.results || []), r].slice(-10);
    save();
    addXp(20, 'lesson');
    drawResult(S, r);
  }
  draw();
}

export function resultOf(S) {
  const label = S.passed < 0 ? 'Empezando A1' : `${levelName(S.lang, S.passed)} superado`;
  return { date: Date.now(), label, passed: S.passed, unit: S.unitId, audio: S.audio, ok: S.log.filter(x => x.ok).length, n: S.log.length };
}

function drawResult(S, r) {
  const el = app();
  const lang = S.lang;
  const c = course(lang);
  const levels = Object.keys(S.blocks).map(Number).sort();
  const full = S.log.filter(x => x.phase === 'block');
  const cell = (lvl, sk) => { const xs = full.filter(x => x.lvl === lvl && x.skill === sk); return xs.length ? `${xs.filter(x => x.ok).length}/${xs.length}` : '—'; };
  const skills = Object.keys(SKILLS).filter(sk => full.some(x => x.skill === sk));
  const pct = sk => { const xs = full.filter(x => x.skill === sk); return xs.filter(x => x.ok).length / xs.length; };
  const ranked = [...skills].sort((a, b) => pct(b) - pct(a));
  const unit = S.unitId && c.levels.flatMap(l => l.units).find(u => u.id === S.unitId);
  const next = c.levels[S.startLvl];
  const wrong = S.log.filter(x => !x.ok);
  const title = isTop(S) ? `¡Dominas el ${levelName(lang, S.passed)}!` : S.passed < 0 ? 'Estás empezando el A1' : `Tienes un ${levelName(lang, S.passed)}`;
  const advice = unit ? `Te recomiendo empezar en el nivel <b>${esc(levelName(lang, S.startLvl))}</b>, por esta unidad:`
    : isTop(S) ? 'Ya superas todo lo que cubre el curso. Mantén el nivel con los simulacros, el repaso y la práctica con IA.'
    : `Lo siguiente para ti sería el <b>${esc(next.id)}</b>, que todavía no está en el curso. Mientras tanto te servirán las secciones de ${lang === 'fr' ? 'conjugación, género y falsos amigos' : 'verbos irregulares, phrasal verbs y falsos amigos'} (en Curso) y la práctica con IA.`;
  el.innerHTML = `
    <div class="card" style="text-align:center">
      <div style="font-size:3rem">🧭</div>
      <h1>${esc(title)}</h1>
      <p>${advice}</p>
      ${unit ? `<div class="card soft"><b>${unit.icon} ${esc(unit.title)}</b><div class="small muted">${ruby(unit.jp)}</div></div>
        ${lang === 'ja' && S.startLvl === 0 && unit.id === c.levels[0].units[0].id ? '<p class="small muted">Si aún no lees hiragana y katakana, empieza por ahí: están en Curso.</p>' : ''}
        <button class="btn primary block" id="plApply">Empezar desde aquí</button>` : ''}
      <p class="small muted" style="margin-bottom:0">${unit ? 'Inicio te propondrá las lecciones a partir de esa unidad. No se borra ni se bloquea nada.' : ''}</p>
    </div>
    <h2>Tus resultados</h2>
    <div class="card" style="overflow-x:auto"><table class="scores"><tr><th></th>${levels.map(l => `<th>${esc(levelName(lang, l))}</th>`).join('')}</tr>
      ${skills.map(sk => `<tr><td>${SKILLS[sk]}</td>${levels.map(l => `<td>${cell(l, sk)}</td>`).join('')}</tr>`).join('')}
      <tr><td><b>Total</b></td>${levels.map(l => { const b = S.blocks[l]; return `<td><b>${Math.round(b.ok / b.n * 100)} %</b> ${b.pass ? '✅' : '❌'}</td>`; }).join('')}</tr></table>
      <p class="small muted" style="margin-bottom:0">Un nivel se supera con el ${BLOCK_PASS * 100} %.${pct(ranked[0]) - pct(ranked.at(-1)) >= 0.2 ? ` Tu punto fuerte: ${SKILLS[ranked[0]].toLowerCase()}. Lo que más te conviene trabajar: ${SKILLS[ranked.at(-1)].toLowerCase()}.` : ''}${S.audio ? '' : ' La prueba no incluyó audición.'}</p>
    </div>
    <p class="small muted">Es una estimación orientativa, no una nota oficial ${langInfo(lang).official}. No mide cómo hablas ni cómo escribes.</p>
    <details class="card"><summary><b>Revisar mis fallos (${wrong.length})</b></summary>
      ${wrong.map(x => `<div style="margin-top:14px"><div class="small muted">${esc(IDS[x.lvl])} · ${esc(x.q.part)}</div><div style="margin:6px 0">${x.q.stem}</div>
        <div class="feedback bad small">Tu respuesta: ${x.a === null ? 'No lo sé' : x.q.options[x.a]}</div>
        <div class="feedback ok small" style="margin-top:6px">Correcta: ${x.q.options[x.q.answer]}${x.q.explain ? `<div style="margin-top:4px">${x.q.explain}</div>` : ''}</div></div>`).join('<hr>') || '<p>¡Ningún fallo!</p>'}
    </details>
    <a class="btn block" href="#/nivel">Volver</a>`;
  el.querySelector('#plApply')?.addEventListener('click', () => {
    state.placement[lang].start = unit.id;
    save();
    setCourseLevel(lang, unit.level);
    location.hash = `#/unidad/${unit.id}`;
  });
  window.scrollTo(0, 0);
}
