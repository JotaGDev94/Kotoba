// Simulacros de inglés (A1 y A2 con el formato del A2 Key y B1 con el del B1 Preliminary de Cambridge): Reading, Listening y, con IA, Writing.
// No es un examen oficial: la nota es orientativa (porcentaje, apto desde el 70 %).
import { state, save, addXp } from '../store.js';
import { course } from '../../data/courses.js';
import { SIGNS_A1, READING_A1, LISTENING_A1, WRITING_A1 } from '../../data/en/exam-a1.js';
import {
  SIGNS_A2, MATCH_A2, READING_LONG_A2, CLOZE_A2, OPEN_A2, WRITING_MSG_A2, WRITING_STORY_A2,
  LISTENING_SHORT_A2, LISTENING_NOTES_A2, LISTENING_LONG_A2, LISTENING_GIST_A2, LISTENING_MATCH_A2,
} from '../../data/en/exam-a2.js';
import {
  SIGNS_B1, MATCH_B1, READING_LONG_B1, GAPPED_B1, CLOZE_B1, OPEN_B1, WRITING_MSG_B1, WRITING_LONG_B1,
  LISTENING_SHORT_B1, LISTENING_GIST_B1, LISTENING_NOTES_B1, LISTENING_LONG_B1,
} from '../../data/en/exam-b1.js';
import { enFunctionWrongs } from '../exercises.js';
import { speak, speakSequence, speakDialogue } from '../tts.js';
import { aiReady, correctWriting } from '../ai.js';
import { esc, shuffle, sample, pick, normEn } from '../util.js';

const app = () => document.getElementById('app');
const EXAMS_EN = {
  a1: {
    id: 'a1', level: 'A1', title: 'Simulacro A1 (formato tipo A2 Key)', minutes: 60, writingMinutes: 15, pass: 70, min: 50, build: opts => buildEnA1(opts),
    papers: { 1: 'Reading & Use of English', 2: 'Listening', 3: 'Writing' },
    intro: 'Partes con el estilo de los exámenes de Cambridge, adaptadas al temario A1:',
    reading: 'carteles y mensajes, textos cortos, elegir la palabra que falta y escribirla tú.',
    listening: 'diálogos cortos con una voz por personaje',
    writing: 'un mensaje de 25 palabras o más',
  },
  a2: {
    id: 'a2', level: 'A2', title: 'Simulacro A2 Key', minutes: 70, writingMinutes: 20, pass: 70, min: 50, build: opts => buildEnA2(opts),
    papers: { 1: 'Reading', 2: 'Listening', 3: 'Writing' },
    intro: 'Las mismas partes que el A2 Key de Cambridge:',
    reading: '30 preguntas en 5 partes: avisos, relacionar tres textos, un texto largo, huecos con opciones y huecos para escribir.',
    listening: '25 preguntas en 5 partes: diálogos cortos, completar notas, una conversación larga, idea general y relacionar',
    writing: 'un mensaje (25 palabras o más) y una historia a partir de tres escenas (35 o más)',
  },
  b1: {
    id: 'b1', level: 'B1', title: 'Simulacro B1 Preliminary', minutes: 75, writingMinutes: 45, pass: 70, min: 50, build: opts => buildEnB1(opts),
    papers: { 1: 'Reading', 2: 'Listening', 3: 'Writing' },
    intro: 'Las mismas partes que el B1 Preliminary de Cambridge:',
    reading: '32 preguntas en 6 partes: avisos, relacionar personas y textos, texto largo, frases que faltan, huecos con opciones y huecos para escribir.',
    listening: '25 preguntas en 4 partes: diálogos cortos, idea general, completar notas y una entrevista',
    writing: 'un correo y un artículo o historia de unas 100 palabras cada uno',
  },
};
// Sin contexto, a/the/some/any suelen admitir más de una respuesta: no se preguntan en los huecos.
const ARTICLES = new Set(['a', 'an', 'the', 'some', 'any']);
// En el hueco escrito solo se preguntan palabras con una única respuesta razonable.
const OPEN_OK = new Set(['am', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'to', 'of', 'at', 'in', 'on', 'for', 'have', 'has', 'should', 'by', 'from']);
const WRITING_KEY = 'kotoba:enWriting';
const words = t => (String(t || '').match(/[A-Za-z’']+/g) || []).length;

export function enExamCards() {
  const c = course('en');
  const ai = aiReady();
  const exams = Object.values(EXAMS_EN).filter(x => c.levels.some(l => l.id === x.level && l.available));
  return `
    <div class="card soft">
      <label class="switch"><input type="checkbox" id="timedEn" checked> Con tiempo límite</label>
      ${ai ? `<label class="switch"><input type="checkbox" id="writingEn" ${sessionStorage.getItem(WRITING_KEY) === '0' ? '' : 'checked'}> ✍️ Incluir Writing corregido por la IA (usa tu clave)</label>`
        : '<p class="small muted" style="margin:0">✍️ Con una clave de API en Ajustes se añade la parte de Writing, corregida por la IA.</p>'}
    </div>` + exams.map(x => `
    <div class="card">
      <h2 style="margin:0">🇬🇧 ${esc(x.title)} <span class="badge">${x.level}</span></h2>
      <p>${esc(x.intro)}</p>
      <ol class="small">
        <li><b>${esc(x.papers[1])}</b> — ${esc(x.reading)}</li>
        <li><b>${esc(x.papers[2])}</b> — ${esc(x.listening)} (cada audio se puede escuchar dos veces; necesita voz inglesa en el dispositivo).</li>
        <li><b>${esc(x.papers[3])}</b> (opcional) — ${esc(x.writing)}, con corrección de la IA.</li>
      </ol>
      <p class="small muted">Nota orientativa en porcentaje: apto desde el ${x.pass} % en total y al menos un ${x.min} % en cada parte. Tiempo: ${x.minutes} minutos${ai ? ` (+${x.writingMinutes} con Writing)` : ''}. No equivale a una nota oficial de Cambridge.</p>
      <a class="btn primary" data-start-en="${x.id}" href="#/examen-en/${x.id}">Empezar simulacro</a>
    </div>`).join('');
}

/** Llamar tras pintar la página de exámenes. */
export function bindEnExamCards(root) {
  root.querySelectorAll('[data-start-en]').forEach(b => b.addEventListener('click', () => {
    sessionStorage.setItem('kotoba:timed', root.querySelector('#timedEn')?.checked ? '1' : '0');
    // Sin clave de IA no hay casilla: no se guarda nada, para que salga marcada al añadirla.
    const w = root.querySelector('#writingEn');
    if (w) sessionStorage.setItem(WRITING_KEY, w.checked ? '1' : '0');
  }));
}

// ---------- Construcción ----------
function shuffled(options, answer = 0) {
  const o = shuffle(options.map((x, k) => ({ x, k })));
  return { options: o.map(y => y.x), answer: o.findIndex(y => y.k === answer) };
}
const levelSentences = lvl => course('en').levels.filter(l => l.id === lvl).flatMap(l => l.units).flatMap(u => u.sentences);

export function buildEnA1({ writing = false } = {}) {
  const sentences = shuffle(levelSentences('A1'));
  const used = new Set();
  // Part 1 — carteles (5)
  const p1 = sample(SIGNS_A1, 5).map(s => { const { options, answer } = shuffled(s.options); return {
    paper: 1, part: 'Part 1 · Avisos y mensajes', instr: '¿Qué dice el aviso? Elige la respuesta correcta.',
    stem: `<div class="card soft" style="white-space:pre-wrap;font-weight:600">${esc(s.text)}</div>`, options: options.map(esc), answer }; });
  // Part 2 — lectura (2 textos)
  const p2 = sample(READING_A1, 2).flatMap(r => r.questions.map((q, i) => { const { options, answer } = shuffled(q.options); return {
    paper: 1, part: 'Part 2 · Comprensión lectora', instr: 'Lee el texto y responde.', passage: i === 0 ? `${r.title}\n\n${r.text}` : null, passageRef: r.id,
    stem: esc(q.q), options: options.map(esc), answer }; }));
  // Part 3 — hueco con opciones (6), a partir de frases del curso
  const p3 = [];
  for (const s of sentences) {
    if (p3.length >= 6) break;
    const idxs = s.tokens.map((t, i) => t.p && !ARTICLES.has(t.t.toLowerCase()) ? i : -1).filter(i => i >= 0);
    if (!idxs.length) continue;
    const bi = pick(idxs);
    const correct = s.tokens[bi].t;
    const wrongs = enFunctionWrongs(correct, 'en');
    if (wrongs.length < 2) continue;
    used.add(s.id);
    const { options, answer } = shuffled([correct, ...wrongs.slice(0, 2)]);
    p3.push({ paper: 1, part: 'Part 3 · Elige la palabra', instr: 'Elige la palabra que completa la frase.',
      stem: gapped(s, bi), options: options.map(esc), answer, explain: `${esc(s.full)}<br><span class="small muted">${esc(s.es)}</span>` });
  }
  // Part 4 — hueco abierto (5): escribe la palabra
  const p4 = [];
  for (const s of sentences) {
    if (p4.length >= 5) break;
    if (used.has(s.id)) continue;
    const idxs = s.tokens.map((t, i) => t.p && OPEN_OK.has(t.t.toLowerCase()) ? i : -1).filter(i => i >= 0);
    if (!idxs.length) continue;
    const bi = pick(idxs);
    used.add(s.id);
    p4.push({ paper: 1, part: 'Part 4 · Escribe la palabra', instr: 'Escribe UNA palabra para completar la frase. Tienes la traducción como ayuda.', open: true,
      stem: `${gapped(s, bi)}<div class="small muted">${esc(s.es)}</div>`, accept: [s.tokens[bi].t], explain: esc(s.full) });
  }
  // Listening — 8 diálogos (una voz por personaje) + 4 frases del curso
  const l1 = sample(LISTENING_A1, 8).map(l => { const { options, answer } = shuffled(l.options); return {
    paper: 2, part: 'Part 1 · Diálogos cortos', instr: 'Escucha y elige la respuesta correcta.', context: l.context,
    script: l.script, question: l.q, stem: `<b>${esc(l.q)}</b>`, options: options.map(esc), answer,
    explain: l.script.map(([w, t]) => `${esc(w)}: ${esc(t)}`).join('<br>') }; });
  const l2 = sample(sentences.filter(s => !used.has(s.id)), 4).map(s => {
    const others = sample(sentences.filter(x => x !== s && x.es !== s.es), 2);
    const { options, answer } = shuffled([s.es, ...others.map(x => x.es)]);
    return { paper: 2, part: 'Part 2 · ¿Qué significa?', instr: 'Escucha la frase y elige lo que significa.', lines: [s.full],
      stem: '', options: options.map(esc), answer, explain: esc(s.full) };
  });
  // Writing (opcional, corrige la IA)
  const w = writing ? [{ ...pick(WRITING_A1), paper: 3, part: 'Part 5 · Mensaje corto', instr: 'Escribe en inglés. Responde a los tres puntos.', writing: true, minWords: 25 }] : [];
  return [...p1, ...p2, ...p3, ...p4, ...l1, ...l2, ...w];
}
// ---------- A2 Key: 30 preguntas de Reading y 25 de Listening ----------
/** Frase del texto que contiene el hueco n, con todos los huecos ya resueltos (para la revisión). */
function gapSentence(text, n, right) {
  const s = text.split(/(?<=[.!?:])\s+|\n+/).find(x => x.includes(`[${n}]`)) || '';
  return esc(s).replace(/\[(\d)\]/g, (_, k) => +k === n ? `<b>${esc(right[k - 1])}</b>` : esc(right[k - 1]));
}
const numbered = text => text.replace(/\[(\d)\]/g, '($1) ______');

export function buildEnA2({ writing = false } = {}) {
  const mcq = (paper, part, instr, q, extra = {}) => {
    const { options, answer } = shuffled(q.options);
    return { paper, part, instr, stem: `<b>${esc(q.q)}</b>`, options: options.map(esc), answer, ...extra };
  };
  const scriptHtml = l => l.script.map(([w, t]) => `${esc(w)}: ${esc(t)}`).join('<br>');
  // Reading
  const r1 = sample(SIGNS_A2, 6).map(s => mcq(1, 'Part 1 · Avisos y mensajes', '¿Qué dice el aviso? Elige la respuesta correcta.', s,
    { stem: `<div class="card soft" style="white-space:pre-wrap;font-weight:600">${esc(s.text)}</div>` }));
  const m = pick(MATCH_A2);
  const r2 = m.questions.map(([q, a], i) => ({ paper: 1, part: 'Part 2 · ¿De quién habla?', instr: 'Lee los tres textos y elige a la persona correcta.', passageRef: m.id,
    passage: i === 0 ? `${m.title}\n\n${m.names.map((n, k) => `${n.toUpperCase()}\n${m.texts[k]}`).join('\n\n')}` : null, stem: `<b>${esc(q)}</b>`, options: m.names.map(esc), answer: a }));
  const l = pick(READING_LONG_A2);
  const r3 = l.questions.map((q, i) => mcq(1, 'Part 3 · Texto largo', 'Lee el texto y responde.', q, { passageRef: l.id, passage: i === 0 ? `${l.title}\n\n${l.text}` : null }));
  const c = pick(CLOZE_A2);
  const r4 = c.gaps.map((options, i) => mcq(1, 'Part 4 · Completa el texto', 'Elige la palabra correcta para cada hueco.', { options },
    { passageRef: c.id, passage: i === 0 ? `${c.title}\n\n${numbered(c.text)}` : null, stem: `<b>Hueco (${i + 1})</b>`, explain: gapSentence(c.text, i + 1, c.gaps.map(x => x[0])) }));
  const o = pick(OPEN_A2);
  const r5 = o.gaps.map((accept, i) => ({ paper: 1, part: 'Part 5 · Escribe la palabra', instr: 'Escribe UNA palabra en cada hueco.', open: true, passageRef: o.id,
    passage: i === 0 ? `${o.title}\n\n${numbered(o.text)}` : null, stem: `<b>Hueco (${i + 1})</b>`, accept, explain: gapSentence(o.text, i + 1, o.gaps.map(x => x[0])) }));
  // Listening
  const short = (bank, part) => sample(bank, 5).map(x => mcq(2, part, 'Escucha y elige la respuesta correcta.', x, { context: x.context, script: x.script, question: x.q, explain: scriptHtml(x) }));
  const n = pick(LISTENING_NOTES_A2), g = pick(LISTENING_LONG_A2), x = pick(LISTENING_MATCH_A2);
  const l2 = n.notes.map(([label, accept]) => ({ paper: 2, part: 'Part 2 · Completa las notas', instr: 'Escucha y completa la información.', open: true, placeholder: 'palabra, número u hora',
    group: n, stem: `<b>${esc(label)}</b>`, accept, explain: scriptHtml(n) }));
  const l3 = g.questions.map(q => mcq(2, 'Part 3 · Conversación', 'Escucha la conversación y responde a las cinco preguntas.', q, { group: g, explain: scriptHtml(g) }));
  const l5 = x.people.map((p, i) => ({ paper: 2, part: 'Part 5 · Relaciona', instr: 'Elige una opción para cada persona. Sobran tres.', select: true, group: x,
    stem: `<b>${esc(p)}</b>`, options: x.options.map(esc), answer: x.answers[i], explain: scriptHtml(x) }));
  for (const q of [...l2, ...l3, ...l5]) q.explain = `<details><summary>Ver lo que decía el audio</summary>${q.explain}</details>`;
  // Writing (opcional, corrige la IA)
  const w = writing ? [
{ ...pick(WRITING_MSG_A2), paper: 3, part: 'Part 6 · Mensaje corto', instr: 'Escribe en inglés. Responde a los tres puntos.', writing: true, minWords: 25 },
    { ...pick(WRITING_STORY_A2), task: 'Look at the three scenes. Write the story.', paper: 3, part: 'Part 7 · Una historia', instr: 'Cuenta en inglés, en pasado, lo que ocurre en las tres escenas.', writing: true, minWords: 35 },
  ] : [];
  return [...r1, ...r2, ...r3, ...r4, ...r5, ...short(LISTENING_SHORT_A2, 'Part 1 · Diálogos cortos'), ...l2, ...l3, ...short(LISTENING_GIST_A2, 'Part 4 · Idea general'), ...l5, ...w];
}

// ---------- B1 Preliminary: 32 preguntas de Reading y 25 de Listening ----------
export function buildEnB1({ writing = false } = {}) {
  const scriptHtml = l => l.script.map(([w, t]) => `${esc(w)}: ${esc(t)}`).join('<br>');
  const audio = l => `<details><summary>Ver lo que decía el audio</summary>${scriptHtml(l)}</details>`;
  const mcq = (paper, part, instr, q, extra = {}) => {
    const { options, answer } = shuffled(q.options);
    return { paper, part, instr, stem: `<b>${esc(q.q)}</b>`, options: options.map(esc), answer, ...extra };
  };
  // Reading
  const r1 = sample(SIGNS_B1, 5).map(s => mcq(1, 'Part 1 · Avisos y mensajes', '¿Qué dice el texto? Elige la respuesta correcta.', s,
    { stem: `<div class="card soft" style="white-space:pre-wrap;font-weight:600">${esc(s.text)}</div>` }));
  const m = pick(MATCH_B1);
  const r2 = m.people.map(([, text], i) => ({ paper: 1, part: 'Part 2 · Relaciona personas y textos', instr: `${m.instr} Sobran tres.`, select: true, passageRef: m.id,
    passage: i === 0 ? `${m.title}\n\n${m.texts.map(([t, x], k) => `${'ABCDEFGH'[k]}. ${t.toUpperCase()}\n${x}`).join('\n\n')}` : null, stem: esc(text), options: m.texts.map(x => esc(x[0])), answer: m.answers[i] }));
  const l = pick(READING_LONG_B1);
  const r3 = l.questions.map((q, i) => mcq(1, 'Part 3 · Texto largo', 'Lee el texto y responde.', q, { passageRef: l.id, passage: i === 0 ? `${l.title}\n\n${l.text}` : null }));
  const g = pick(GAPPED_B1);
  const order = shuffle(g.sentences.map((_, k) => k));
  const r4 = [0, 1, 2, 3, 4].map(i => ({ paper: 1, part: 'Part 4 · Frases que faltan', instr: 'Elige la frase que va en cada hueco. Sobran tres.', select: true, lettersOnly: true, passageRef: g.id,
    passage: i === 0 ? `${g.title}\n\n${numbered(g.text)}\n\n${order.map((k, n) => `${'ABCDEFGH'[n]}. ${g.sentences[k]}`).join('\n')}` : null,
    stem: `<b>Hueco (${i + 1})</b>`, options: order.map(k => esc(g.sentences[k])), answer: order.indexOf(i) }));
  const c = pick(CLOZE_B1);
  const r5 = c.gaps.map((options, i) => mcq(1, 'Part 5 · Completa el texto', 'Elige la palabra correcta para cada hueco.', { options },
    { passageRef: c.id, passage: i === 0 ? `${c.title}\n\n${numbered(c.text)}` : null, stem: `<b>Hueco (${i + 1})</b>`, explain: gapSentence(c.text, i + 1, c.gaps.map(x => x[0])) }));
  const o = pick(OPEN_B1);
  const r6 = o.gaps.map((accept, i) => ({ paper: 1, part: 'Part 6 · Escribe la palabra', instr: 'Escribe UNA palabra en cada hueco.', open: true, passageRef: o.id,
    passage: i === 0 ? `${o.title}\n\n${numbered(o.text)}` : null, stem: `<b>Hueco (${i + 1})</b>`, accept, explain: gapSentence(o.text, i + 1, o.gaps.map(x => x[0])) }));
  // Listening
  const short = (bank, n, part) => sample(bank, n).map(x => mcq(2, part, 'Escucha y elige la respuesta correcta.', x, { context: x.context, script: x.script, question: x.q, explain: scriptHtml(x) }));
  const n = pick(LISTENING_NOTES_B1), v = pick(LISTENING_LONG_B1);
  const l3 = n.notes.map(([label, accept]) => ({ paper: 2, part: 'Part 3 · Completa las notas', instr: 'Escucha y completa la información.', open: true, placeholder: 'palabra, número o fecha',
    group: n, stem: `<b>${esc(label)}</b>`, accept, explain: audio(n) }));
  const l4 = v.questions.map(q => mcq(2, 'Part 4 · Entrevista', 'Escucha la entrevista y responde a las seis preguntas.', q, { group: v, explain: audio(v) }));
  // Writing (opcional, corrige la IA)
  const w = writing ? [
    { ...pick(WRITING_MSG_B1), paper: 3, part: 'Part 1 · Correo electrónico', instr: 'Contesta en inglés usando los cuatro puntos. Unas 100 palabras.', writing: true, minWords: 80, b1: true },
    { ...pick(WRITING_LONG_B1), paper: 3, part: 'Part 2 · Artículo o historia', instr: 'Escribe en inglés unas 100 palabras.', writing: true, minWords: 80, b1: true, free: true },
  ] : [];
  return [...r1, ...r2, ...r3, ...r4, ...r5, ...r6, ...short(LISTENING_SHORT_B1, 7, 'Part 1 · Diálogos cortos'), ...short(LISTENING_GIST_B1, 6, 'Part 2 · Idea general'), ...l3, ...l4, ...w];
}
function gapped(s, bi) {
  return `<div style="font-size:1.2rem">${s.tokens.map((t, i) => i === bi ? '<b>______</b>' : esc(t.t)).join(' ')}</div>`;
}
const writingPrompt = q => q.b1
  ? `${q.task} Include: ${q.points.join('; ')}. Write about 100 words. (Examen tipo B1 Preliminary, Writing: valora contenido, comunicación, organización y lengua; nivel B1.)`
  : q.scenes
  ? `Look at the three scenes and write the story: ${q.scenes.map((s, k) => `${k + 1}) ${s}`).join(' ')} Write ${q.minWords} words or more. (Examen tipo A2 Key, Writing Part 7: valora que cuente las 3 escenas en orden, que se entienda y la corrección; nivel A2.)`
  : `${q.task} In your message: ${q.points.join('; ')}. Write ${q.minWords} words or more. (Examen tipo A2 Key, Writing Part 6: valora que responda a los 3 puntos, que se entienda y la corrección; nivel A1-A2.)`;

// ---------- Examen ----------
export function renderEnExam(id) {
  const cfg = EXAMS_EN[id];
  if (!cfg || state.settings.lang !== 'en') { location.replace('#/examenes'); return; }
  const withWriting = sessionStorage.getItem(WRITING_KEY) === '1' && aiReady();
  const questions = cfg.build({ writing: withWriting });
  const PAPERS = cfg.papers;
  const nPapers = withWriting ? 3 : 2;
  const answers = new Array(questions.length).fill(null);
  const timed = sessionStorage.getItem('kotoba:timed') !== '0';
  const endAt = Date.now() + (cfg.minutes + (withWriting ? cfg.writingMinutes : 0)) * 60 * 1000;
  let paper = 1, timer, finished = false;
  const el = app();

  function draw() {
    const qs = questions.map((q, i) => ({ q, i })).filter(x => x.q.paper === paper);
    let lastPart = '', lastPassage = '', lastGroup = '';
    el.innerHTML = `
      <div class="row spread"><h1 style="margin:0">${PAPERS[paper]}</h1>${timed ? '<span class="timer badge" id="timer"></span>' : ''}</div>
      <p class="muted small">${esc(cfg.title)} · Parte ${paper} de ${nPapers} · ${qs.length} ${qs.length === 1 ? 'tarea' : 'preguntas'}. ${paper === 2 ? 'Puedes escuchar cada audio dos veces.' : 'No hay corrección hasta el final.'}</p>
      ${qs.map(({ q, i }) => {
        let head = '';
        if (q.part !== lastPart) { head += `<h3>${esc(q.part)}</h3><p class="small muted">${esc(q.instr)}</p>`; lastPart = q.part; }
        if (q.passage && q.passageRef !== lastPassage) { head += `<div class="card soft" style="white-space:pre-wrap;line-height:1.7">${esc(q.passage)}</div>`; lastPassage = q.passageRef; }
        if (q.group && q.group.id !== lastGroup) { head += `<div class="card soft"><p class="small" style="margin-top:0">${esc(q.group.context)}</p><button class="btn small" data-play="${i}">▶️ Escuchar</button> <span class="small muted" data-plays="${i}"></span>${q.group.title ? `<p style="margin-bottom:0"><b>${esc(q.group.title)}</b></p>` : ''}</div>`; lastGroup = q.group.id; }
        if (q.writing) return `${head}<div class="card" data-q="${i}">
          <p><b>${esc(q.task)}</b></p>
          ${q.scenes ? `<ol>${q.scenes.map(s => `<li style="margin:6px 0">${esc(s)}</li>`).join('')}</ol>` : `<p class="small">${q.free ? 'Remember to:' : 'In your message:'}</p><ul class="small">${q.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`}
          <p class="small muted">Write ${q.minWords} words or more.</p>
          <textarea class="text" data-write="${i}" rows="7" autocapitalize="sentences" spellcheck="false" placeholder="${q.free ? '' : q.scenes ? 'One day …' : 'Hi …'}">${esc(answers[i] ?? '')}</textarea>
          <div class="small muted" data-wc>${words(answers[i])} palabras</div>
        </div>`;
        return `${head}<div class="card" data-q="${i}">
          <div class="row"><b>${i + 1}.</b> ${q.script || q.lines ? `<button class="btn small" data-play="${i}">▶️ Escuchar</button><span class="small muted" data-plays="${i}"></span>` : ''}${q.context ? `<span class="small muted">${esc(q.context)}</span>` : ''}</div>
          <div style="margin:8px 0">${q.stem}</div>
          ${q.select ? `<select data-sel="${i}"><option value="">Elige…</option>${q.options.map((o, k) => `<option value="${k}" ${answers[i] === k ? 'selected' : ''}>${'ABCDEFGH'[k]}${q.lettersOnly ? '' : `. ${o}`}</option>`).join('')}</select>`
            : q.open ? `<input class="text" data-open="${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${q.placeholder || 'una palabra'}" value="${esc(answers[i] ?? '')}">`
            : `<div class="choices">${q.options.map((o, k) => `<button class="choice ${answers[i] === k ? 'selected' : ''}" data-a="${k}">${'ABCD'[k]}. ${o}</button>`).join('')}</div>`}
        </div>`;
      }).join('')}
      <div class="footer-actions"><button class="btn primary block" id="nextPaper">${paper < nPapers ? 'Siguiente parte →' : 'Entregar examen'}</button></div>`;

    el.querySelectorAll('[data-q]').forEach(card => {
      const i = +card.dataset.q;
      card.querySelectorAll('[data-a]').forEach(b => b.addEventListener('click', () => {
        answers[i] = +b.dataset.a;
        card.querySelectorAll('[data-a]').forEach(x => x.classList.toggle('selected', x === b));
      }));
    });
    el.querySelectorAll('[data-open]').forEach(inp => inp.addEventListener('input', () => { answers[+inp.dataset.open] = inp.value.trim() || null; }));
    el.querySelectorAll('[data-sel]').forEach(s => s.addEventListener('change', () => { answers[+s.dataset.sel] = s.value === '' ? null : +s.value; }));
    el.querySelectorAll('[data-write]').forEach(ta => ta.addEventListener('input', () => {
      answers[+ta.dataset.write] = ta.value.trim() || null;
      ta.parentElement.querySelector('[data-wc]').textContent = `${words(ta.value)} palabras`;
    }));
    el.querySelectorAll('[data-play]').forEach(b => {
      let plays = 0;
      b.addEventListener('click', async () => {
        if (plays >= 2) return;
        plays++;
        b.disabled = true;
        el.querySelector(`[data-plays="${b.dataset.play}"]`).textContent = `${plays}/2`;
        const q = questions[+b.dataset.play];
        if (q.group) await speakDialogue(q.group.script, { lang: 'en' });
        else if (q.script) { await speakDialogue(q.script, { lang: 'en' }); await speak(q.question, { lang: 'en' }); }
        else await speakSequence(q.lines, { lang: 'en' });
        b.disabled = plays >= 2;
      });
    });
    el.querySelector('#nextPaper').addEventListener('click', () => {
      const blank = qs.filter(({ i }) => answers[i] === null).length;
      if (blank && !confirm(`Tienes ${blank} ${blank === 1 ? 'pregunta' : 'preguntas'} sin contestar. ¿Continuar?`)) return;
      if (paper < nPapers) { paper++; draw(); window.scrollTo(0, 0); } else finish();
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
      if (ms <= 0) { clearInterval(timer); alert('Time’s up! ¡Se acabó el tiempo!'); finish(); return; }
      t.textContent = `⏱ ${Math.floor(ms / 60000)}:${String(Math.floor(ms / 1000) % 60).padStart(2, '0')}`;
    };
    upd();
    timer = setInterval(upd, 1000);
  }

  const isRight = (q, a) => q.open ? a != null && q.accept.some(x => normEn(x) === normEn(a)) : a === q.answer;

  async function finish() {
    if (finished) return;
    finished = true;
    clearInterval(timer);
    speechSynthesis?.cancel();
    // Writing: la IA pone nota de 0 a 10. Si falla, esa parte no cuenta (se avisa).
    let writingErr = '';
    const tasks = questions.map((q, i) => ({ q, text: answers[i] })).filter(x => x.q.writing);
    if (tasks.some(x => x.text)) el.innerHTML = '<div class="card" style="text-align:center"><div style="font-size:2.5rem">✍️</div><h2>Corrigiendo tu Writing…</h2><p class="muted">Claude está revisando lo que has escrito.</p></div>';
    await Promise.all(tasks.map(async x => {
      if (!x.text) { x.res = { score: 0, empty: true }; return; }
      try {
        x.res = await correctWriting(writingPrompt(x.q), x.text);
        // Por debajo del mínimo de palabras, como en Cambridge, se penaliza.
        if (words(x.text) < x.q.minWords) x.res.score = Math.min(x.res.score, 5);
      } catch (e) { writingErr = e.message; }
    }));
    const papers = [1, 2].map(p => {
      const qs = questions.map((q, i) => ({ q, i })).filter(x => x.q.paper === p);
      const ok = qs.filter(({ q, i }) => isRight(q, answers[i])).length;
      return { p, ok, n: qs.length, pct: Math.round((ok / qs.length) * 100) };
    });
    if (tasks.length && !writingErr) {
      const ok = tasks.reduce((a, x) => a + x.res.score, 0), n = tasks.length * 10;
      papers.push({ p: 3, ok, n, pct: Math.round((ok / n) * 100) });
    }
    // Cada parte pesa lo mismo (como en Cambridge, donde cada destreza cuenta por igual).
    const total = Math.round(papers.reduce((a, x) => a + x.pct, 0) / papers.length);
    const passed = total >= cfg.pass && papers.every(x => x.pct >= cfg.min);
    const key = { 1: 'reading', 2: 'listening', 3: 'writing' };
    state.exams.push({ lang: 'en', title: cfg.title, date: Date.now(), total, max: 100, sections: Object.fromEntries(papers.map(x => [key[x.p], x.pct])), passed });
    save();
    addXp(30, 'lesson');
    const wrong = questions.map((q, i) => ({ q, i })).filter(({ q, i }) => !q.writing && !isRight(q, answers[i]));
    const yours = (q, a) => a === null ? '(en blanco)' : q.open ? esc(a) : q.options[a];
    const right = q => q.open ? esc(q.accept[0]) : q.options[q.answer];
    el.innerHTML = `
      <div class="card" style="text-align:center">
        <div style="font-size:3rem">${passed ? '🏆' : '📚'}</div>
        <h1>${passed ? 'Pass! ¡Apto!' : 'No apto todavía'}</h1>
        <div class="stat"><div class="num">${total}<span class="muted" style="font-size:1rem"> %</span></div></div>
        <table class="scores" style="margin-top:12px">
          ${papers.map(x => `<tr><td>${PAPERS[x.p]}</td><td><b>${x.ok}</b>/${x.n}</td><td>${x.pct} % ${x.pct >= cfg.min ? '✅' : `❌ mín. ${cfg.min} %`}</td></tr>`).join('')}
        </table>
        ${writingErr ? `<p class="small">⚠️ No se pudo corregir el Writing (${esc(writingErr)}); la nota no lo incluye.</p>` : ''}
        <p class="small muted">Nota orientativa: apto desde el ${cfg.pass} %; cada parte pesa lo mismo. No equivale a una nota oficial de Cambridge.</p>
      </div>
      ${tasks.filter(x => x.res && !x.res.empty).map(({ q, text, res }) => `<h2>Tu Writing · ${res.score}/10</h2><div class="card">
        <p class="small muted">${esc(q.task)} · ${words(text)} palabras${words(text) < q.minWords ? ` (menos de ${q.minWords}: nota máxima 5)` : ''}</p>
        <div class="feedback bad small" style="white-space:pre-wrap">${esc(text)}</div>
        <div class="feedback ok small" style="margin-top:6px;white-space:pre-wrap"><b>Corregido:</b><br>${esc(res.corrected)}</div>
        <div class="card soft small" style="margin-top:6px;white-space:pre-wrap"><b>Cómo lo diría un británico:</b><br>${esc(res.natural)}</div>
        ${res.comments_es?.length ? `<ul class="small">${res.comments_es.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      </div>`).join('')}
      <h2>Revisión de errores (${wrong.length})</h2>
      ${wrong.map(({ q, i }) => `<div class="card">
        <div class="small muted">${i + 1}. ${esc(q.part)}</div>
        <div style="margin:6px 0">${q.stem || ''}</div>
        <div class="feedback bad small">Tu respuesta: ${yours(q, answers[i])}</div>
        <div class="feedback ok small" style="margin-top:6px">Correcta: ${right(q)}${q.explain ? `<div style="margin-top:6px">${q.explain}</div>` : ''}</div>
      </div>`).join('') || '<p>¡Ningún error! Brilliant!</p>'}
      <div class="grid" style="gap:8px"><a class="btn primary block" href="#/examenes">Volver a exámenes</a><a class="btn block" href="#/ia/redaccion">✍️ Practicar Writing con IA</a></div>`;
    window.scrollTo(0, 0);
  }

  draw();
}
