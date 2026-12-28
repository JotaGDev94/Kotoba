// Pantallas del curso: mapa de unidades, unidad, lecciones y kana.
import { course, lessonsOf, INDEX } from '../../data/courses.js';
import { KANA, flatKana } from '../../data/ja/kana.js';
import { state, save, addXp } from '../store.js';
import { addCards } from '../srs.js';
import { runSession } from '../runner.js';
import { ruby, esc, shuffle, sample } from '../util.js';
import * as X from '../exercises.js';
import { kanjiProgress } from './kanji.js';
import { englishBlock } from './english.js';
import { frenchBlock } from './french.js';
import { placementCard } from './placement-card.js';

const app = () => document.getElementById('app');
const lessonKey = (unit, l) => `${unit.lang}:${unit.id}:${l.key}`;

export function unitProgress(unit) {
  const ls = lessonsOf(unit);
  const done = ls.filter(l => state.lessons[lessonKey(unit, l)]).length;
  return { done, total: ls.length, complete: !!state.lessons[`${unit.lang}:${unit.id}:test`]?.passed };
}

/** Siguiente lección recomendada: la primera sin hacer desde la unidad que aconsejó la prueba de nivel (si la hay). */
export function nextLesson(lang) {
  const units = course(lang).levels.flatMap(l => l.units);
  const from = Math.max(0, units.findIndex(u => u.id === state.placement?.[lang]?.start));
  for (const u of [...units.slice(from), ...units.slice(0, from)]) {
    const ls = lessonsOf(u);
    const l = ls.find(l => !state.lessons[lessonKey(u, l)]);
    if (l) return { unit: u, lesson: l, index: ls.indexOf(l) };
  }
  return null;
}

export function kanaProgress(script) {
  const all = flatKana(script);
  return { learned: all.filter(k => state.cards[`ja:k:${script}:${k.k}`]).length, total: all.length };
}

// ---------- Mapa del curso ----------
// Nivel elegido en el selector (preferencia de este navegador; si no hay, el nivel en el que vas).
const courseLevelKey = lang => `kotoba:courseLevel:${lang}`;
const courseLevelMem = {};   // por si localStorage no está disponible (modo privado)
export function setCourseLevel(lang, id) { courseLevelMem[lang] = id; try { localStorage.setItem(courseLevelKey(lang), id); } catch {} }
function currentCourseLevel(lang) {
  const levels = course(lang).levels.filter(l => l.available);
  let v = courseLevelMem[lang] || null;
  if (!v) try { v = localStorage.getItem(courseLevelKey(lang)); } catch {}
  if (levels.some(l => l.id === v)) return v;
  const nl = nextLesson(lang);
  return nl ? nl.unit.level : (levels[0]?.id || 'A1');
}

export function renderCourse() {
  const lang = state.settings.lang;
  const c = course(lang);
  const el = app();
  const sel = currentCourseLevel(lang);
  const levelDone = lvl => lvl.units.filter(u => unitProgress(u).complete).length;
  el.innerHTML = `
    <h1>${c.flag} ${esc(c.name)} <span class="muted jp" style="font-size:1rem">${esc(c.native)}</span></h1>
    <p class="muted">Sigue el orden recomendado, pero puedes abrir cualquier unidad cuando quieras: no hay nada bloqueado.</p>
    <a class="card unit" href="#/diccionario"><div class="num">📖</div><div><div class="title">Diccionario</div><div class="small muted">Busca cualquier palabra del curso</div></div></a>
    ${placementCard(lang)}
    ${lang === 'ja' ? kanaBlock() : lang === 'en' ? englishBlock() : lang === 'fr' ? frenchBlock() : ''}
    <div class="level-tabs" role="tablist" style="margin-top:18px">
      ${c.levels.map(lvl => `<button class="chip ${lvl.id === sel ? 'active' : ''}" role="tab" aria-selected="${lvl.id === sel}" data-level="${lvl.id}" ${lvl.available ? '' : 'disabled title="Próximamente"'}>${lvl.id} <span class="small muted">${esc(lvl.exam)}</span></button>`).join('')}
    </div>
    ${c.levels.filter(lvl => lvl.id === sel).map(lvl => `
      <h2>Nivel ${lvl.id} <span class="badge">${esc(c.exam)} ${esc(lvl.exam)}</span> <span class="muted small">${esc(lvl.title)} · ${levelDone(lvl)}/${lvl.units.length} unidades</span></h2>
      ${lvl.available ? lvl.units.map((u, i) => {
        const p = unitProgress(u);
        return `<a class="card unit ${p.complete ? 'done' : ''}" href="#/unidad/${u.id}">
          <div class="num">${p.complete ? '✓' : i + 1}</div>
          <div style="flex:1">
            <div class="title">${u.icon} ${esc(u.title)} <span class="jp muted small">${esc(u.jp)}</span></div>
            <div class="progress" style="margin-top:6px"><div style="width:${(p.done / p.total) * 100}%"></div></div>
          </div>
          <div class="small muted">${p.done}/${p.total}</div>
        </a>`;
      }).join('') : `<div class="card soft muted">Próximamente.</div>`}
    `).join('')}
    ${c.levels.some(l => !l.available) ? `<p class="small muted">Próximamente: ${c.levels.filter(l => !l.available).map(l => `${l.id} (${esc(l.exam)})`).join(', ')}.</p>` : ''}`;
  el.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => {
    setCourseLevel(lang, b.dataset.level);
    renderCourse();
  }));
}

function kanaBlock() {
  const h = kanaProgress('hiragana'), k = kanaProgress('katakana'), j = kanjiProgress();
  return `<div class="grid grid-2">
    <a class="card unit" href="#/kana/hiragana"><div class="num">あ</div><div><div class="title">Hiragana</div><div class="small muted">${h.learned}/${h.total} vistos</div></div></a>
    <a class="card unit" href="#/kana/katakana"><div class="num">ア</div><div><div class="title">Katakana</div><div class="small muted">${k.learned}/${k.total} vistos</div></div></a>
  </div>
  <a class="card unit" href="#/kanji"><div class="num">漢</div><div><div class="title">Kanji N5 · N4 · N3 · N2 · N1</div><div class="small muted">${j.learned}/${j.total} vistos · trazos animados y práctica a mano</div></div></a>`;
}

// ---------- Unidad ----------
export function renderUnit(unitId) {
  const lang = state.settings.lang;
  const u = INDEX.units[`${lang}:${unitId}`];
  if (!u) { app().innerHTML = '<p>Unidad no encontrada.</p>'; return; }
  setCourseLevel(lang, u.level);
  const ls = lessonsOf(u);
  const el = app();
  el.innerHTML = `
    <a href="#/curso" class="small">← Curso</a>
    <h1>${u.icon} ${esc(u.title)}</h1>
    <p class="jp muted" style="font-size:1.2rem;margin-top:-8px">${esc(u.jp)}</p>
    <div class="card soft"><b>Objetivo:</b> ${esc(u.goal)}</div>
    <h2>Lecciones</h2>
    ${ls.map((l, i) => {
      const r = state.lessons[lessonKey(u, l)];
      const icon = { vocab: '🔤', grammar: '📐', dialogue: '💬', test: '🏁' }[l.type];
      return `<a class="card unit ${r ? 'done' : ''}" href="#/leccion/${u.id}/${i}">
        <div class="num">${r ? '✓' : icon}</div>
        <div style="flex:1"><div class="title">${ruby(l.title)}</div>
        ${r ? `<div class="small muted">Mejor nota: ${r.best}%${l.type === 'test' ? (r.passed ? ' · aprobado' : ' · necesitas 80%') : ''}</div>` : ''}</div>
      </a>`;
    }).join('')}
    <h2>Material de la unidad</h2>
    <details class="card"><summary><b>Vocabulario (${u.vocab.length})</b></summary>
      <div class="vocab-list" style="margin-top:10px">${u.vocab.map(v => `<div class="vocab-item">${X.sayBtn(v.w)}<span class="jp">${ruby(v.w)}</span><span>${esc(v.es)}</span></div>`).join('')}</div>
    </details>
    <details class="card"><summary><b>Gramática (${u.grammar.length})</b></summary>
      ${u.grammar.map(g => `<div style="margin-top:14px">${X.grammarHtml(g)}</div>`).join('<hr>')}
    </details>
    <details class="card"><summary><b>Diálogo</b></summary><div style="margin-top:10px">${X.dialogueHtml(u.dialogue)}</div></details>
    <div class="row"><a class="btn" href="#/repaso/unidad/${u.id}">🔁 Repasar esta unidad</a><a class="btn" href="#/ia/practica/${u.id}">✨ Ejercicios nuevos con IA</a></div>`;
}

// ---------- Construcción de lecciones ----------
function sentencesForGrammar(u, gi) {
  const G = u.grammar.length, S = u.sentences.length;
  return u.sentences.filter((_, i) => Math.floor(i * G / S) === gi);
}

export function buildLesson(u, l) {
  const items = [];
  if (l.type === 'vocab') {
    addCards(l.vocab.map(v => ({ id: v.id, meta: { type: 'v' } })));
    for (let i = 0; i < l.vocab.length; i += 2) {
      const pair = l.vocab.slice(i, i + 2);
      pair.forEach(v => items.push(X.vocabIntro(v)));
      pair.forEach(v => items.push(X.vocabJp2Es(v)));
    }
    shuffle(l.vocab).forEach(v => items.push(X.vocabExercise(v, Math.random() < 0.5 ? 'es2jp' : 'listen')));
    sample(l.vocab, 3).forEach(v => items.push(X.vocabExercise(v, 'type')));
  } else if (l.type === 'grammar') {
    const gi = u.grammar.indexOf(l.grammar);
    const sents = sentencesForGrammar(u, gi);
    addCards(sents.map(s => ({ id: s.id, meta: { type: 's' } })));
    items.push(X.grammarIntro(l.grammar));
    l.grammar.examples.forEach(ex => items.push(X.exampleExercise(ex, l.grammar.examples)));
    sents.forEach(s => { items.push(X.sentenceExercise(s, 'read')); items.push(X.sentenceExercise(s, 'order')); });
    sents.filter(s => s.tokens.some(t => t.p)).forEach(s => items.push(X.sentenceExercise(s, 'particle')));
    if (X.speakingOn()) sample(sents, 1).forEach(s => items.push(X.sentenceSpeak(s)));
  } else if (l.type === 'dialogue') {
    items.push(X.dialogueIntro(u.dialogue));
    for (let i = 0; i < 4; i++) items.push(X.dialogueLineExercise(u.dialogue));
    if (X.speakingOn()) for (let i = 0; i < 2; i++) items.push(X.dialogueSpeak(u.dialogue));
    sample(u.sentences, 3).forEach(s => items.push(X.sentenceExercise(s, 'listen')));
  } else if (l.type === 'test') {
    addCards([...u.vocab.map(v => ({ id: v.id, meta: { type: 'v' } })), ...u.sentences.map(s => ({ id: s.id, meta: { type: 's' } }))]);
    sample(u.vocab, 8).forEach(v => items.push(X.vocabExercise(v)));
    sample(u.sentences, 5).forEach(s => items.push(X.sentenceExercise(s)));
    items.push(X.dialogueLineExercise(u.dialogue));
    items.push(X.dialogueLineExercise(u.dialogue));
    return shuffle(items);
  }
  return items;
}

export function renderLesson(unitId, idx) {
  const lang = state.settings.lang;
  const u = INDEX.units[`${lang}:${unitId}`];
  const ls = lessonsOf(u);
  const l = ls[+idx];
  if (!l) { location.hash = `#/unidad/${unitId}`; return; }
  const isTest = l.type === 'test';
  runSession(app(), buildLesson(u, l), {
    srs: true,
    requeueWrong: !isTest,
    onQuit: () => { location.hash = `#/unidad/${unitId}`; },
    onFinish: ({ correct, wrong, pct, root }) => {
      const key = lessonKey(u, l);
      const prev = state.lessons[key];
      const passed = !isTest || pct >= 80;
      state.lessons[key] = { date: Date.now(), score: pct, best: Math.max(prev?.best || 0, pct), passed: passed || prev?.passed };
      save();
      const xp = 10 + correct * 2;
      addXp(xp, 'lesson');
      const nextL = ls[+idx + 1];
      root.innerHTML = `
        <div class="card" style="text-align:center">
          <div style="font-size:3rem">${isTest ? (passed ? '🏆' : '📚') : '🎉'}</div>
          <h1>${isTest ? (passed ? '¡Unidad superada!' : 'Casi…') : '¡Lección completada!'}</h1>
          <p class="muted">${isTest && !passed ? 'Necesitas un 80% para superar el control. Repasa y vuelve a intentarlo cuando quieras.' : ''}</p>
          <div class="grid grid-2" style="margin:16px 0">
            <div class="stat"><div class="num">${pct}%</div><div class="muted small">aciertos</div></div>
            <div class="stat"><div class="num">+${xp}</div><div class="muted small">XP</div></div>
          </div>
          ${wrong ? `<p class="small muted">Los ${wrong} fallos se han añadido a tu repaso para que vuelvan pronto.</p>` : ''}
          <div class="grid" style="gap:8px">
            ${nextL ? `<a class="btn primary block" href="#/leccion/${u.id}/${+idx + 1}">Siguiente: ${esc(nextL.title)}</a>` : ''}
            ${isTest && !passed ? `<a class="btn primary block" href="#/repaso/unidad/${u.id}">Repasar la unidad</a>` : ''}
            <a class="btn block" href="#/unidad/${u.id}">Volver a la unidad</a>
          </div>
        </div>`;
    },
  });
}

// ---------- Kana ----------
export function renderKana(script) {
  const data = KANA[script];
  const el = app();
  el.innerHTML = `
    <a href="#/curso" class="small">← Curso</a>
    <h1>${data.title} <span class="jp muted">${data.jp}</span></h1>
    <p>${esc(data.intro)}</p>
    ${data.groups.map(g => `
      <h2>${esc(g.title)}</h2>
      <div class="kana-grid" style="${g.id === 'yoon' ? 'grid-template-columns:repeat(3,1fr)' : ''}">
        ${g.rows.flat().map(c => c ? `<div class="kana-cell ${state.cards[`ja:k:${script}:${c.k}`] ? 'learned' : ''}" data-say="${c.k}"><div class="k">${c.k}</div><div class="r">${c.r}</div></div>` : '<div class="kana-cell empty"></div>').join('')}
      </div>
      <div class="row" style="margin-top:10px">
        <a class="btn primary" href="#/kana/${script}/practica/${g.id}">Practicar ${esc(g.title.toLowerCase())}</a>
      </div>`).join('')}
    ${data.extra ? `<h2>Signos especiales</h2>${data.extra.map(x => `<div class="card soft"><span class="jp" style="font-size:1.5rem">${x.k}</span> — ${esc(x.note)}</div>`).join('')}` : ''}
    <h2>Consejos de pronunciación</h2>
    <ul>${KANA.tips.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
    <p class="small muted">Pulsa cualquier carácter para oírlo.</p>`;
}

export function kanaLookup(cardId) {
  const [, , script, k] = cardId.split(':');
  const all = flatKana(script);
  const kana = all.find(x => x.k === k);
  return kana && X.kanaExercise(kana, all, script);
}

export function renderKanaPractice(script, groupId) {
  const all = flatKana(script);
  const group = all.filter(k => k.group === groupId);
  const unseen = group.filter(k => !state.cards[`ja:k:${script}:${k.k}`]);
  const fresh = unseen.slice(0, 6);
  const known = sample(group.filter(k => !fresh.includes(k)), Math.max(4, 12 - fresh.length * 2));
  addCards(fresh.map(k => ({ id: `ja:k:${script}:${k.k}`, meta: { type: 'k' } })));
  const items = [];
  fresh.forEach(k => items.push({
    kind: 'intro', graded: false,
    render(el, done) {
      el.innerHTML = `<div class="prompt">Nuevo carácter</div><div class="jp-huge">${k.k}</div><div style="text-align:center;font-size:1.5rem;font-weight:700">${k.r}</div><div style="text-align:center;margin-top:10px">${X.sayBtn(k.k)}</div>`;
      document.querySelector(`[data-say="${k.k}"]`)?.click();
      done({ correct: true, info: true });
    },
  }));
  fresh.forEach(k => { items.push(X.kanaRead(k, all, script)); items.push(X.kanaPick(k, all, script)); });
  shuffle(known).forEach(k => items.push(X.kanaExercise(k, all, script)));
  runSession(app(), items, {
    srs: true,
    onQuit: () => { location.hash = `#/kana/${script}`; },
    onFinish: ({ correct, pct, root }) => {
      addXp(5 + correct, 'lesson');
      const left = group.filter(k => !state.cards[`ja:k:${script}:${k.k}`]).length;
      root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">🎌</div><h1>¡Bien hecho!</h1><p>${pct}% de aciertos.</p>
        <p class="muted">${left ? `Te quedan ${left} caracteres nuevos en este grupo.` : 'Ya has visto todos los caracteres de este grupo. Seguirán apareciendo en tu repaso diario.'}</p>
        <div class="grid" style="gap:8px"><a class="btn primary block" href="#/kana/${script}/practica/${groupId}">${left ? 'Seguir aprendiendo' : 'Practicar otra vez'}</a><a class="btn block" href="#/kana/${script}">Volver a la tabla</a></div></div>`;
    },
  });
}
