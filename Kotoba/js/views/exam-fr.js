// Simulacros de francés con el formato del DELF. El motor (pantallas, tiempo y nota) es el de exam-en.js.
// La producción oral no se incluye: en el examen real es una entrevista con un examinador.
import { state } from '../store.js';
import { course } from '../../data/courses.js';
import { aiReady } from '../ai.js';
import { esc, shuffle, sample, pick } from '../util.js';
import { MESSAGES_A1, ANNONCES_A1, DIALOGUES_A1, SITUATIONS_A1, EMAILS_A1, SIGNS_A1, ADS_A1, ARTICLES_A1, FORMS_A1, WRITING_A1 } from '../../data/fr/exam-a1.js';
import { ANNONCES_A2, RADIO_A2, MESSAGES_A2, SITUATIONS_A2, ADS_A2, EMAILS_A2, DOCS_A2, ARTICLES_A2, WRITING_EVENT_A2, WRITING_REPLY_A2 } from '../../data/fr/exam-a2.js';
import { CONVERSATIONS_B1, RADIO_B1, REPORTS_B1, OFFERS_B1, ARTICLES_B1, WRITING_B1 } from '../../data/fr/exam-b1.js';
import { runExam, shuffled } from './exam-en.js';

const EXAMS_FR = {
  a1: {
    id: 'a1', level: 'A1', title: 'Simulacro DELF A1', minutes: 50, writingMinutes: 30, pass: 50, min: 20, build: opts => buildFrA1(opts),
    papers: { 1: 'Compréhension de l’oral', 2: 'Compréhension des écrits', 3: 'Production écrite' },
    listening: 'un mensaje de voz, un anuncio, cinco diálogos cortos y cuatro escenas para relacionar',
    reading: 'un mensaje, avisos y carteles, anuncios para relacionar con personas y un artículo',
    writing: 'rellenar una ficha y escribir un mensaje de 40 palabras o más',
  },
  a2: {
    id: 'a2', level: 'A2', title: 'Simulacro DELF A2', minutes: 55, writingMinutes: 45, pass: 50, min: 20, build: opts => buildFrA2(opts),
    papers: { 1: 'Compréhension de l’oral', 2: 'Compréhension des écrits', 3: 'Production écrite' },
    listening: 'seis anuncios breves, dos fragmentos de radio, un mensaje largo y cuatro diálogos para relacionar',
    reading: 'anuncios para relacionar con personas, un correo, un documento práctico y un artículo con verdadero o falso',
    writing: 'contar una experiencia y responder a un mensaje, de 60 palabras o más cada uno',
  },
  b1: {
    id: 'b1', level: 'B1', title: 'Simulacro DELF B1', minutes: 70, writingMinutes: 45, pass: 50, min: 20, build: opts => buildFrB1(opts),
    papers: { 1: 'Compréhension de l’oral', 2: 'Compréhension des écrits', 3: 'Production écrite' },
    listening: 'una conversación, un programa de radio y un reportaje, con seis preguntas cada uno',
    reading: 'comparar cuatro ofertas según unos criterios y dos artículos con preguntas y verdadero o falso',
    writing: 'dar tu opinión argumentada o contar una experiencia en 160 palabras o más',
  },
};
const FR_CONF = {
  lang: 'fr', listen: 1, writingName: 'Production écrite', official: 'del DELF', passWord: 'Bravo !', praise: 'Bravo !', timeUp: 'C’est fini !',
  remember: q => q.form ? 'La fiche :' : 'Dans votre message :', minText: n => `Écrivez ${n} mots ou plus.`, start: q => q.form ? 'Nom : …' : q.b1 ? 'À mon avis …' : 'Bonjour …',
  prompt: q => q.b1
    ? `${q.task} Il faut : ${q.points.join(' ; ')}. ${q.minWords} mots minimum. (Examen tipo DELF B1, producción escrita: valora que respete la consigna y la extensión, que presente hechos y exprese opiniones y sentimientos con detalle, la coherencia y los conectores, la variedad de vocabulario y el dominio de tiempos, subjuntivo y condicional; nivel B1.)`
    : q.a2
    ? `${q.task} Il faut : ${q.points.join(' ; ')}. ${q.minWords} mots minimum. (Examen tipo DELF A2, producción escrita: valora que trate todos los puntos, el uso del passé composé y el imparfait si cuenta algo, los conectores sencillos, el saludo y el registro si es una carta; nivel A2.)`
    : q.form
    ? `${q.task} Campos de la ficha: ${q.points.join('; ')}. (Examen tipo DELF A1, producción escrita, ejercicio 1: valora solo que cada campo tenga un dato comprensible y adecuado; no exijas frases completas; nivel A1.)`
    : `${q.task} Il faut : ${q.points.join(' ; ')}. ${q.minWords} mots minimum. (Examen tipo DELF A1, producción escrita, ejercicio 2: valora que cumpla los puntos, el saludo y el registro, el vocabulario y la gramática básicos; nivel A1.)`,
};

export function frExamCards() {
  const c = course('fr'), ai = aiReady();
  const exams = Object.values(EXAMS_FR).filter(x => c.levels.some(l => l.id === x.level && l.available));
  return `
    <div class="card soft">
      <label class="switch"><input type="checkbox" id="timedEn" checked> Con tiempo límite</label>
      ${ai ? `<label class="switch"><input type="checkbox" id="writingEn" ${sessionStorage.getItem('kotoba:enWriting') === '0' ? '' : 'checked'}> ✍️ Incluir la producción escrita corregida por la IA (usa tu clave)</label>`
        : '<p class="small muted" style="margin:0">✍️ Con una clave de API en Ajustes se añade la producción escrita, corregida por la IA.</p>'}
    </div>` + exams.map(x => `
    <div class="card">
      <h2 style="margin:0">🇫🇷 ${esc(x.title)} <span class="badge">${x.level}</span></h2>
      <p>Los mismos tipos de ejercicio que el DELF, menos la entrevista oral:</p>
      <ol class="small">
        <li><b>${esc(x.papers[1])}</b> — ${esc(x.listening)} (cada audio se puede escuchar dos veces; necesita voz francesa en el dispositivo).</li>
        <li><b>${esc(x.papers[2])}</b> — ${esc(x.reading)}.</li>
        <li><b>${esc(x.papers[3])}</b> (opcional) — ${esc(x.writing)}, con corrección de la IA.</li>
      </ol>
      <p class="small muted">Para aprobar, como en el DELF: ${x.pass} de 100 en total y al menos un ${x.min} % en cada parte (5 de 25). Tiempo: ${x.minutes} minutos${ai ? ` (+${x.writingMinutes} con la escrita)` : ''}. La nota es orientativa.</p>
      <a class="btn primary" data-start-en="${x.id}" href="#/examen-fr/${x.id}">Empezar simulacro</a>
    </div>`).join('');
}

export function renderFrExam(id) {
  const cfg = EXAMS_FR[id];
  if (!cfg || state.settings.lang !== 'fr') { location.replace('#/examenes'); return; }
  runExam({ ...FR_CONF, ...cfg });
}

const audio = l => `<details><summary>Ver lo que decía el audio</summary>${l.script.map(([, t]) => `— ${esc(t)}`).join('<br>')}</details>`;
const mcq = (paper, part, instr, q, extra = {}) => {
  const { options, answer } = shuffled(q.options);
  return { paper, part, instr, stem: `<b>${esc(q.q)}</b>`, options: options.map(esc), answer, ...extra };
};
/** Ejercicio de relacionar: una lista de opciones barajada, común a todas las personas. */
function matching(people, options, answers, extra) {
  const order = shuffle(options.map((_, k) => k));
  return people.map((p, i) => ({ select: true, stem: `<b>${esc(p)}</b>`, options: order.map(k => esc(options[k])), answer: order.indexOf(answers[i]), ...extra(i, order) }));
}

/** Lista de anuncios (con letra) que acompaña a un ejercicio de relacionar. */
const adsText = (p, order) => `${p.title}\n\n${order.map((k, n) => `${'ABCDEFGH'[n]}. ${p.texts[k][0].toUpperCase()}\n${p.texts[k][1]}`).join('\n\n')}`;

// ---------- DELF B1: 18 preguntas de oral y 27 de escrito ----------
export function buildFrB1({ writing = false } = {}) {
  const listen = (bank, part) => { const r = pick(bank); return r.questions.map(q => mcq(1, part, 'Escucha el documento y responde.', q, { group: r, explain: audio(r) })); };
  const o = [...listen(CONVERSATIONS_B1, 'Exercice 1 · Una conversación'), ...listen(RADIO_B1, 'Exercice 2 · La radio'), ...listen(REPORTS_B1, 'Exercice 3 · Un reportaje')];
  // Ofertas: dos criterios por anuncio (siempre el que no cumple, si lo hay) y la elección final.
  const f = pick(OFFERS_B1), order = shuffle(f.ads.map((_, k) => k));
  const offers = { paper: 2, part: 'Exercice 1 · Comparar ofertas', passageRef: f.id };
  const l1 = order.flatMap(k => {
    const no = f.ok[k].indexOf(0), first = no >= 0 ? no : pick([0, 1, 2, 3]);
    const second = pick([0, 1, 2, 3].filter(c => c !== first));
    return [first, second].sort().map(c => ({ ...offers, instr: '¿Cumple la oferta este criterio?', stem: `<b>${esc(f.ads[k][0])}</b> : ${esc(f.criteria[c])}`, options: ['Oui', 'Non'], answer: f.ok[k][c] ? 0 : 1 }));
  });
  l1[0].passage = `${f.title}\n\n${f.text}\n\n${order.map(k => `▪ ${f.ads[k][0].toUpperCase()}\n${f.ads[k][1]}`).join('\n\n')}`;
  l1.push({ ...offers, instr: 'Elige la oferta que cumple todos los criterios.', stem: '<b>Quelle offre choisissez-vous ?</b>', options: order.map(k => esc(f.ads[k][0])), answer: order.indexOf(f.best) });
  const l2 = sample(ARTICLES_B1, 2).flatMap((t, n) => {
    const base = { paper: 2, part: `Exercice ${n + 2} · Un artículo`, instr: 'Lee el texto y responde.', passageRef: t.id };
    return [...t.questions.map((q, i) => mcq(2, base.part, base.instr, q, { passageRef: t.id, passage: i === 0 ? `${t.title}\n\n${t.text}` : null })),
      ...t.vf.map(([frase, ok]) => ({ ...base, stem: `<b>Vrai ou faux ?</b> ${esc(frase)}`, options: ['Vrai', 'Faux'], answer: ok ? 0 : 1 }))];
  });
  const w = writing ? [{ ...pick(WRITING_B1), paper: 3, part: 'Production écrite', instr: 'Escribe en francés, trata todos los puntos y ordena tus ideas con conectores.', writing: true, b1: true, minWords: 160 }] : [];
  return [...o, ...l1, ...l2, ...w];
}

// ---------- DELF A2: 21 preguntas de oral y 21 de escrito ----------
export function buildFrA2({ writing = false } = {}) {
  const m = pick(MESSAGES_A2), s = pick(SITUATIONS_A2);
  const o1 = sample(ANNONCES_A2, 6).map(d => mcq(1, 'Exercice 1 · Anuncios y mensajes', 'Escucha y elige la respuesta correcta.', d, { context: d.context, script: d.script, question: d.q, explain: audio(d) }));
  const o2 = sample(RADIO_A2, 2).flatMap(r => r.questions.map(q => mcq(1, 'Exercice 2 · La radio', 'Escucha cada fragmento y responde.', q, { group: r, explain: audio(r) })));
  const o3 = m.questions.map(q => mcq(1, 'Exercice 3 · Un mensaje', 'Escucha el mensaje y responde.', q, { group: m, explain: audio(m) }));
  const o4 = matching(s.people, s.options, s.answers, () => ({ paper: 1, part: 'Exercice 4 · Relaciona', instr: 'Elige una opción para cada diálogo o persona. Sobran dos.', group: s, explain: audio(s) }));
  const p = pick(ADS_A2), e = pick(EMAILS_A2), d = pick(DOCS_A2), t = pick(ARTICLES_A2);
  const text = (r, part) => r.questions.map((q, i) => mcq(2, part, 'Lee el texto y responde.', q, { passageRef: r.id, passage: i === 0 ? `${r.title}\n\n${r.text}` : null }));
  const l1 = matching(p.people, p.texts.map(x => x[0]), p.answers, (i, order) => ({ paper: 2, part: 'Exercice 1 · Anuncios', instr: 'Elige el anuncio adecuado para cada persona. Sobran dos.', passageRef: p.id, passage: i === 0 ? adsText(p, order) : null }));
  const vf = t.vf.map(([frase, ok]) => ({ paper: 2, part: 'Exercice 4 · Un artículo', instr: 'Lee el texto y responde.', passageRef: t.id, stem: `<b>Vrai ou faux ?</b> ${esc(frase)}`, options: ['Vrai', 'Faux'], answer: ok ? 0 : 1 }));
  const w = writing ? [
    { ...pick(WRITING_EVENT_A2), paper: 3, part: 'Exercice 1 · Contar una experiencia', instr: 'Escribe en francés y trata todos los puntos.', writing: true, a2: true, minWords: 60 },
    { ...pick(WRITING_REPLY_A2), paper: 3, part: 'Exercice 2 · Escribir a alguien', instr: 'Escribe en francés y trata todos los puntos. Cuida el saludo, la despedida y el tu o vous.', writing: true, a2: true, minWords: 60 },
  ] : [];
  return [...o1, ...o2, ...o3, ...o4, ...l1, ...text(e, 'Exercice 2 · Un correo'), ...text(d, 'Exercice 3 · Un documento práctico'), ...text(t, 'Exercice 4 · Un artículo'), ...vf, ...w];
}

// ---------- DELF A1: 17 preguntas de oral y 19 de escrito ----------
export function buildFrA1({ writing = false } = {}) {
  // Compréhension de l'oral
  const m = pick(MESSAGES_A1), a = pick(ANNONCES_A1), s = pick(SITUATIONS_A1);
  const o1 = m.questions.map(q => mcq(1, 'Exercice 1 · Un mensaje', 'Escucha el mensaje y responde.', q, { group: m, explain: audio(m) }));
  const o2 = a.questions.map(q => mcq(1, 'Exercice 2 · Un anuncio', 'Escucha el anuncio y responde.', q, { group: a, explain: audio(a) }));
  const o3 = sample(DIALOGUES_A1, 5).map(d => mcq(1, 'Exercice 3 · Diálogos cortos', 'Escucha y elige la respuesta correcta.', d, { context: d.context, script: d.script, question: d.q, explain: audio(d) }));
  const o4 = matching(s.people, s.options, s.answers, () => ({ paper: 1, part: 'Exercice 4 · Relaciona', instr: 'Elige una opción para cada diálogo o persona. Sobran dos.', group: s, explain: audio(s) }));
  // Compréhension des écrits
  const e = pick(EMAILS_A1), p = pick(ADS_A1), t = pick(ARTICLES_A1);
  const text = (r, part) => r.questions.map((q, i) => mcq(2, part, 'Lee el texto y responde.', q, { passageRef: r.id, passage: i === 0 ? `${r.title}\n\n${r.text}` : null }));
  const l2 = sample(SIGNS_A1, 5).map(x => mcq(2, 'Exercice 2 · Avisos y carteles', '¿Qué dice el aviso? Elige la respuesta correcta.', x, { stem: `<div class="card soft" style="white-space:pre-wrap;font-weight:600">${esc(x.text)}</div>` }));
  const l3 = matching(p.people, p.texts.map(x => x[0]), p.answers, (i, order) => ({ paper: 2, part: 'Exercice 3 · Anuncios', instr: 'Elige el anuncio que le interesa a cada persona. Sobran dos.', passageRef: p.id,
    passage: i === 0 ? `${p.title}\n\n${order.map((k, n) => `${'ABCDEF'[n]}. ${p.texts[k][0].toUpperCase()}\n${p.texts[k][1]}`).join('\n\n')}` : null }));
  // Production écrite (opcional, corrige la IA)
  const w = writing ? [
    { ...pick(FORMS_A1), paper: 3, part: 'Exercice 1 · Una ficha', instr: 'Completa la ficha con tus datos (puedes inventarlos). Un dato por línea.', writing: true, form: true, minWords: 10 },
    { ...pick(WRITING_A1), paper: 3, part: 'Exercice 2 · Un mensaje', instr: 'Escribe en francés y trata todos los puntos.', writing: true, minWords: 40 },
  ] : [];
  return [...o1, ...o2, ...o3, ...o4, ...text(e, 'Exercice 1 · Un mensaje'), ...l2, ...l3, ...text(t, 'Exercice 4 · Un artículo'), ...w];
}
