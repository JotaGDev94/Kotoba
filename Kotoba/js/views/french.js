// Secciones propias del francés: pronunciación (con dictados y números), conjugación, género, falsos amigos y cortesía.
// Mismo esquema que english.js: lista para consultar y práctica con tarjetas (fr:x:…); la pronunciación va sin tarjetas.
import { state, addXp } from '../store.js';
import { addCards } from '../srs.js';
import { runSession } from '../runner.js';
import { esc, shuffle, sample, pick, uniqBy, normEn, normEs } from '../util.js';
import { speak } from '../tts.js';
import { sayBtn, speakExercise, speakingOn, registerCardLookup } from '../exercises.js';
import { canListen } from '../speech.js';
import { frNumber } from '../french.js';
import { PRONUNCIATION, VERBS, GENDER, FALSE_FRIENDS, TU_VOUS, POLITESSE } from '../../data/fr/extras.js';
import { mcItem, typeItem as typeBase, bigWord, dictationSentences, dictationItem } from './english.js';

const app = () => document.getElementById('app');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
const SECTIONS = {
  pronunciacion: { title: 'Pronunciación', icon: '👄', desc: 'u/ou, nasales, la r, letras mudas, liaison, números al oído y dictados' },
  verbos: { title: 'Conjugación', icon: '🔀', desc: `${VERBS.length} verbos: del presente al condicional y el subjuntivo` },
  genero: { title: '¿Le o la?', icon: '⚥', desc: `${GENDER.length} nombres cuyo género despista, con sus trucos` },
  falsos: { title: 'Falsos amigos', icon: '🎭', desc: `${FALSE_FRIENDS.length} palabras que no significan lo que parece` },
  cortesia: { title: 'Cortesía', icon: '🎩', desc: '¿Tu o vous? Y qué responder para sonar natural' },
};
const typeItem = o => typeBase({ placeholder: 'Français…', ...o });

// ---------- Ids de tarjeta ----------
const slug = s => normEn(s).replace(/ /g, '-');
const idOf = (kind, s) => `fr:x:${kind}:${slug(s)}`;
const vbId = v => idOf('vb', v[0]), genId = g => idOf('gen', g[0]), ffId = f => idOf('ff', f[0]), tnId = v => idOf('tn', v[0]), csId = v => idOf('cs', v[0]), tvId = t => idOf('tv', t[0]), polId = p => idOf('pol', p[0]);

/** Bloque de accesos en la pantalla del curso. */
export function frenchBlock() {
  return `<div class="grid grid-2">${Object.entries(SECTIONS).map(([k, s]) => `
    <a class="card unit" href="#/frances/${k}"><div class="num">${s.icon}</div><div><div class="title">${s.title}</div><div class="small muted">${esc(s.desc)}</div></div></a>`).join('')}</div>`;
}

// ---------- Conjugación ----------
const PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
const vowel = w => /^[aeiouyhœ]/.test(normEn(w));
/** «je» + forma, con elisión: j’habite. */
const withPerson = (i, form) => i === 0 ? (vowel(form) ? `j’${form}` : `je ${form}`) : `${PERSONS[i].split(' ')[0]} ${form}`;
const pastOf = v => v[4] === 'être' ? `je suis ${v[3]}` : `j’ai ${v[3]}`;
const verbSay = v => v[2].map((f, i) => withPerson(i, f)).join(', ');
const verbAnswer = v => `<b>${esc(v[0])}</b> <span class="small muted">(${esc(v[1])})</span><div class="small" style="margin-top:4px">${v[2].map((f, i) => esc(withPerson(i, f))).join(' · ')}<br>Passé composé: ${esc(pastOf(v))}</div>`;
function verbExercise(v, kind = pick(['type', 'type', 'mc', 'pp', 'aux'])) {
  const [inf, es, forms, pp, aux] = v;
  const base = { cardId: vbId(v), answer: verbAnswer(v) };
  if (kind === 'aux') {
    return mcItem({ ...base, prompt: `Passé composé de «${esc(inf)}» (${esc(es)}): ¿être o avoir?`, main: bigWord(inf), options: [`je suis ${pp}`, `j’ai ${pp}`], correct: pastOf(v), say: pastOf(v),
      explain: aux === 'être' ? 'Es uno de los verbos de movimiento o cambio que van con être.' : inf === 'être' || inf === 'avoir' ? 'Incluso être y avoir forman el pasado con avoir.' : 'La mayoría de los verbos van con avoir.' });
  }
  if (kind === 'pp') return typeItem({ ...base, prompt: `Escribe el <b>participio</b> de «${esc(inf)}» (${esc(es)}): ${aux === 'être' ? 'je suis' : 'j’ai'}…`, main: bigWord(inf), accept: [pp, pastOf(v)], say: pastOf(v), placeholder: 'participio…' });
  const i = Math.floor(Math.random() * 6), form = forms[i], full = withPerson(i, form);
  if (kind === 'mc') {
    const wrongs = sample(uniqBy(forms, x => x).filter(f => f !== form), 3);
    return mcItem({ ...base, prompt: `«${esc(inf)}» (${esc(es)}) con <b>${esc(PERSONS[i])}</b>`, main: bigWord(inf), options: [form, ...wrongs], correct: form, say: full });
  }
  return typeItem({ ...base, prompt: `Conjuga «${esc(inf)}» (${esc(es)}) en presente: <b>${esc(PERSONS[i])}</b>…`, main: bigWord(inf), accept: [form, full, ...PERSONS[i].split(' / ').map(p => `${p} ${form}`)], say: full, placeholder: 'forma del verbo…' });
}

// Imperfecto y futuro (A2), condicional y subjuntivo (B1): se calculan a partir del presente y de la raíz del futuro.
const FUTURE = { 'être': 'ser', avoir: 'aur', aller: 'ir', faire: 'fer', voir: 'verr', pouvoir: 'pourr', vouloir: 'voudr', devoir: 'devr', savoir: 'saur', venir: 'viendr', devenir: 'deviendr', tenir: 'tiendr', envoyer: 'enverr', courir: 'courr', mourir: 'mourr', recevoir: 'recevr',
  valoir: 'vaudr', obtenir: 'obtiendr', soutenir: 'soutiendr', maintenir: 'maintiendr', 'prévenir': 'préviendr', 'acquérir': 'acquerr', accueillir: 'accueiller', cueillir: 'cueiller', 'élever': 'élèver', peser: 'pèser', renouveler: 'renouveller',
  acheter: 'achèter', appeler: 'appeller', jeter: 'jetter', payer: 'paier', essayer: 'essaier', nettoyer: 'nettoier' };
const futureOf = ([inf]) => { const r = FUTURE[inf] || inf.replace(/e$/, ''); return ['ai', 'as', 'a', 'ons', 'ez', 'ont'].map(e => r + e); };
function imperfectOf([inf, , forms]) {
  const r = inf === 'être' ? 'ét' : forms[3].replace(/ons$/, '');
  // mangeais pero mangions; commençais pero commencions
  return ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map(e => (e[0] === 'i' ? r.replace(/ge$/, 'g').replace(/ç$/, 'c') : r) + e);
}
const conditionalOf = v => { const r = futureOf(v)[0].slice(0, -2); return ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'].map(e => r + e); };
const SUBJUNCTIVE = { 'être': ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'], avoir: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'], aller: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
  vouloir: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'], valoir: ['vaille', 'vailles', 'vaille', 'valions', 'valiez', 'vaillent'] };
const SUBJ_ROOT = { faire: 'fass', pouvoir: 'puiss', savoir: 'sach' };
function subjunctiveOf(v) {
  const [inf, , forms] = v, root = SUBJ_ROOT[inf];
  if (SUBJUNCTIVE[inf]) return SUBJUNCTIVE[inf];
  if (root) return ['e', 'es', 'e', 'ions', 'iez', 'ent'].map(e => root + e);
  const r = forms[5].replace(/ent$/, ''), imp = imperfectOf(v);
  return [r + 'e', r + 'es', r + 'e', imp[3], imp[4], forms[5]];
}
const TENSES = { imp: ['imperfecto', imperfectOf], fut: ['futuro', futureOf], cond: ['condicional', conditionalOf], subj: ['subjuntivo', subjunctiveOf] };
const TENSE_SETS = { tn: ['imp', 'fut'], cs: ['cond', 'subj'] };
/** «que je sois», «qu’il soit»: el subjuntivo se enseña con su que. */
const withQue = s => /^[ie]/.test(s) ? `qu’${s}` : `que ${s}`;
const tensePerson = (t, i, form) => t === 'subj' ? withQue(withPerson(i, form)) : withPerson(i, form);
const tenseForms = (v, t) => TENSES[t][1](v).map((x, i) => tensePerson(t, i, x));
const tenseLine = (v, t) => tenseForms(v, t).join(' · ');
const tenseName = t => TENSES[t][0][0].toUpperCase() + TENSES[t][0].slice(1);
function tenseExercise(v, set = 'tn', tense = pick(TENSE_SETS[set]), kind = pick(['type', 'mc'])) {
  const [inf, es] = v, [name, fn] = TENSES[tense], forms = fn(v), i = Math.floor(Math.random() * 6), form = forms[i], full = tensePerson(tense, i, form);
  const base = { cardId: set === 'cs' ? csId(v) : tnId(v), main: bigWord(inf), say: full, answer: `<b>${esc(full)}</b><div class="small" style="margin-top:4px">${TENSE_SETS[set].map(t => `${tenseName(t)}: ${esc(tenseLine(v, t))}`).join('<br>')}</div>` };
  if (kind === 'mc') {
    const other = tense === 'cond' ? futureOf(v)[i] : TENSES[TENSE_SETS[set].find(t => t !== tense)][1](v)[i];
    const wrongs = uniqBy([other, v[2][i], ...shuffle(forms)], x => x).filter(x => x !== form).slice(0, 3);
    return mcItem({ ...base, prompt: `«${esc(inf)}» (${esc(es)}) en <b>${name}</b> con <b>${esc(PERSONS[i])}</b>`, options: [form, ...wrongs], correct: form });
  }
  return typeItem({ ...base, prompt: `Conjuga «${esc(inf)}» (${esc(es)}) en <b>${name}</b>: <b>${esc(PERSONS[i])}</b>…`, accept: [form, full, withPerson(i, form), ...PERSONS[i].split(' / ').map(p => withQue(`${p} ${form}`)), ...PERSONS[i].split(' / ').map(p => `${p} ${form}`)], placeholder: 'forma del verbo…' });
}

// ---------- Género ----------
const theNoun = ([w, g]) => vowel(w) ? `l’${w}` : `${g === 'f' ? 'la' : 'le'} ${w}`;
const aNoun = ([w, g]) => `${g === 'f' ? 'une' : 'un'} ${w}`;
function genderExercise(g) {
  const [w, gen, es, tip] = g;
  return mcItem({ cardId: genId(g), prompt: `«${esc(es)}» en francés: ¿masculino o femenino?`, main: `<div class="jp-big" style="font-size:1.8rem;margin:10px 0">${esc(w)}</div>`,
    options: [`un ${w}`, `une ${w}`], correct: aNoun(g), answer: `<b>${esc(theNoun(g))}</b> (${gen === 'f' ? 'femenino' : 'masculino'}) = ${esc(es)}`, say: aNoun(g), explain: tip || undefined });
}

// ---------- Falsos amigos ----------
function ffExercise(f, kind = pick(['meaning', 'meaning', 'reverse'])) {
  const [fr, trap, real, right, ex] = f;
  const base = { cardId: ffId(f), answer: `<b>${esc(fr)}</b> = ${esc(real)}<div class="small" style="margin-top:4px">«${esc(trap)}» se dice <b>${esc(right)}</b>.<br>${esc(ex)}</div>` };
  const others = FALSE_FRIENDS.filter(x => x !== f && x[2] !== real);
  if (kind === 'reverse') {
    return mcItem({ ...base, prompt: `¿Cómo se dice «${esc(trap)}» en francés?`, options: [right, fr, ...sample(others.filter(x => x[0] !== right), 2).map(x => x[0])], correct: right, say: right, explain: `Cuidado: «${fr}» significa «${real}».` });
  }
  return mcItem({ ...base, prompt: '¿Qué significa de verdad?', main: bigWord(fr), options: [real, trap, ...sample(others, 2).map(x => x[2])], correct: real, say: fr, onShow: () => speak(fr), explain: `Parece «${trap}», pero es «${real}».` });
}

// ---------- Cortesía ----------
function tvExercise(t) {
  const [where, right, why] = t;
  return mcItem({ cardId: tvId(t), prompt: '¿Tu o vous?', main: `<div style="font-size:1.2rem;font-weight:600;margin:10px 0">${esc(where)}</div>`, options: ['tu', 'vous'], correct: right, answer: `<b>${right}</b>`, explain: why });
}
function polExercise(x, kind) {
  const [said, good, bads, where, note] = x;
  if (!kind) kind = speakingOn() && Math.random() < 0.3 ? 'speak' : 'mc';
  const mc = () => mcItem({ cardId: polId(x), prompt: `${esc(where)}. Te dicen:`, main: `<div class="row" style="margin:10px 0"><div class="jp-big" style="font-size:1.4rem">«${esc(said)}»</div>${sayBtn(said)}</div><p class="small muted">¿Qué respondes?</p>`,
    options: [good, ...bads], correct: good, answer: `«${esc(said)}» → <b>${esc(good)}</b>`, say: good, explain: note, onShow: () => speak(said) });
  if (kind !== 'speak') return mc();
  const item = speakExercise({ tokens: good.split(' '), full: good, es: `Respuesta a «${said}» (${where})`, cardId: polId(x), fallback: (el, done) => mc().render(el, done) });
  const render = item.render;
  item.render = (el, done) => { render(el, done); el.querySelector('.prompt')?.insertAdjacentHTML('afterend', `<p class="small muted">${esc(where)}. Te dicen «${esc(said)}». Responde con naturalidad:</p>`); };
  return item;
}

// ---------- Tarjetas y repaso mixto ----------
// kind → [lista, id, ejercicio, posición del nivel, tipo en el repaso mixto]
const KINDS = {
  vb: [VERBS, vbId, verbExercise, 5, 'vb'], tn: [VERBS, tnId, v => tenseExercise(v, 'tn'), 'A2', 'vb'], cs: [VERBS, csId, v => tenseExercise(v, 'cs'), 'B1', 'vb'], gen: [GENDER, genId, genderExercise, 4, 'gen'], ff: [FALSE_FRIENDS, ffId, ffExercise, 5, 'ff'],
  tv: [TU_VOUS, tvId, tvExercise, 3, 'pol'], pol: [POLITESSE, polId, polExercise, 5, 'pol'],
};
const ALL = Object.entries(KINDS).flatMap(([kind, [list, id, ex, lv, type]]) => list.map(x => ({ kind, x, id: id(x), ex: () => ex(x), level: x[lv] || lv, type })));
const BY_ID = new Map(ALL.map(e => [e.id, e]));
/** Ejercicio para una tarjeta del repaso (fr:x:…). */
export const frenchLookup = id => BY_ID.get(id)?.ex() || null;
registerCardLookup('fr', 'x', frenchLookup);
/** Elementos de las secciones propias para el repaso mixto: { type, level, id }. */
export const frenchPools = () => ALL;
const SECTION_KINDS = { verbos: ['vb', 'tn', 'cs'], genero: ['gen'], falsos: ['ff'], cortesia: ['tv', 'pol'] };

// ---------- Pronunciación ----------
const LIAISON = { z: '/z/', t: '/t/', n: '/n/', '': 'No se unen' };
const slowRow = w => `<div class="row" style="margin:14px 0">${sayBtn(w)}<button class="btn small" type="button" data-say="${esc(w)}" data-rate="0.6">🐢 Lento</button></div>`;
function pronItems(t) {
  if (t.kind === 'dictation') return sample(dictationSentences('fr'), 6).map(s => dictationItem(s, 'fr'));
  if (t.kind === 'numbers') {
    return sample([...Array(t.to - t.from + 1).keys()].map(k => k + t.from), 8).map(n => { const w = frNumber(n); return { ...typeItem({ prompt: 'Escucha y escribe la cifra', main: slowRow(w), accept: [String(n), w], answer: `<b>${n}</b> = ${esc(w)}`, say: w, placeholder: 'p. ej. 75' }), autoSay: w }; })
      .map(item => { const render = item.render; return { ...item, render(el, done) { render(el, done); el.querySelector('input').inputMode = 'numeric'; speak(item.autoSay); } }; });
  }
  if (t.kind === 'words') {
    return sample(t.words, 6).map(w => speakingOn()
      ? speakExercise({ tokens: [w], full: w, fallback: (el, done) => { el.innerHTML = `<div class="prompt">Escucha y repite en voz alta</div>${bigWord(w)}<button class="btn primary" type="button">Hecho</button>`; speak(w); el.querySelector('.btn.primary').onclick = () => done({ correct: true }); } })
      : { kind: 'info', graded: false, render(el, done) { el.innerHTML = `<div class="prompt">Escucha y repite en voz alta</div>${bigWord(w)}`; speak(w); done({ correct: true, info: true }); } });
  }
  if (t.kind === 'final') {
    return sample(t.items, 8).map(([w, on]) => mcItem({ prompt: '¿Suena la consonante final?', main: `<div class="jp-big" style="font-size:1.8rem;margin:10px 0">${esc(w)}</div>`, options: ['Sí, suena', 'No, es muda'], correct: on ? 'Sí, suena' : 'No, es muda', answer: `<b>${esc(w)}</b>: la ${esc(w.at(-1))} final ${on ? 'suena' : 'es muda'}`, say: w }));
  }
  if (t.kind === 'liaison') {
    return sample(t.items, 8).map(([w, s]) => mcItem({ prompt: '¿Qué sonido une las dos palabras?', main: `<div class="jp-big" style="font-size:1.6rem;margin:10px 0">${esc(w)}</div>`, options: Object.values(LIAISON), correct: LIAISON[s], answer: `<b>${esc(w)}</b> → ${LIAISON[s]}`, say: w,
      explain: s ? undefined : / et |^et /.test(w) ? 'Después de «et» nunca hay liaison.' : 'Empieza por h aspirada: no hay liaison ni elisión.' }));
  }
  // Pares mínimos
  const listenItem = pair => { const w = pick(pair), other = pair.find(x => x !== w); return mcItem({ prompt: 'Escucha: ¿qué dice?', main: slowRow(w), options: pair, correct: w, answer: `<b>${esc(w)}</b> <span class="small muted">(${esc(t.es[w])})</span> — la otra era <b>${esc(other)}</b> <span class="small muted">(${esc(t.es[other])})</span>`, say: w, onShow: () => speak(w) }); };
  const items = shuffle(t.pairs).slice(0, 6).map(listenItem);
  if (speakingOn()) for (const pair of sample(t.pairs, 3)) {
    const w = pick(pair);
    items.push(speakExercise({ tokens: w.split(' '), full: w, es: `${t.es[w]} (no «${pair.find(x => x !== w)}»)`, fallback: (el, done) => listenItem(pair).render(el, done) }));
  }
  return items;
}

// ---------- Pantallas ----------
const levelKey = 'kotoba:frExtrasLevel';
const getLevel = () => { try { return sessionStorage.getItem(levelKey) || 'A1'; } catch { return 'A1'; } };
const setLevel = l => { try { sessionStorage.setItem(levelKey, l); } catch {} };
const itemsOf = section => ALL.filter(e => SECTION_KINDS[section].includes(e.kind));
const levelsOf = section => LEVELS.filter(l => itemsOf(section).some(e => e.level === l));
function sectionLevel(section) { const l = getLevel(), all = levelsOf(section); return l === 'Todos' || all.includes(l) ? l : all.at(-1); }
const inLevel = (section, lv) => itemsOf(section).filter(e => lv === 'Todos' || e.level === lv);

export function renderFrenchSection(section, sub) {
  if (state.settings.lang !== 'fr' || !SECTIONS[section]) { location.hash = '#/curso'; return; }
  if (section === 'pronunciacion') return sub ? renderPronTopic(sub) : renderPronHome();
  if (sub === 'practica') return practice(section);
  renderList(section);
}
const header = section => `<a href="#/curso" class="small">← Curso</a><h1>${SECTIONS[section].icon} ${SECTIONS[section].title}</h1>`;
const seenMark = id => state.cards[id] ? ' <span class="badge ok">✓</span>' : '';

const tenseRow = set => ({ x: v, id }) => `<details class="vocab-item" data-s="${esc(normEs(`${v[0]} ${v[1]}`))}" style="display:block"><summary><b>${esc(v[0])}</b> — ${esc(v[1])}${seenMark(id)}</summary>
    ${TENSE_SETS[set].map(t => `<div class="row" style="align-items:flex-start;flex-wrap:nowrap;margin-top:8px">${sayBtn(tenseForms(v, t).join(', '))}<div class="small"><b>${tenseName(t)}</b><br>${esc(tenseLine(v, t))}</div></div>`).join('')}</details>`;
const ROWS = {
  tn: tenseRow('tn'), cs: tenseRow('cs'),
  vb: ({ x: v, id }) => `<details class="vocab-item" data-s="${esc(normEs(`${v[0]} ${v[1]}`))}" style="display:block"><summary><b>${esc(v[0])}</b> — ${esc(v[1])}${seenMark(id)}</summary>
    <div class="row" style="align-items:flex-start;flex-wrap:nowrap;margin-top:8px">${sayBtn(verbSay(v))}<div><div class="grid grid-2" style="gap:2px 18px">${v[2].map((f, i) => `<div>${i === 0 && vowel(f) ? 'j’' : esc(PERSONS[i]) + ' '}<b>${esc(f)}</b></div>`).join('')}</div>
    <div class="small muted" style="margin-top:6px">Passé composé: ${esc(pastOf(v))}</div></div></div></details>`,
  gen: ({ x: g, id }) => `<div class="vocab-item" data-s="${esc(normEs(`${g[0]} ${g[2]}`))}">${sayBtn(aNoun(g))}<div style="flex:1"><div><b>${esc(theNoun(g))}</b> <span class="badge ${g[1] === 'f' ? '' : 'gray'}">${g[1] === 'f' ? 'fem.' : 'masc.'}</span> = ${esc(g[2])}${seenMark(id)}</div>${g[3] ? `<div class="small muted">${esc(g[3])}</div>` : ''}</div></div>`,
  ff: ({ x: f, id }) => `<div class="vocab-item" data-s="${esc(normEs(f.slice(0, 4).join(' ')))}" style="align-items:flex-start">${sayBtn(f[0])}<div style="flex:1"><div><b>${esc(f[0])}</b> ≠ <s class="muted">${esc(f[1])}</s>${seenMark(id)}</div>
    <div>Significa: <b>${esc(f[2])}</b></div><div class="small muted">«${esc(f[1])}» se dice: ${esc(f[3])}</div><div class="small">${esc(f[4])}</div></div></div>`,
  tv: ({ x: t, id }) => `<div class="vocab-item"><span class="badge">${t[1]}</span><div style="flex:1"><div>${esc(t[0])}${seenMark(id)}</div><div class="small muted">${esc(t[2])}</div></div></div>`,
  pol: ({ x: s, id }) => `<div class="vocab-item" style="align-items:flex-start">${sayBtn(s[0])}<div style="flex:1"><div class="small muted">${esc(s[3])}${seenMark(id)}</div><div>«${esc(s[0])}» → <b>${esc(s[1])}</b></div><div class="small">${esc(s[4])}</div></div>${sayBtn(s[1])}</div>`,
};
const search = ph => `<input class="text" id="q" type="search" placeholder="${ph}" autocomplete="off" style="margin-bottom:10px">`;

function renderList(section) {
  const el = app(), lv = sectionLevel(section), list = inLevel(section, lv);
  const rows = kind => list.filter(e => e.kind === kind).map(ROWS[kind]).join('');
  const body = {
    verbos: () => `${search('Busca: faire, comer…')}<p class="small">Toca un verbo para ver sus formas. En los verbos en <b>-er</b>, <i>je, tu, il</i> e <i>ils</i> suenan igual.</p>${rows('vb')}${rows('tn') ? `<h2>Imperfecto y futuro</h2><p class="small">Imperfecto: la forma de <i>nous</i> sin <b>-ons</b> + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Futuro: el infinitivo (o una raíz irregular) + <b>-ai, -as, -a, -ons, -ez, -ont</b>.</p>${rows('tn')}` : ''}${rows('cs') ? `<h2>Condicional y subjuntivo</h2><p class="small">Condicional: la raíz del futuro + <b>-ais, -ais, -ait, -ions, -iez, -aient</b>. Subjuntivo: la forma de <i>ils</i> sin <b>-ent</b> + <b>-e, -es, -e, -ent</b>; <i>nous</i> y <i>vous</i>, como el imperfecto.</p>${rows('cs')}` : ''}`,
    genero: () => `${search('Busca: voiture, leche…')}<p class="small">Casi siempre el género coincide con el español; aquí están sobre todo los que <b>no</b>. Las terminaciones ayudan: <b>-tion, -ette, -erie, -ure</b> son femeninas; <b>-age, -ment, -eau</b>, masculinas.</p>${rows('gen')}`,
    falsos: () => `${search('Busca: attendre, gato…')}${rows('ff')}`,
    cortesia: () => `<h2 style="margin-top:0">¿Tu o vous?</h2><p class="small">Con desconocidos adultos, <b>vous</b> siempre es seguro. Entre jóvenes, amigos y familia, <b>tu</b>.</p>${rows('tv')}
      <h2>Qué responder</h2><p class="small">Las fórmulas de cada día. En francés, saludar y despedirse no es opcional.</p>${rows('pol')}`,
  }[section]();
  const levels = levelsOf(section);
  el.innerHTML = `${header(section)}
    ${levels.length > 1 ? `<div class="level-tabs" role="tablist">${[...levels, 'Todos'].map(l => `<button class="chip ${l === lv ? 'active' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>` : ''}
    <div class="row" style="margin:10px 0"><a class="btn primary" href="#/frances/${section}/practica">▶️ Practicar (${lv === 'Todos' ? 'todos los niveles' : lv})</a><span class="small muted">${list.length} elementos · lo practicado entra en tu repaso</span></div>
    <div class="card">${body}</div>`;
  el.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { setLevel(b.dataset.lv); renderList(section); }));
  const q = el.querySelector('#q');
  q?.addEventListener('input', () => { const s = normEs(q.value); el.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('hidden', !!s && !x.dataset.s.includes(s))); });
}

/** Práctica: hasta 6 elementos nuevos del nivel elegido + repaso de los ya vistos. */
function practice(section) {
  const list = inLevel(section, sectionLevel(section));
  const fresh = list.filter(e => !state.cards[e.id]), old = list.filter(e => state.cards[e.id]);
  // El género y la cortesía son preguntas rápidas: salen mezcladas y no por orden de lista.
  // En verbos se reparten las novedades entre el presente y los demás tiempos.
  const vb = fresh.filter(e => e.kind === 'vb'), tn = fresh.filter(e => e.kind !== 'vb');
  const nVb = Math.min(vb.length, Math.max(3, 6 - tn.length));
  const news = section === 'verbos' ? [...vb.slice(0, nVb), ...tn.slice(0, 6 - nVb)] : sample(fresh, 6);
  const chosen = [...news, ...sample(old, Math.max(4, 10 - news.length))];
  addCards(chosen.map(e => ({ id: e.id, meta: { type: 'x' } })));
  // Verbos y falsos amigos tienen varias preguntas posibles; el resto, una por elemento.
  const twice = section === 'verbos' || section === 'falsos';
  runSession(app(), shuffle(chosen.flatMap(e => twice ? [e.ex(), e.ex()] : [e.ex()])), {
    srs: true, onQuit: () => location.hash = `#/frances/${section}`,
    onFinish: r => {
      addXp(Math.max(5, r.correct), 'review');
      r.root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${SECTIONS[section].icon}</div><h1>¡Práctica terminada!</h1><p>${r.pct}% de aciertos.</p>
        <div class="grid" style="gap:8px"><button class="btn primary block" id="again">Otra ronda</button><a class="btn block" href="#/frances/${section}">Volver a la lista</a></div></div>`;
      r.root.querySelector('#again').addEventListener('click', () => practice(section));
    },
  });
}

function renderPronHome() {
  app().innerHTML = `${header('pronunciacion')}
    <p class="muted">Lo que más cuesta a los hispanohablantes. Escucha, distingue y repite en voz alta${canListen() ? ' (la app te corrige con el reconocimiento de voz)' : ''}.</p>
    ${PRONUNCIATION.map(t => `<a class="card unit" href="#/frances/pronunciacion/${t.id}"><div class="num">${t.icon}</div><div style="flex:1"><div class="title">${esc(t.title)}</div></div><span class="badge gray">${t.level}</span></a>`).join('')}`;
}

function renderPronTopic(id) {
  const t = PRONUNCIATION.find(x => x.id === id);
  if (!t) { location.hash = '#/frances/pronunciacion'; return; }
  const el = app();
  const sayAll = xs => `<div class="row" style="flex-wrap:wrap;gap:6px">${xs.map(([w, label]) => `<button class="btn small" type="button" data-say="${esc(w)}">🔊 ${esc(label || w)}</button>`).join('')}</div>`;
  const list = {
    pairs: () => t.pairs.map(p => `<div class="row" style="flex-wrap:nowrap;margin:6px 0">${p.map(w => `<div class="row" style="flex:1;min-width:0;flex-wrap:nowrap;gap:8px">${sayBtn(w)}<span style="min-width:0"><b>${esc(w)}</b><br><span class="small muted">${esc(t.es[w])}</span></span></div>`).join('')}</div>`).join(''),
    words: () => sayAll(t.words.map(w => [w])),
    final: () => `<p><b>Suena:</b></p>${sayAll(t.items.filter(x => x[1]).map(x => [x[0]]))}<p><b>Es muda:</b></p>${sayAll(t.items.filter(x => !x[1]).map(x => [x[0]]))}`,
    liaison: () => Object.entries(LIAISON).map(([k, label]) => `<p><b>${label}</b></p>${sayAll(t.items.filter(x => x[1] === k).map(x => [x[0]]))}`).join(''),
    numbers: () => sayAll((t.show || [60, 61, 70, 71, 75, 80, 81, 90, 91, 99]).map(n => [frNumber(n), `${n} · ${frNumber(n)}`])),
    dictation: () => `<p class="small muted" style="margin:0">${dictationSentences('fr').length} frases disponibles · 6 por ronda. Pulsa Intro para comprobar.</p>`,
  }[t.kind]();
  el.innerHTML = `<a href="#/frances/pronunciacion" class="small">← Pronunciación</a>
    <h1>${t.icon} ${esc(t.title)}</h1>
    <div class="card">${t.explain}</div>
    <div class="card">${list}</div>
    <button class="btn primary block" id="go">▶️ Practicar</button>`;
  el.querySelector('#go').addEventListener('click', () => runSession(el, pronItems(t), {
    srs: false, onQuit: () => renderPronTopic(id),
    onFinish: r => {
      addXp(Math.max(3, r.correct), 'review');
      r.root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${t.icon}</div><h1>¡Bien hecho!</h1><p>${r.pct}% de aciertos.</p>
        <div class="grid" style="gap:8px"><button class="btn primary block" id="again">Otra ronda</button><a class="btn block" href="#/frances/pronunciacion">Otros sonidos</a></div></div>`;
      r.root.querySelector('#again').addEventListener('click', () => renderPronTopic(id));
    },
  }));
}
