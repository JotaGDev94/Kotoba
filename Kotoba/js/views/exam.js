// Exámenes: simulacros tipo JLPT por nivel (con secciones, tiempo y nota oficial) y controles de unidad.
import { state, save, addXp } from '../store.js';
import { allUnits, course, lessonsOf } from '../../data/courses.js';
import { READING_N5, LISTENING_N5, PARAPHRASE_N5 } from '../../data/ja/exam-n5.js';
import {
  PARAPHRASE_N4, USAGE_N4, GRAMMAR_N4, TEXT_GRAMMAR_N4, READING_SHORT_N4, READING_MID_N4, INFO_N4,
  LISTENING_N4, LISTENING_N4_COUNTS,
} from '../../data/ja/exam-n4.js';
import {
  PARAPHRASE_N3, USAGE_N3, GRAMMAR_N3, TEXT_GRAMMAR_N3, READING_SHORT_N3, READING_MID_N3, READING_LONG_N3, INFO_N3,
  LISTENING_N3, LISTENING_N3_COUNTS,
} from '../../data/ja/exam-n3.js';
import {
  WORDFORM_N2, PARAPHRASE_N2, USAGE_N2, GRAMMAR_N2, TEXT_GRAMMAR_N2, READING_SHORT_N2, READING_MID_N2,
  INTEGRATED_N2, THESIS_N2, INFO_N2, LISTENING_N2, LISTENING_N2_COUNTS,
} from '../../data/ja/exam-n2.js';
import {
  PARAPHRASE_N1, USAGE_N1, GRAMMAR_N1, TEXT_GRAMMAR_N1, READING_SHORT_N1, READING_MID_N1, READING_LONG_N1,
  INTEGRATED_N1, THESIS_N1, INFO_N1, LISTENING_N1, LISTENING_N1_COUNTS,
} from '../../data/ja/exam-n1.js';
import { LOOKALIKE as LOOKALIKE_N5 } from '../../data/ja/kanji-n5.js';
import { LOOKALIKE, kanjiUpTo, kanjiOfLevel } from '../../data/ja/kanji.js';
import { readingVariants } from '../exercises.js';
import { speakSequence, speakDialogue } from '../tts.js';
import { ruby, plain, reading, esc, shuffle, sample, uniqBy, toast } from '../util.js';
import { aiReady, generateParaphrase } from '../ai.js';
import { unitProgress } from './course.js';
import { kanjiExamCard, bindKanjiExamCard } from './kanji-exam.js';
import { enExamCards, bindEnExamCards } from './exam-en.js';
import { frExamCards } from './exam-fr.js';
import { placementCard } from './placement-card.js';

const app = () => document.getElementById('app');
const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'の', 'も', 'か', 'から', 'まで', 'より'];
const hasKanji = s => /[一-鿿]/.test(s);
const big = (html, size = '1.4rem') => `<span class="jp" style="font-size:${size}">${html}</span>`;

// ---------- Configuración de cada simulacro ----------
// Bloques puntuados. N5 y N4: lenguaje+lectura juntos (120) y audición (60).
// Desde el N3: lenguaje (60), lectura (60) y audición (60), cada uno con su mínimo.
const SCORES_2 = [
  { key: 'lang', label: '言語知識（文字・語彙・文法）・読解', max: 120, min: 38, test: q => q.section < 3 },
  { key: 'listen', label: '聴解', max: 60, min: 19, test: q => q.section === 3 },
];
const SCORES_3 = [
  { key: 'lang', label: '言語知識（文字・語彙・文法）', max: 60, min: 19, test: q => q.section === 1 || (q.section === 2 && !q.reading) },
  { key: 'read', label: '読解', max: 60, min: 19, test: q => q.section === 2 && q.reading },
  { key: 'listen', label: '聴解', max: 60, min: 19, test: q => q.section === 3 },
];
const EXAMS = {
  n5: {
    id: 'n5', exam: 'N5', cefr: 'A1', minutes: 45, pass: 80, paraphrase: PARAPHRASE_N5, paraphraseN: 3, scores: SCORES_2,
    parts: [
      ['文字・語彙', 'Lectura de kanji, escritura con kanji, vocabulario en contexto y frases equivalentes'],
      ['文法・読解', 'Partículas y formas, ordenar frases (★) y comprensión lectora'],
      ['聴解', 'Comprensión auditiva (necesita voz japonesa en el dispositivo)'],
    ],
    build: buildN5,
  },
  n4: {
    id: 'n4', exam: 'N4', cefr: 'A2', minutes: 115, pass: 90, paraphrase: PARAPHRASE_N4, paraphraseN: 4, scores: SCORES_2,
    parts: [
      ['文字・語彙', 'Lectura de kanji, escritura, vocabulario en contexto, frases equivalentes y uso de palabras'],
      ['文法・読解', 'Formas gramaticales, ordenar frases (★), gramática del texto, textos cortos y medios y búsqueda de información'],
      ['聴解', 'Tareas, puntos clave, expresiones y respuesta rápida (necesita voz japonesa)'],
    ],
    build: buildN4,
  },
  n3: {
    id: 'n3', exam: 'N3', cefr: 'B1', minutes: 140, pass: 95, paraphrase: PARAPHRASE_N3, paraphraseN: 5, scores: SCORES_3,
    parts: [
      ['文字・語彙', 'Lectura de kanji, escritura, vocabulario en contexto, frases equivalentes y uso de palabras'],
      ['文法・読解', 'Formas gramaticales, ordenar frases (★), gramática del texto y textos cortos, medios, largos y de información'],
      ['聴解', 'Tareas, puntos clave, idea general, expresiones y respuesta rápida (necesita voz japonesa)'],
    ],
    build: buildN3,
  },
  n2: {
    id: 'n2', exam: 'N2', cefr: 'B2', minutes: 155, pass: 90, paraphrase: PARAPHRASE_N2, paraphraseN: 5, scores: SCORES_3,
    parts: [
      ['文字・語彙・文法・読解', 'Kanji (lectura y escritura), formación de palabras, contexto, sinónimos, uso, gramática, ordenar frases (★), gramática del texto y lectura: textos cortos y medios, comparación de dos textos, opinión del autor y búsqueda de información'],
      ['聴解', 'Tareas, puntos clave, idea general, respuesta rápida y comprensión integrada (necesita voz japonesa)'],
    ],
    build: buildN2,
  },
  n1: {
    id: 'n1', exam: 'N1', cefr: 'C1', minutes: 165, pass: 100, paraphrase: PARAPHRASE_N1, paraphraseN: 6, scores: SCORES_3,
    parts: [
      ['文字・語彙・文法・読解', 'Lectura de kanji, vocabulario en contexto, sinónimos, uso, gramática, ordenar frases (★), gramática del texto y lectura: textos cortos, medios y largos, comparación de dos textos, opinión del autor y búsqueda de información'],
      ['聴解', 'Tareas, puntos clave, idea general, respuesta rápida y comprensión integrada (necesita voz japonesa)'],
    ],
    build: buildN1,
  },
};
const SECTIONS = { 1: '言語知識（文字・語彙）', 2: '言語知識（文法）・読解', 3: '聴解' };

/** Simulacros cuyos niveles del curso ya están disponibles. */
function availableExams(lang) {
  const c = course(lang);
  return Object.values(EXAMS).filter(x => c.levels.some(l => l.id === x.cefr && l.available));
}

export function renderExamsHome() {
  const lang = state.settings.lang;
  const c = course(lang);
  const hist = state.exams.filter(e => e.lang === lang).slice(-10).reverse();
  const exams = lang === 'ja' ? availableExams(lang) : [];
  const levels = c.levels.filter(l => l.units.length);
  app().innerHTML = `
    <h1>Exámenes</h1>
    <p class="muted">Simulacros con el formato de los exámenes oficiales: sin ayudas durante la prueba, con tiempo y con la nota calculada como en el examen real.</p>
    ${placementCard(lang)}
    ${exams.length ? `<div class="card soft">
      <label class="switch"><input type="checkbox" id="timed" checked> Con tiempo límite</label>
      ${aiReady() ? `<label class="switch"><input type="checkbox" id="aiPara" ${sessionStorage.getItem('kotoba:aiParaphrase') === '1' ? 'checked' : ''}> ✨ 言い換え類義 nuevas creadas por IA (usa tu clave; tarda unos segundos)</label>`
        : '<p class="small muted" style="margin:0">✨ Con una clave de API en Ajustes, la IA puede crear preguntas nuevas de 言い換え類義 en cada simulacro.</p>'}
    </div>` : ''}
    ${exams.map(x => `<div class="card">
      <div class="row spread"><h2 style="margin:0">🎌 Simulacro ${c.exam} ${x.exam} <span class="badge">${x.cefr}</span></h2></div>
      <p>Tres secciones como en el JLPT real:</p>
      <ol class="small">${x.parts.map(([jp, es]) => `<li><b>${jp}</b> — ${esc(es)}</li>`).join('')}</ol>
      <p class="small muted">Para aprobar: ${x.pass}/180 puntos en total, con un mínimo de ${x.scores.map(s => `${s.min}/${s.max} en ${s.label}`).join(', ')}. Tiempo: ${x.minutes} minutos.</p>
      <a class="btn primary" data-start="${x.id}">Empezar simulacro ${x.exam}</a>
    </div>`).join('')}
    ${lang === 'ja' ? kanjiExamCard() : lang === 'fr' ? frExamCards() : enExamCards()}
    <h2>Controles de unidad</h2>
    <p class="small muted">Cada unidad termina con un control. Necesitas un 80% para darla por superada.</p>
    ${levels.map(l => `${levels.length > 1 ? `<h3>${l.id} · ${esc(l.exam)}</h3>` : ''}
      ${l.units.map(u => { const p = unitProgress(u); return `<a class="card unit ${p.complete ? 'done' : ''}" href="#/control/${u.id}"><div class="num">${p.complete ? '✓' : u.icon}</div><div class="title">${esc(u.title)}</div></a>`; }).join('')}`).join('')}
    <h2>Historial</h2>
    ${hist.length ? `<table class="scores"><tr><th>Fecha</th><th>Examen</th><th>Nota</th><th></th></tr>
      ${hist.map(e => `<tr><td>${new Date(e.date).toLocaleDateString('es-ES')}</td><td>${esc(e.title)}</td><td><b>${e.total}</b>/${e.max || 180}</td><td>${e.passed ? '<span class="badge ok">Apto</span>' : '<span class="badge gray">No apto</span>'}</td></tr>`).join('')}</table>`
      : '<p class="muted">Aún no has hecho ningún simulacro.</p>'}`;
  app().querySelectorAll('[data-start]').forEach(b => b.addEventListener('click', () => {
    sessionStorage.setItem('kotoba:timed', app().querySelector('#timed').checked ? '1' : '0');
    sessionStorage.setItem('kotoba:aiParaphrase', app().querySelector('#aiPara')?.checked ? '1' : '0');
    location.hash = `#/examen/${b.dataset.start}`;
  }));
  if (lang === 'ja') bindKanjiExamCard(app()); else bindEnExamCards(app());
}

export function renderControl(unitId) {
  const u = allUnits(state.settings.lang).find(u => u.id === unitId);
  // El control es la última lección de la unidad.
  location.replace(`#/leccion/${unitId}/${lessonsOf(u).length - 1}`);
}

// ---------- Generación del examen ----------

/** Unidades, vocabulario y frases de los niveles del curso indicados. */
export function levelData(levelIds) {
  const units = course('ja').levels.filter(l => levelIds.includes(l.id)).flatMap(l => l.units);
  return { vocab: units.flatMap(u => u.vocab), sentences: units.flatMap(u => u.sentences) };
}

/** Baraja las opciones de una pregunta cuya respuesta está en `answer` (o es la primera). */
function shuffled(options, answer = 0, keepOrder = false) {
  const opts = options.map((o, k) => ({ o, k }));
  const out = keepOrder ? opts : shuffle(opts);
  return { options: out.map(x => x.o), answer: out.findIndex(x => x.k === answer) };
}

/**
 * Generadores de preguntas a partir del temario.
 * sentences: frases de las que salen las preguntas; vocab: vocabulario para distractores y explicaciones;
 * kanjiOK: kanji permitidos; prefer: kanji que conviene que aparezcan (los nuevos del nivel); lookalike: kanji parecidos.
 */
export function makeGen({ sentences, vocab, ctxVocab = vocab, kanjiOK, prefer = null, lookalike }) {
  const kanjiVocab = vocab.filter(v => hasKanji(v.w) && !/[a-zA-Zァ-ヶ]/.test(v.w) && v.t !== 'exp');
  const vocabByPlain = new Map(vocab.map(v => [plain(v.w), v]));
  const okWord = w => [...plain(w)].every(c => !hasKanji(c) || kanjiOK.has(c));
  const preferred = w => !prefer || [...plain(w)].some(c => prefer.has(c));

  // Palabras con kanji dentro de frases reales del curso (como en el JLPT, la palabra va en contexto).
  const usedSent = new Set(), usedWord = new Set();
  const allCands = shuffle(sentences).flatMap(s => shuffle(s.tokens.map((t, i) => { const m = /^(.*?)([。、！？!?…]*)$/.exec(t.t); return { s, i, t: m[1], punct: m[2], p: t.p }; }))
    .filter(x => !x.p && hasKanji(x.t) && okWord(x.t) && !/[a-zA-Zァ-ヶ]/.test(x.t) && reading(x.t) !== plain(x.t)));
  const tokenCands = [...allCands.filter(c => preferred(c.t)), ...allCands.filter(c => !preferred(c.t))];
  const takeTokens = n => {
    const out = [];
    for (const c of tokenCands) {
      if (out.length >= n) break;
      if (usedSent.has(c.s.id) || usedWord.has(plain(c.t))) continue;
      usedSent.add(c.s.id); usedWord.add(plain(c.t)); out.push(c);
    }
    return out;
  };
  const inSentence = (c, shown) => c.s.tokens.map((t, i) => i === c.i ? `<u>${shown}</u>${esc(c.punct)}` : ruby(t.t)).join('');
  const explainOf = c => { const v = vocabByPlain.get(plain(c.t)); return `${ruby(c.s.full)}<br>${esc(c.s.es)}${v ? `<br><span class="small">${ruby(v.w)} = ${esc(v.es)}</span>` : ''}`; };

  const lookalikeVariants = p => {
    const chars = [...p];
    const single = [], double = [];
    chars.forEach((ch, i) => [...(lookalike[ch] || '')].forEach(alt => { const a = [...chars]; a[i] = alt; single.push(a.join('')); }));
    chars.forEach((ch, i) => chars.forEach((ch2, j) => {
      if (j <= i) return;
      [...(lookalike[ch] || '')].forEach(a1 => [...(lookalike[ch2] || '')].forEach(a2 => { const a = [...chars]; a[i] = a1; a[j] = a2; double.push(a.join('')); }));
    }));
    return uniqBy([...shuffle(single), ...shuffle(double)], x => x).filter(x => x !== p);
  };

  return {
    // 漢字読み
    yomi: n => takeTokens(n).map(c => {
      const r = reading(c.t);
      let wrongs = uniqBy(readingVariants(r), x => x).filter(x => x !== r).slice(0, 3);
      if (wrongs.length < 3) {
        // Relleno con lecturas reales de la misma longitud, mejor si comparten kana en la misma posición (よる → よこ).
        const same = shuffle([...new Set(vocab.map(x => reading(x.w)))].filter(x => x !== r && x.length === r.length));
        const near = same.filter(x => [...x].some((ch, k) => ch === r[k]));
        wrongs = uniqBy([...wrongs, ...near, ...same], x => x).filter(x => x !== r).slice(0, 3);
      }
      const opts = shuffle([r, ...wrongs]);
      return { section: 1, part: '漢字読み', instr: '¿Cómo se lee la palabra subrayada?', stem: big(inSentence(c, esc(plain(c.t)))),
        options: opts.map(esc), answer: opts.indexOf(r), vid: vocabByPlain.get(plain(c.t))?.id, sid: c.s.id, explain: explainOf(c) };
    }),
    // 表記: opciones con kanji que se parecen al correcto.
    hyouki: n => takeTokens(n).map(c => {
      const p = plain(c.t);
      const wrongs = lookalikeVariants(p).slice(0, 3);
      if (wrongs.length < 3) {
        const pool = [...new Set(kanjiVocab.map(x => plain(x.w)))].filter(x => x !== p && !wrongs.includes(x));
        const same = pool.filter(x => x.length === p.length);
        wrongs.push(...uniqBy([...sample(same, 3), ...sample(pool, 3)], x => x).slice(0, 3 - wrongs.length));
      }
      const opts = shuffle([p, ...wrongs]);
      return { section: 1, part: '表記', instr: '¿Cómo se escribe en kanji la palabra subrayada?', stem: big(inSentence(c, esc(reading(c.t)))),
        options: opts.map(esc), answer: opts.indexOf(p), vid: vocabByPlain.get(plain(c.t))?.id, sid: c.s.id, explain: explainOf(c) };
    }),
    // 文脈規定: una palabra de la frase se sustituye por （　）
    bunmyaku: n => {
      const ctxSet = new Set(ctxVocab.map(v => v.id));
      return shuffle(sentences.filter(s => !usedSent.has(s.id))).map(s => {
        const idx = s.tokens.findIndex(t => !t.p && vocabByPlain.has(plain(t.t)) && ctxSet.has(vocabByPlain.get(plain(t.t)).id) && ['n', 'v', 'adj-i', 'adj-na', 'adv'].includes(vocabByPlain.get(plain(t.t)).t));
        return idx >= 0 ? { s, idx, v: vocabByPlain.get(plain(s.tokens[idx].t)) } : null;
      }).filter(Boolean).filter((x, i, a) => a.findIndex(y => y.v.id === x.v.id) === i).slice(0, n).map(({ s, idx, v }) => {
        usedSent.add(s.id);
        // Distractores de otras unidades: las palabras de la misma unidad son del mismo tema y podrían encajar también.
        const pool = uniqBy(shuffle(ctxVocab.filter(x => x.t === v.t && x.unit !== v.unit && plain(x.w) !== plain(v.w))), x => plain(x.w));
        const opts = shuffle([v, ...pool.slice(0, 3)]);
        const stem = s.tokens.map((t, i) => i === idx ? '（　　　）' : ruby(t.t)).join('');
        return { section: 1, part: '文脈規定', instr: '¿Qué palabra va en （　）?', stem: big(stem), options: opts.map(o => ruby(o.w)), answer: opts.indexOf(v), vid: v.id, explain: `${ruby(s.full)}<br>${esc(s.es)}` };
      });
    },
    // 文法形式 con partículas del temario
    particles: n => shuffle(sentences.filter(s => s.tokens.some(t => t.p && PARTICLES.includes(t.t)))).slice(0, n).map(s => {
      const idxs = s.tokens.map((t, i) => t.p && PARTICLES.includes(t.t) ? i : -1).filter(i => i >= 0);
      const bi = idxs[Math.floor(Math.random() * idxs.length)];
      const correct = s.tokens[bi].t;
      const opts = shuffle([correct, ...sample(PARTICLES.filter(p => p !== correct), 3)]);
      const stem = s.tokens.map((t, i) => i === bi ? '（　）' : ruby(t.t)).join('');
      return { section: 2, part: '文法形式の判断', instr: '¿Qué va en （　）?', stem: big(stem), options: opts, answer: opts.indexOf(correct), sid: s.id, explain: `${ruby(s.full)}<br>${esc(s.es)}` };
    }),
    // 文の組み立て (★)
    star: n => {
      const out = [];
      for (const s of shuffle(sentences.filter(s => s.tokens.length >= 5))) {
        if (out.length >= n) break;
        // Busca una ventana de 4 palabras distintas (si se repiten, la respuesta sería ambigua).
        const starts = shuffle([...Array(s.tokens.length - 3).keys()]);
        // Si hay dos bloques «palabra + partícula» (私は｜母に), se podrían intercambiar: también sería ambigua.
        const swappable = w => w.filter((t, k) => k > 0 && t.p && !w[k - 1].p).length >= 2;
        const start = starts.find(st => { const w = s.tokens.slice(st, st + 4); return new Set(w.map(t => t.t)).size === 4 && !swappable(w); });
        if (start === undefined) continue;
        const win = s.tokens.slice(start, start + 4).map(t => t.t);
        const before = s.tokens.slice(0, start).map(t => ruby(t.t)).join('');
        const after = s.tokens.slice(start + 4).map(t => ruby(t.t)).join('');
        const opts = shuffle(win);
        out.push({ section: 2, part: '文の組み立て', instr: 'Ordena las 4 palabras. ¿Cuál va en la posición ★?', stem: big(`${before} ＿＿ ＿＿ <b>★</b> ＿＿ ${after}`, '1.3rem'), options: opts.map(o => ruby(o)), answer: opts.indexOf(win[2]), sid: s.id, explain: `${ruby(s.full)}<br>${esc(s.es)}` });
      }
      return out;
    },
  };
}

// 言い換え類義: la frase que significa casi lo mismo.
function paraphraseQs(bank, aiItems, n) {
  return [...aiItems, ...sample(bank, n)].slice(0, n).map(p => {
    const { options, answer } = shuffled(p.options);
    return { section: 1, part: '言い換え類義', instr: 'Elige la frase que significa casi lo mismo que la subrayada.', stem: big(`<u>${ruby(p.s)}</u>`, '1.3rem'),
      options: options.map(o => ruby(o)), answer, explain: `${esc(p.es)}${p.ai ? '<br><span class="small muted">✨ Pregunta generada con IA</span>' : ''}` };
  });
}

// 聴解: las opciones se barajan; si se escuchan, el audio usa el orden nuevo.
export function listeningQ(l) {
  const { options, answer } = shuffled(l.options, l.answer);
  const lis = { ...l, options, answer };
  return { section: 3, part: l.type, instr: l.context, listening: lis, stem: `<span class="jp">${ruby(l.q)}</span>`,
    options: options.map(o => ruby(o)), answer, explain: l.script.map(([, t]) => ruby(t)).join('<br>') };
}

function buildN5(aiParaphrase = []) {
  const { vocab, sentences } = levelData(['A1']);
  const g = makeGen({ sentences, vocab, kanjiOK: new Set(kanjiUpTo('n5').map(x => x.k)), lookalike: LOOKALIKE_N5 });
  const q1 = g.yomi(7), q2 = g.hyouki(5), q3 = g.bunmyaku(6);
  const q3b = paraphraseQs(PARAPHRASE_N5, aiParaphrase, 3);
  const q4 = g.particles(6), q5 = g.star(3);
  const q6 = sample(READING_N5, 2).flatMap(p => p.questions.map((q, i) => ({
    section: 2, part: '読解', instr: 'Lee el texto y responde.', passage: i === 0 ? p.text : null, passageRef: p.id,
    stem: `<span class="jp">${ruby(q.q)}</span>`, options: q.options.map(o => ruby(o)), answer: q.answer, explain: '',
  })));
  const q7 = sample(LISTENING_N5, 6).map(l => ({
    section: 3, part: l.type, instr: l.context, listening: l,
    stem: `<span class="jp">${ruby(l.q)}</span>`, options: l.options.map(o => ruby(o)), answer: l.answer,
    explain: l.script.map(([, t]) => ruby(t)).join('<br>'),
  }));
  return [...q1, ...q2, ...q3, ...q3b, ...q4, ...q5, ...q6, ...q7];
}

function buildN4(aiParaphrase = []) {
  const all = levelData(['A1', 'A2']);
  const n4 = levelData(['A2']);
  const g = makeGen({
    sentences: n4.sentences, vocab: all.vocab, ctxVocab: n4.vocab,
    kanjiOK: new Set(kanjiUpTo('n4').map(x => x.k)), prefer: new Set(kanjiOfLevel('n4').map(x => x.k)), lookalike: LOOKALIKE,
  });
  // 1. 文字・語彙 — 漢字読み 7, 表記 5, 文脈規定 8, 言い換え類義 4, 用法 4
  const q1 = g.yomi(7), q2 = g.hyouki(5), q3 = g.bunmyaku(8);
  const q4 = paraphraseQs(PARAPHRASE_N4, aiParaphrase, 4);
  const q5 = usageQs(USAGE_N4, 4);
  // 2. 文法・読解 — 文法形式 13, 組み立て 4, 文章の文法 4, 短文 3, 中文 3, 情報検索 2
  const q6 = grammarQs(GRAMMAR_N4, 13);
  const q7 = g.star(4);
  const q8 = textGrammarQs(TEXT_GRAMMAR_N4);
  const q9 = readQs('内容理解（短文）', 'Lee cada texto y responde.', sample(READING_SHORT_N4, 3));
  const q10 = readQs('内容理解（中文）', 'Lee el texto y responde.', sample(READING_MID_N4, 1));
  const q11 = readQs('情報検索', 'Mira la información y responde.', sample(INFO_N4, 1));
  // 3. 聴解 — 課題理解 8, ポイント理解 7, 発話表現 5, 即時応答 8
  const q12 = listeningQs(LISTENING_N4, LISTENING_N4_COUNTS);
  return [...q1, ...q2, ...q3, ...q4, ...q5, ...q6, ...q7, ...q8, ...q9, ...q10, ...q11, ...q12];
}

function buildN3(aiParaphrase = []) {
  const all = levelData(['A1', 'A2', 'B1']);
  const n3 = levelData(['B1']);
  const g = makeGen({
    sentences: n3.sentences, vocab: all.vocab, ctxVocab: n3.vocab,
    kanjiOK: new Set(kanjiUpTo('n3').map(x => x.k)), prefer: new Set(kanjiOfLevel('n3').map(x => x.k)), lookalike: LOOKALIKE,
  });
  // 1. 文字・語彙 — 漢字読み 8, 表記 6, 文脈規定 11, 言い換え類義 5, 用法 5
  const q1 = g.yomi(8), q2 = g.hyouki(6), q3 = g.bunmyaku(11);
  const q4 = paraphraseQs(PARAPHRASE_N3, aiParaphrase, 5);
  const q5 = usageQs(USAGE_N3, 5);
  // 2. 文法 — 文法形式 13, 組み立て 5, 文章の文法 5
  const q6 = grammarQs(GRAMMAR_N3, 13);
  const q7 = g.star(5);
  const q8 = textGrammarQs(TEXT_GRAMMAR_N3);
  //    読解 — 短文 4, 中文 6 (2 textos), 長文 4, 情報検索 2
  const q9 = readQs('内容理解（短文）', 'Lee cada texto y responde.', sample(READING_SHORT_N3, 4));
  const q10 = readQs('内容理解（中文）', 'Lee el texto y responde.', sample(READING_MID_N3, 2));
  const q11 = readQs('内容理解（長文）', 'Lee el texto y responde.', sample(READING_LONG_N3, 1));
  const q12 = readQs('情報検索', 'Mira la información y responde.', sample(INFO_N3, 1));
  // 3. 聴解 — 課題理解 6, ポイント理解 6, 概要理解 3, 発話表現 4, 即時応答 9
  const q13 = listeningQs(LISTENING_N3, LISTENING_N3_COUNTS);
  return [...q1, ...q2, ...q3, ...q4, ...q5, ...q6, ...q7, ...q8, ...q9, ...q10, ...q11, ...q12, ...q13];
}

function buildN2(aiParaphrase = []) {
  const all = levelData(['A1', 'A2', 'B1', 'B2']);
  const n2 = levelData(['B2']);
  const g = makeGen({
    sentences: n2.sentences, vocab: all.vocab, ctxVocab: n2.vocab,
    kanjiOK: new Set(kanjiUpTo('n2').map(x => x.k)), prefer: new Set(kanjiOfLevel('n2').map(x => x.k)), lookalike: LOOKALIKE,
  });
  // 1. 文字・語彙 — 漢字読み 5, 表記 5, 語形成 3, 文脈規定 7, 言い換え類義 5, 用法 5
  const q1 = g.yomi(5), q2 = g.hyouki(5);
  const q2b = wordFormQs(WORDFORM_N2, 3);
  const q3 = g.bunmyaku(7);
  const q4 = paraphraseQs(PARAPHRASE_N2, aiParaphrase, 5);
  const q5 = usageQs(USAGE_N2, 5);
  //    文法 — 文法形式 12, 組み立て 5, 文章の文法 5
  const q6 = grammarQs(GRAMMAR_N2, 12);
  const q7 = g.star(5);
  const q8 = textGrammarQs(TEXT_GRAMMAR_N2);
  //    読解 — 短文 5, 中文 9 (3 textos), 統合理解 2, 主張理解 3, 情報検索 2
  const q9 = readQs('内容理解（短文）', 'Lee cada texto y responde.', sample(READING_SHORT_N2, 5));
  const q10 = readQs('内容理解（中文）', 'Lee el texto y responde.', sample(READING_MID_N2, 3));
  const q11 = readQs('統合理解', 'Lee los textos A y B y responde.', sample(INTEGRATED_N2, 1));
  const q12 = readQs('主張理解（長文）', 'Lee el texto y responde.', sample(THESIS_N2, 1));
  const q13 = readQs('情報検索', 'Mira la información y responde.', sample(INFO_N2, 1));
  // 2. 聴解 — 課題理解 5, ポイント理解 6, 概要理解 5, 即時応答 12, 統合理解 4
  const q14 = listeningQs(LISTENING_N2, LISTENING_N2_COUNTS);
  return [...q1, ...q2, ...q2b, ...q3, ...q4, ...q5, ...q6, ...q7, ...q8, ...q9, ...q10, ...q11, ...q12, ...q13, ...q14];
}

function buildN1(aiParaphrase = []) {
  const all = levelData(['A1', 'A2', 'B1', 'B2', 'C1']);
  const n1 = levelData(['C1']);
  const g = makeGen({
    sentences: n1.sentences, vocab: all.vocab, ctxVocab: n1.vocab,
    kanjiOK: new Set(kanjiUpTo('n1').map(x => x.k)), prefer: new Set(kanjiOfLevel('n1').map(x => x.k)), lookalike: LOOKALIKE,
  });
  // 1. 文字・語彙 — 漢字読み 6, 文脈規定 7, 言い換え類義 6, 用法 6 (el N1 no tiene 表記 ni 語形成)
  const q1 = g.yomi(6);
  const q3 = g.bunmyaku(7);
  const q4 = paraphraseQs(PARAPHRASE_N1, aiParaphrase, 6);
  const q5 = usageQs(USAGE_N1, 6);
  //    文法 — 文法形式 10, 組み立て 5, 文章の文法 4
  const q6 = grammarQs(GRAMMAR_N1, 10);
  const q7 = g.star(5);
  const q8 = textGrammarQs(TEXT_GRAMMAR_N1);
  //    読解 — 短文 4, 中文 9 (3 textos), 長文 4, 統合理解 2, 主張理解 3, 情報検索 2
  const q9 = readQs('内容理解（短文）', 'Lee cada texto y responde.', sample(READING_SHORT_N1, 4));
  const q10 = readQs('内容理解（中文）', 'Lee el texto y responde.', sample(READING_MID_N1, 3));
  const q11 = readQs('内容理解（長文）', 'Lee el texto y responde.', sample(READING_LONG_N1, 1));
  const q12 = readQs('統合理解', 'Lee los textos A y B y responde.', sample(INTEGRATED_N1, 1));
  const q13 = readQs('主張理解（長文）', 'Lee el texto y responde.', sample(THESIS_N1, 1));
  const q14 = readQs('情報検索', 'Mira la información y responde.', sample(INFO_N1, 1));
  // 2. 聴解 — 課題理解 5, ポイント理解 6, 概要理解 5, 即時応答 11, 統合理解 3
  const q15 = listeningQs(LISTENING_N1, LISTENING_N1_COUNTS);
  return [...q1, ...q3, ...q4, ...q5, ...q6, ...q7, ...q8, ...q9, ...q10, ...q11, ...q12, ...q13, ...q14, ...q15];
}

// 語形成: prefijo o sufijo que forma la palabra.
function wordFormQs(bank, n) {
  return sample(bank, n).map(p => {
    const { options, answer } = shuffled(p.options);
    return { section: 1, part: '語形成', instr: '¿Qué va en （　） para formar la palabra?', stem: big(ruby(p.s)), options: options.map(o => ruby(o)), answer,
      explain: `${ruby(p.s.replace('（　）', p.options[0]))}<br>${esc(p.es)}` };
  });
}

// ---------- Piezas comunes desde el N4 ----------
function usageQs(bank, n) {
  return sample(bank, n).map(u => {
    const { options, answer } = shuffled(u.options);
    return { section: 1, part: '用法', instr: 'Elige la frase en la que la palabra está bien usada.', stem: big(`<b>${ruby(u.w)}</b>`, '1.5rem'),
      options: options.map(o => ruby(o)), answer, explain: esc(u.es) };
  });
}
export function grammarQs(bank, n) {
  return sample(bank, n).map(p => {
    const { options, answer } = shuffled(p.options);
    return { section: 2, part: '文法形式の判断', instr: '¿Qué va en （　）?', stem: big(ruby(p.s)), options: options.map(o => ruby(o)), answer, explain: `${ruby(p.s.replace(/（\s*）|（　+）/, p.options[0]))}<br>${esc(p.es)}` };
  });
}
function textGrammarQs(bank) {
  const tg = sample(bank, 1)[0];
  const nums = ['１', '２', '３', '４', '５'];
  return tg.blanks.map((b, i) => {
    const { options, answer } = shuffled(b.options);
    return { section: 2, part: '文章の文法', instr: 'Lee el texto y elige lo que va en cada hueco.', passage: i === 0 ? `【${tg.title}】\n${tg.text}` : null, passageRef: tg.id,
      stem: `<span class="jp">（${nums[i]}）</span>`, options: options.map(o => ruby(o)), answer, explain: '' };
  });
}
export function readQs(part, instr, passages) {
  return passages.flatMap(p => p.questions.map((q, i) => {
    const { options, answer } = shuffled(q.options, q.answer, q.keepOrder);
    return { section: 2, reading: true, part, instr, passage: i === 0 ? p.text : null, passageRef: p.id,
      stem: `<span class="jp">${ruby(q.q)}</span>`, options: options.map(o => ruby(o)), answer, explain: '' };
  }));
}
function listeningQs(bank, counts) {
  return Object.entries(counts).flatMap(([type, n]) => sample(bank.filter(l => l.type === type), n).map(listeningQ));
}

// ---------- Examen ----------
export function renderExam(level) {
  const cfg = EXAMS[level];
  if (!cfg || state.settings.lang !== 'ja') { location.replace('#/examenes'); return; }
  const el = app();
  const here = `#/examen/${level}`;
  if (sessionStorage.getItem('kotoba:aiParaphrase') === '1' && aiReady()) {
    el.innerHTML = '<div class="card" style="text-align:center"><div style="font-size:2.5rem">✨</div><h2>Preparando el simulacro…</h2><p class="muted">Claude está creando preguntas nuevas de 言い換え類義.</p></div>';
    generateParaphrase(cfg.paraphraseN, sample(cfg.paraphrase, 12), cfg.exam)
      .then(items => { if (location.hash === here) startExam(cfg, items); })
      .catch(e => { toast(e.message + ' Se usan las preguntas del temario.'); if (location.hash === here) startExam(cfg, []); });
  } else startExam(cfg, []);
}

function startExam(cfg, aiParaphrase) {
  const questions = cfg.build(aiParaphrase);
  const answers = new Array(questions.length).fill(null);
  const timed = sessionStorage.getItem('kotoba:timed') !== '0';
  const endAt = Date.now() + cfg.minutes * 60 * 1000;
  let section = 1, timer;
  const el = app();

  function drawSection() {
    const qs = questions.map((q, i) => ({ q, i })).filter(x => x.q.section === section);
    let lastPart = '', lastPassage = '';
    el.innerHTML = `
      <div class="row spread"><h1 style="margin:0">${SECTIONS[section]}</h1>${timed ? '<span class="timer badge" id="timer"></span>' : ''}</div>
      <p class="muted small">JLPT ${cfg.exam} · Sección ${section} de 3 · ${qs.length} preguntas. ${section === 3 ? 'Puedes escuchar cada audio dos veces.' : 'No hay corrección hasta el final, como en el examen real.'}</p>
      ${qs.map(({ q, i }) => {
        let head = '';
        if (q.part !== lastPart) { head += `<h3>${esc(q.part)}</h3><p class="small muted">${esc(q.instr)}</p>`; lastPart = q.part; }
        if (q.passage && q.passageRef !== lastPassage) { head += `<div class="card soft jp" style="white-space:pre-wrap;font-size:1.1rem;line-height:2">${ruby(q.passage)}</div>`; lastPassage = q.passageRef; }
        return `${head}<div class="card" data-q="${i}">
          <div class="row"><b>${i + 1}.</b> ${q.listening ? `<button class="btn small" data-play="${i}">▶️ Escuchar</button><span class="small muted" data-plays="${i}"></span>` : ''}</div>
          ${q.listening && section === 3 ? `<p class="small">${esc(q.instr)}</p>` : ''}
          <div style="margin:8px 0">${q.stem}</div>
          <div class="choices">${q.options.map((o, k) => `<button class="choice jp ${answers[i] === k ? 'selected' : ''}" data-a="${k}">${k + 1}. ${o}</button>`).join('')}</div>
        </div>`;
      }).join('')}
      <div class="footer-actions"><button class="btn primary block" id="nextSec">${section < 3 ? 'Siguiente sección →' : 'Entregar examen'}</button></div>`;

    el.querySelectorAll('[data-q]').forEach(card => {
      const i = +card.dataset.q;
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        answers[i] = +b.dataset.a;
        card.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('selected', x === b));
      }));
    });
    el.querySelectorAll('[data-play]').forEach(b => {
      let plays = 0;
      b.addEventListener('click', async () => {
        if (plays >= 2) return;
        plays++;
        b.disabled = true;
        el.querySelector(`[data-plays="${b.dataset.play}"]`).textContent = `${plays}/2`;
        const l = questions[+b.dataset.play].listening;
        // Cada personaje con su voz (F/M); la pregunta y las opciones, con la voz de narrador.
        await speakDialogue(l.script);
        const rest = [];
        if (l.speakOptions) rest.push(...l.options.map((o, k) => `${k + 1}。${o}`));
        if (l.script.length) rest.push(l.q);
        await speakSequence(rest);
        b.disabled = plays >= 2;
      });
    });
    el.querySelector('#nextSec').addEventListener('click', () => {
      const blank = qs.filter(({ i }) => answers[i] === null).length;
      if (blank && !confirm(`Tienes ${blank} preguntas sin contestar. ¿Continuar?`)) return;
      if (section < 3) { section++; drawSection(); window.scrollTo(0, 0); } else finish();
    });
    tick();
  }

  function tick() {
    if (!timed) return;
    clearInterval(timer);
    const upd = () => {
      const t = el.querySelector('#timer');
      if (!t) { clearInterval(timer); return; }
      const ms = endAt - Date.now();
      if (ms <= 0) { clearInterval(timer); alert('¡Se acabó el tiempo!'); finish(); return; }
      t.textContent = `⏱ ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
    };
    upd();
    timer = setInterval(upd, 1000);
  }

  function finish() {
    clearInterval(timer);
    speechSynthesis?.cancel();
    const sec = s => {
      const qs = questions.map((q, i) => ({ q, i })).filter(x => x.q.section === s);
      return { ok: qs.filter(({ q, i }) => answers[i] === q.answer).length, n: qs.length };
    };
    const s1 = sec(1), s2 = sec(2), s3 = sec(3);
    // Cada bloque puntuado se escala a su máximo según los aciertos de sus preguntas.
    const blocks = cfg.scores.map(b => {
      const qs = questions.map((q, i) => ({ q, i })).filter(x => b.test(x.q));
      const ok = qs.filter(({ q, i }) => answers[i] === q.answer).length;
      return { ...b, pts: qs.length ? Math.round((ok / qs.length) * b.max) : 0 };
    });
    const total = blocks.reduce((a, b) => a + b.pts, 0);
    const passed = total >= cfg.pass && blocks.every(b => b.pts >= b.min);
    state.exams.push({ lang: 'ja', title: `Simulacro JLPT ${cfg.exam}`, date: Date.now(), total, sections: Object.fromEntries(blocks.map(b => [b.key, b.pts])), passed });
    // Los fallos de vocabulario y frases van al repaso de errores.
    questions.forEach((q, i) => { const id = q.vid || q.sid; if (id && answers[i] !== q.answer && state.cards[id]) state.mistakes[id] = (state.mistakes[id] || 0) + 1; });
    save();
    addXp(30, 'lesson');
    const wrong = questions.map((q, i) => ({ q, i })).filter(({ q, i }) => answers[i] !== q.answer);
    el.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:3rem">${passed ? '🏆' : '📚'}</div>
        <h1>${passed ? '¡Apto! 合格' : 'No apto 不合格'}</h1>
        <div class="stat"><div class="num">${total}<span class="muted" style="font-size:1rem">/180</span></div></div>
        <table class="scores" style="margin-top:12px">
          ${blocks.map(b => `<tr><td>${b.label}</td><td><b>${b.pts}</b>/${b.max}</td><td>${b.pts >= b.min ? '✅' : `❌ mín. ${b.min}`}</td></tr>`).join('')}
        </table>
        <p class="small muted">Para aprobar el ${cfg.exam}: ${cfg.pass}/180.<br>Aciertos — Vocabulario: ${s1.ok}/${s1.n} · Gramática y lectura: ${s2.ok}/${s2.n} · Audición: ${s3.ok}/${s3.n}</p>
      </div>
      <h2>Revisión de errores (${wrong.length})</h2>
      ${wrong.map(({ q, i }) => `<div class="card">
        <div class="small muted">${i + 1}. ${esc(q.part)}</div>
        <div style="margin:6px 0">${q.stem}</div>
        <div class="feedback bad small">Tu respuesta: ${answers[i] === null ? '(en blanco)' : q.options[answers[i]]}</div>
        <div class="feedback ok small" style="margin-top:6px">Correcta: ${q.options[q.answer]}${q.explain ? `<div class="jp" style="margin-top:6px">${q.explain}</div>` : ''}</div>
      </div>`).join('') || '<p>¡Ningún error! 素晴らしい！</p>'}
      <div class="grid" style="gap:8px"><a class="btn primary block" href="#/examenes">Volver a exámenes</a><a class="btn block" href="#/repaso/errores">Repasar mis errores</a></div>`;
    window.scrollTo(0, 0);
  }

  drawSection();
}

/** Solo para pruebas: genera las preguntas de un simulacro sin mostrarlo ni guardar nada. */
export const _buildExam = level => EXAMS[level]?.build([]);
