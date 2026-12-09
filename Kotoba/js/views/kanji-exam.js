// Control de kanji: examen propio (no es formato JLPT) con lectura, significado
// y escritura a mano corregida trazo a trazo. Nota sobre 100; se aprueba con 60.
import { KANJI_LEVELS, ALL_GROUPS, ALL_KANJI, kanjiOfLevel, groupsOfLevel } from '../../data/ja/kanji.js';
import { state, save, addXp } from '../store.js';
import { esc, sample } from '../util.js';
import { kanjiQuestion } from './kanji.js';
import { mountPad, strokeCount } from '../kanji-draw.js';

const app = () => document.getElementById('app');
const PASS = 60;

// Alcances: 'vistos' (todos los niveles), 'todos' (= N5, por compatibilidad), 'todos-n4'…, o un id de grupo.
const levelOfScope = scope => scope === 'todos' ? 'n5' : scope.startsWith('todos-') ? scope.slice(6) : null;

/** Kanji incluidos según el alcance elegido. */
export function kanjiScopePool(scope) {
  if (scope === 'vistos') return ALL_KANJI.filter(x => state.cards[`ja:j:${x.k}`]);
  const lv = levelOfScope(scope);
  if (lv) return kanjiOfLevel(lv);
  const g = ALL_GROUPS.find(g => g.id === scope);
  return g ? ALL_KANJI.filter(x => x.group === g.id) : kanjiOfLevel('n5');
}

export function scopeLabel(scope) {
  if (scope === 'vistos') return 'kanji vistos';
  const lv = levelOfScope(scope);
  if (lv) return `todos los ${KANJI_LEVELS.find(L => L.id === lv)?.exam || lv.toUpperCase()}`;
  const g = ALL_GROUPS.find(g => g.id === scope);
  return g ? `${g.title} (${g.level.toUpperCase()})` : 'todos los N5';
}

/** Bloque para la pantalla de exámenes. */
export function kanjiExamCard() {
  const seen = kanjiScopePool('vistos').length;
  return `<div class="card">
    <h2 style="margin-top:0">漢 Control de kanji <span class="badge">propio</span></h2>
    <p>No es parte del JLPT (allí no se escribe a mano), pero te dice si dominas tus kanji:</p>
    <ol class="small">
      <li><b>読み・意味</b> — Leer palabras, significado de cada kanji y elegir el kanji correcto (60 puntos)</li>
      <li><b>書き</b> — Escribir 5 kanji a mano, de memoria y sin pistas; se corrige trazo a trazo (40 puntos)</li>
    </ol>
    <p class="small muted">Se aprueba con ${PASS}/100. Los kanji que falles van a tu repaso de errores.</p>
    <label class="field"><span>¿Qué kanji entran?</span><select id="kscope">
      <option value="vistos" ${seen < 5 ? 'disabled' : ''}>Los que ya he visto, de todos los niveles (${seen})${seen < 5 ? ' — necesitas 5' : ''}</option>
      ${KANJI_LEVELS.map(L => `<optgroup label="Nivel ${L.exam}">
        <option value="${L.id === 'n5' ? 'todos' : 'todos-' + L.id}">Todos los ${L.exam} (${kanjiOfLevel(L.id).length})</option>
        ${groupsOfLevel(L.id).map(g => `<option value="${g.id}">${g.icon} ${esc(g.title)}</option>`).join('')}
      </optgroup>`).join('')}
    </select></label>
    <a class="btn primary" id="kstart">Empezar control de kanji</a>
  </div>`;
}

export function bindKanjiExamCard(root) {
  const sel = root.querySelector('#kscope');
  if (!sel) return;
  const seen = kanjiScopePool('vistos').length;
  const saved = sessionStorage.getItem('kotoba:kanjiScope');
  sel.value = saved && !(saved === 'vistos' && seen < 5) ? saved : (seen >= 5 ? 'vistos' : 'todos');
  if (!sel.value) sel.value = 'todos';
  root.querySelector('#kstart').addEventListener('click', () => {
    sessionStorage.setItem('kotoba:kanjiScope', sel.value);
    location.hash = '#/examen/kanji';
  });
}

function buildKanjiExam(pool) {
  const mc = [
    ...sample(pool, Math.min(8, pool.length)).map(x => ({ x, ...kanjiQuestion(x, 'word'), part: '読み', instr: '¿Cómo se lee la palabra?' })),
    ...sample(pool, Math.min(6, pool.length)).map(x => ({ x, ...kanjiQuestion(x, 'meaning'), part: '意味', instr: '¿Qué significa el kanji?' })),
    ...sample(pool, Math.min(6, pool.length)).map(x => ({ x, ...kanjiQuestion(x, 'pick'), part: '漢字を選ぶ', instr: 'Elige el kanji que significa…' })),
  ];
  // 'word' cae a 'meaning' si no hay palabras: se reagrupan por tipo real.
  const order = { word: 0, meaning: 1, pick: 2 };
  mc.sort((a, b) => order[a.type] - order[b.type]);
  mc.forEach(q => { if (q.type === 'meaning') { q.part = '意味'; q.instr = '¿Qué significa el kanji?'; } });
  const write = sample(pool, Math.min(5, pool.length)).map(x => ({ x }));
  return { mc, write };
}

export function renderKanjiExam() {
  const scope = sessionStorage.getItem('kotoba:kanjiScope') || 'todos';
  const pool = kanjiScopePool(scope);
  if (pool.length < 5) { location.hash = '#/examenes'; return; }
  const { mc, write } = buildKanjiExam(pool);
  const answers = new Array(mc.length).fill(null);
  const wres = write.map(() => null);   // { quality, mistakes } | { quality: 'again', gaveUp: true }
  const el = app();

  function drawPart1() {
    let last = '';
    el.innerHTML = `
      <h1 style="margin-bottom:4px">漢 Control de kanji</h1>
      <p class="muted small">Parte 1 de 2 · 読み・意味 · ${esc(scopeLabel(scope))} · ${mc.length} preguntas. La corrección llega al final.</p>
      ${mc.map((q, i) => {
        const head = q.part !== last ? `<h3>${esc(q.part)}</h3><p class="small muted">${esc(q.instr)}</p>` : '';
        last = q.part;
        return `${head}<div class="card" data-q="${i}">
          <b>${i + 1}.</b> ${q.type === 'pick' ? `<span style="font-size:1.2rem">«${esc(q.x.es)}»</span>` : q.main}
          <div class="choices">${q.options.map((o, k) => `<button class="choice ${q.jp ? 'jp' : ''} ${answers[i] === k ? 'selected' : ''}" data-a="${k}">${k + 1}. ${o}</button>`).join('')}</div>
        </div>`;
      }).join('')}
      <div class="footer-actions"><button class="btn primary block" id="next">Parte 2: escritura →</button></div>`;
    el.querySelectorAll('[data-q]').forEach(card => {
      const i = +card.dataset.q;
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        answers[i] = +b.dataset.a;
        card.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('selected', x === b));
      }));
    });
    el.querySelector('#next').addEventListener('click', () => {
      const blank = answers.filter(a => a === null).length;
      if (blank && !confirm(`Tienes ${blank} preguntas sin contestar. ¿Continuar?`)) return;
      drawPart2(); window.scrollTo(0, 0);
    });
  }

  function drawPart2() {
    el.innerHTML = `
      <h1 style="margin-bottom:4px">漢 Control de kanji</h1>
      <p class="muted small">Parte 2 de 2 · 書き · Escribe cada kanji de memoria. Cada trazo se corrige al soltarlo; aquí no hay pistas. Si no lo recuerdas, pulsa «No lo sé».</p>
      ${write.map((w, i) => `<div class="card" data-w="${i}">
        <div class="row spread"><b>${i + 1}. ${esc(w.x.es)}</b><span class="small muted">${strokeCount(w.x.k)} trazos</span></div>
        <div class="kpad-wrap" data-pad style="margin-top:8px"></div>
        <div class="row" style="justify-content:center"><button class="btn small" data-giveup>No lo sé</button></div>
      </div>`).join('')}
      <div class="footer-actions"><button class="btn primary block" id="finish">Entregar control</button></div>`;
    el.querySelectorAll('[data-w]').forEach(card => {
      const i = +card.dataset.w;
      const giveBtn = card.querySelector('[data-giveup]');
      const pad = mountPad(card.querySelector('[data-pad]'), write[i].x.k, {
        guide: false, autoHint: false, level: state.settings.strokeLevel,
        onComplete: r => { wres[i] = r; giveBtn.classList.add('hidden'); },
      });
      giveBtn.addEventListener('click', () => {
        if (wres[i]) return;
        wres[i] = { quality: 'again', gaveUp: true, mistakes: pad.mistakes };
        giveBtn.classList.add('hidden');
        pad.giveUp();
      });
    });
    el.querySelector('#finish').addEventListener('click', () => {
      const blank = wres.filter(r => !r).length;
      if (blank && !confirm(`Te faltan ${blank} kanji por terminar (contarán como no hechos). ¿Entregar?`)) return;
      finish();
    });
  }

  function finish() {
    const WRITE_PTS = { good: 1, hard: 0.6, again: 0 };
    const mcOk = mc.filter((q, i) => answers[i] === q.answer).length;
    const wScore = wres.reduce((s, r) => s + (r ? WRITE_PTS[r.quality] : 0), 0);
    const p1 = Math.round((mcOk / mc.length) * 60), p2 = Math.round((wScore / write.length) * 40);
    const total = p1 + p2;
    const passed = total >= PASS;
    state.exams.push({ lang: 'ja', title: `Control de kanji (${scopeLabel(scope)})`, date: Date.now(), total, max: 100, sections: { mc: p1, write: p2 }, passed });
    const failedK = new Set([
      ...mc.filter((q, i) => answers[i] !== q.answer).map(q => q.x.k),
      ...write.filter((w, i) => !wres[i] || wres[i].quality === 'again').map(w => w.x.k),
    ]);
    failedK.forEach(k => { const id = `ja:j:${k}`; if (state.cards[id]) state.mistakes[id] = (state.mistakes[id] || 0) + 1; });
    save();
    addXp(20, 'lesson');
    const wrong = mc.map((q, i) => ({ q, i })).filter(({ q, i }) => answers[i] !== q.answer);
    const wLabel = r => !r ? 'Sin terminar' : r.gaveUp ? 'No lo sabías' : r.quality === 'good' ? 'Perfecto' : `${r.mistakes} ${r.mistakes === 1 ? 'corrección' : 'correcciones'}`;
    el.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:3rem">${passed ? '🏆' : '📚'}</div>
        <h1>${passed ? '¡Aprobado! 合格' : 'Todavía no 不合格'}</h1>
        <div class="stat"><div class="num">${total}<span class="muted" style="font-size:1rem">/100</span></div></div>
        <table class="scores" style="margin-top:12px">
          <tr><td>読み・意味</td><td><b>${p1}</b>/60</td><td class="small muted">${mcOk}/${mc.length} aciertos</td></tr>
          <tr><td>書き</td><td><b>${p2}</b>/40</td><td class="small muted">${write.filter((w, i) => wres[i]?.quality === 'good').length}/${write.length} perfectos</td></tr>
        </table>
        <p class="small muted">Escritura: perfecto = 8 puntos, con 1–2 correcciones = 5, más correcciones o «No lo sé» = 0.</p>
      </div>
      <h2>Escritura</h2>
      ${write.map((w, i) => `<div class="card row"><span class="jp" style="font-size:2rem">${w.x.k}</span><div style="flex:1">${esc(w.x.es)}</div>
        <span class="badge ${wres[i]?.quality === 'good' ? 'ok' : wres[i]?.quality === 'hard' ? '' : 'gray'}">${wLabel(wres[i])}</span>
        <a class="btn small" href="#/kanji/${encodeURIComponent(w.x.k)}">Practicar</a></div>`).join('')}
      <h2>Errores de lectura y significado (${wrong.length})</h2>
      ${wrong.map(({ q, i }) => `<div class="card">
        <div class="small muted">${i + 1}. ${esc(q.part)}</div>
        <div style="margin:6px 0">${q.type === 'pick' ? `«${esc(q.x.es)}»` : q.main}</div>
        <div class="feedback bad small">Tu respuesta: ${answers[i] === null ? '(en blanco)' : q.options[answers[i]]}</div>
        <div class="feedback ok small" style="margin-top:6px">Correcta: ${q.options[q.answer]}<div class="jp" style="margin-top:6px">${q.explain}</div></div>
      </div>`).join('') || '<p>¡Ningún error! 素晴らしい！</p>'}
      <div class="grid" style="gap:8px"><a class="btn primary block" href="#/examenes">Volver a exámenes</a>${failedK.size ? '<a class="btn block" href="#/repaso/errores">Repasar mis errores</a>' : ''}</div>`;
    window.scrollTo(0, 0);
  }

  drawPart1();
}
