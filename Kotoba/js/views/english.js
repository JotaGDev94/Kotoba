// Secciones propias del inglés: pronunciación (con dictados), verbos irregulares, phrasal verbs, falsos amigos y small talk.
// Cada sección tiene una lista para consultar y una práctica (con tarjetas en el repaso espaciado,
// salvo la pronunciación, que se practica sin tarjetas).
import { state, addXp } from '../store.js';
import { addCards } from '../srs.js';
import { runSession } from '../runner.js';
import { esc, shuffle, sample, pick, uniqBy, normEn, normEs } from '../util.js';
import { speak } from '../tts.js';
import { sayBtn, speakExercise, speakingOn, registerCardLookup } from '../exercises.js';
import { canListen, WORDS } from '../speech.js';
import { course } from '../../data/courses.js';
import { PRONUNCIATION, IRREGULAR, PHRASAL as PHRASAL_BASE, FALSE_FRIENDS, QUESTION_TAGS, SMALL_TALK } from '../../data/en/extras.js';
import { PHRASAL_MORE, PHRASAL_PRONOUN } from '../../data/en/phrasal.js';

const app = () => document.getElementById('app');
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];
// [phrasal, significado, ejemplo, traducción, nivel, con pronombre], ordenados por nivel.
const PHRASAL = LEVELS.flatMap(l => [...PHRASAL_BASE.map(p => [...p, PHRASAL_PRONOUN[p[0]]]), ...PHRASAL_MORE].filter(p => p[4] === l));
const SECTIONS = {
  pronunciacion: { title: 'Pronunciación', icon: '👄', desc: 'Sonidos difíciles para hispanohablantes, la -ed, el acento y las letras mudas' },
  irregulares: { title: 'Verbos irregulares', icon: '🔀', desc: `${IRREGULAR.length} verbos con pasado y participio` },
  phrasal: { title: 'Phrasal verbs', icon: '🧩', desc: `${PHRASAL.length} phrasal verbs de A1 a C1, con ejemplos y dónde va el pronombre` },
  falsos: { title: 'Falsos amigos', icon: '🎭', desc: `${FALSE_FRIENDS.length} palabras que no significan lo que parece` },
  smalltalk: { title: 'Small talk', icon: '☕', desc: 'Question tags (…, isn’t it?) y cómo responder con naturalidad a lo británico' },
};

// ---------- Ids de tarjeta ----------
const slug = s => normEn(s).replace(/ /g, '-');
const irrId = v => `en:x:irr:${slug(v[0])}`;
const pvId = p => `en:x:pv:${slug(p[0])}`;
const ffId = f => `en:x:ff:${slug(f[0])}`;
const IRR_BY = Object.fromEntries(IRREGULAR.map(v => [irrId(v), v]));
const PV_BY = Object.fromEntries(PHRASAL.map(p => [pvId(p), p]));
const FF_BY = Object.fromEntries(FALSE_FRIENDS.map(f => [ffId(f), f]));
const qtId = q => `en:x:qt:${slug(q[0] + ' ' + q[1])}`;
const stId = s => `en:x:st:${slug(s[0])}`;
const QT_BY = Object.fromEntries(QUESTION_TAGS.map(q => [qtId(q), q]));
const ST_BY = Object.fromEntries(SMALL_TALK.map(s => [stId(s), s]));

/** Bloque de accesos en la pantalla del curso. */
export function englishBlock() {
  return `<div class="grid grid-2">${Object.entries(SECTIONS).map(([k, s]) => `
    <a class="card unit" href="#/ingles/${k}"><div class="num">${s.icon}</div><div><div class="title">${s.title}</div><div class="small muted">${esc(s.desc)}</div></div></a>`).join('')}</div>`;
}

// ---------- Ejercicio de opción múltiple (local) ----------
export function mcItem({ cardId, prompt, main = '', options, correct, answer, say, explain, onShow }) {
  const opts = shuffle(uniqBy(options, x => x));
  const ci = opts.indexOf(correct);
  return {
    kind: 'en-mc', cardId, graded: true, answer, say,
    render(el, done) {
      el.innerHTML = `<div class="prompt">${prompt}</div>${main}
        <div class="choices">${opts.map((o, i) => `<button class="choice" data-i="${i}">${esc(o)}</button>`).join('')}</div>`;
      onShow && onShow(el);
      el.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
        const i = +b.dataset.i;
        el.querySelectorAll('.choice').forEach(x => x.disabled = true);
        b.classList.add(i === ci ? 'correct' : 'wrong');
        el.querySelector(`.choice[data-i="${ci}"]`).classList.add('correct');
        done({ correct: i === ci, explain });
      }));
    },
  };
}
export function typeItem({ cardId, prompt, main = '', accept, answer, say, placeholder = 'English…' }) {
  return {
    kind: 'en-type', cardId, graded: true, answer, say,
    render(el, done) {
      el.innerHTML = `<div class="prompt">${prompt}</div>${main}
        <form class="row"><input class="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(placeholder)}"><button class="btn primary">Comprobar</button></form>`;
      const input = el.querySelector('input');
      input.focus();
      el.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        const ok = accept.map(normEn).includes(normEn(input.value));
        input.disabled = true; el.querySelector('button').disabled = true;
        done({ correct: ok });
      });
    },
  };
}
export const bigWord = (w, extra = '') => `<div class="row" style="margin:10px 0"><div class="jp-big" style="font-size:1.8rem">${esc(w)}</div>${sayBtn(w)}${extra}</div>`;

// ---------- Verbos irregulares ----------
function irrExercise(v, kind = pick(['past', 'past', 'pp', 'mc'])) {
  const [base, past, pp, es] = v;
  const id = irrId(v);
  const answer = `${esc(base)} → <b>${esc(past)}</b> → <b>${esc(pp)}</b> <span class="small muted">(${esc(es)})</span>`;
  const say = `${base}, ${past.replace('/', ', ')}, ${pp}`;
  if (kind === 'mc') {
    const fakes = uniqBy([base + 'ed', past.split('/')[0] + 'ed', pp !== past ? pp : base.replace(/e$/, '') + 'ed', ...sample(IRREGULAR.filter(x => x !== v), 3).map(x => x[1])], x => x)
      .filter(x => x !== past && !past.split('/').includes(x));
    return mcItem({ cardId: id, prompt: `Pasado simple de «${esc(base)}» (${esc(es)})`, main: bigWord(base), options: [past, ...fakes.slice(0, 3)], correct: past, answer, say });
  }
  if (kind === 'pp') {
    return typeItem({ cardId: id, prompt: `Escribe el <b>participio</b> (3.ª columna) de «${esc(base)}» (${esc(es)})`, main: bigWord(base), accept: pp.split('/'), answer, say, placeholder: 'participio…' });
  }
  return typeItem({ cardId: id, prompt: `Escribe el <b>pasado simple</b> de «${esc(base)}» (${esc(es)})`, main: bigWord(base), accept: [past, ...past.split('/')], answer, say, placeholder: 'pasado…' });
}

// ---------- Phrasal verbs ----------
const PARTICLES = ['up', 'down', 'out', 'off', 'on', 'in', 'away', 'back', 'over', 'after', 'for', 'at', 'to', 'into', 'through'];
// Partículas que con ese verbo darían un sinónimo válido: no pueden salir como distractor.
const SYNONYMS = { 'throw away': ['out'], 'look for': ['up'], 'look up': ['for'], 'get off': ['out'], 'get on': ['in'], 'set off': ['out'], 'fill in': ['out'], 'come back': ['over'], 'go out': ['off'],
  'hold on': ['up'], 'lie down': ['back'], 'write down': ['up', 'out'], 'jot down': ['in'], 'tidy up': ['away'], 'clean up': ['out'], 'clear up': ['away'], 'put away': ['back', 'down'],
  'take back': ['in', 'away'], 'bring back': ['over', 'in'], 'stay up': ['in', 'out'], 'eat out': ['in'], 'fall over': ['down'], 'move in': ['out', 'away', 'on'], 'join in': ['up'],
  'hand in': ['over', 'back', 'out'], 'hang up': ['on'], 'drop off': ['in'], 'drop out': ['off'], 'leave out': ['off'], 'ring up': ['back'], 'doze off': ['through'], 'pass away': ['on', 'over'],
  'knock down': ['over'], 'run into': ['over', 'down'], 'run over': ['down', 'into', 'through'], 'sell out': ['off', 'through'], 'use up': ['for'], 'mix up': ['in'], 'cut off': ['down', 'back'],
  'watch out': ['for'], 'hold back': ['in'], 'bring up': ['in'], 'fall for': ['into'], 'hang out': ['on', 'in'], 'bump into': ['over'], 'butt in': ['out'], 'weigh up': ['down'],
  'iron out': ['over'], 'lash out': ['back'], 'pay back': ['up'], 'pay off': ['up', 'out'], 'wait for': ['on'], 'listen to': ['for', 'in'], 'blow up': ['out', 'over'], 'stand for': ['in'],
  'level off': ['out'], 'wear out': ['down'], 'burn out': ['up'], 'speak up': ['out'], 'settle down': ['in'], 'slow down': ['up'], 'wash up': ['down', 'over'], 'get back': ['in'], 'give back': ['in'], 'come in': ['through', 'on'] };
// Con estos, el otro orden también existe (con otro sentido): no se pregunta.
const NO_ORDER = new Set(['get on', 'get off', 'run over', 'get through']);
/** Significados que se pisan («aplazar» en dos phrasals): no pueden salir juntos como opciones. */
const glosses = es => es.split(' / ').map(x => normEs(x.replace(/\(.*?\)/g, '')));
const sameMeaning = (a, b) => { const gb = glosses(b); return glosses(a).some(x => gb.includes(x)); };
/** «turn it off» se separa; «look after it» acaba en pronombre y no. */
const isSeparable = p => !!p[5] && p[5].split(' ').at(-1) === p[0].split(' ').at(-1);
/** Formas del verbo para encontrarlo en el ejemplo: give, gives, giving, gave, given. */
function verbForms(verb) {
  const irr = IRREGULAR.find(v => v[0] === verb);
  return [`${verb.slice(0, 3)}\\w*`, ...(irr ? [...irr[1].split('/'), irr[2]] : []), ...(verb === 'tell' ? ['told'] : [])].join('|');
}
function pvExercise(p, kind = pick(['meaning', 'gap', 'gap', 'es2en', 'pronoun'])) {
  const [pv, es, ex, exEs, lvl, pron] = p;
  const id = pvId(p);
  const answer = `<b>${esc(pv)}</b> = ${esc(es)}<div class="small" style="margin-top:4px">${esc(ex)}<br><span class="muted">${esc(exEs)}</span></div>`;
  const rivals = PHRASAL.filter(x => x !== p && !sameMeaning(x[1], es));
  const near = rivals.filter(x => x[4] === lvl);
  const others = near.length >= 12 ? near : rivals;
  // El orden con pronombre: solo en los de dos palabras, que son los que despistan.
  if (kind === 'pronoun' && pron && !NO_ORDER.has(pv) && pv.split(' ').length === 2) {
    const [verb, part] = pv.split(' ');
    const pro = pron.split(' ').find(w => w !== verb && w !== part);
    const sep = isSeparable(p);
    return mcItem({ cardId: id, prompt: `«${esc(es)}» con <b>${esc(pro)}</b>: ¿qué orden es correcto?`, main: bigWord(pv), options: [`${verb} ${pro} ${part}`, `${verb} ${part} ${pro}`], correct: pron, answer, say: pron,
      explain: sep ? `«${pv}» se separa: el pronombre va en medio. Con un nombre valen los dos órdenes.` : `«${pv}» no se separa: el objeto va siempre detrás.` });
  }
  if (kind === 'gap') {
    const words = pv.split(' ');
    const part = words[1] === 'it' ? words[2] : words[1]; // hit it off
    // Busca la partícula detrás de cualquier forma del verbo (gave up, looking for…).
    const re = new RegExp(`\\b((?:${verbForms(words[0])})\\s+(?:[\\w’]+\\s+){0,3}?)${part}\\b`, 'i');
    if (re.test(ex)) {
      const gapped = ex.replace(re, (m, pre) => `${pre}____`);
      return mcItem({ cardId: id, prompt: `Completa con la partícula (${esc(es)})`, main: `<div class="jp-big" style="font-size:1.4rem">${esc(gapped)}</div><p class="muted">${esc(exEs)}</p>`,
        // Se excluyen partículas que formen otro phrasal válido con el mismo verbo (turn up / turn down).
        options: [part, ...sample(PARTICLES.filter(x => x !== part && !(SYNONYMS[pv] || []).includes(x) && !PHRASAL.some(q => q[0].startsWith(`${words[0]} ${x}`))), 3)], correct: part, answer, say: ex });
    }
  }
  if (kind === 'es2en') {
    return mcItem({ cardId: id, prompt: `¿Cómo se dice «${esc(es)}»?`, options: [pv, ...sample(others, 3).map(x => x[0])], correct: pv, answer, say: pv });
  }
  return mcItem({ cardId: id, prompt: '¿Qué significa?', main: bigWord(pv), options: [es, ...sample(others, 3).map(x => x[1])], correct: es, answer, say: pv, onShow: () => speak(pv) });
}

// ---------- Falsos amigos ----------
function ffExercise(f, kind = pick(['meaning', 'meaning', 'reverse'])) {
  const [en, trap, real, rightWord, ex] = f;
  const id = ffId(f);
  const answer = `<b>${esc(en)}</b> = ${esc(real)}<div class="small" style="margin-top:4px">«${esc(trap)}» se dice <b>${esc(rightWord)}</b>.<br>${esc(ex)}</div>`;
  const others = FALSE_FRIENDS.filter(x => x !== f);
  if (kind === 'reverse' && rightWord !== '—') {
    const first = rightWord.split(' / ')[0];
    return mcItem({ cardId: id, prompt: `¿Cómo se dice «${esc(trap)}» en inglés?`, options: [first, en, ...sample(others, 2).map(x => x[0])], correct: first, answer, say: first,
      explain: `Cuidado: «${en}» significa «${real}».` });
  }
  return mcItem({ cardId: id, prompt: '¿Qué significa de verdad?', main: bigWord(en), options: [real, trap, ...sample(others, 2).map(x => x[2])], correct: real, answer, say: en, onShow: () => speak(en),
    explain: `Parece «${trap}», pero es «${real}».` });
}

// ---------- Small talk ----------
function qtExercise(q) {
  const [s, tag, wrongs, es] = q;
  const full = `${s} ${tag}`;
  return mcItem({ cardId: qtId(q), prompt: 'Elige la coletilla (question tag) correcta', main: `<div class="jp-big" style="font-size:1.4rem">${esc(s)} ______</div><p class="muted">${esc(es)}</p>`,
    options: [tag, ...wrongs], correct: tag, answer: `<b>${esc(full)}</b><br><span class="small">${esc(es)}</span>`, say: full,
    explain: tagRule(s, tag) });
}
function tagRule(s, tag) {
  if (/^I’m\b/.test(s)) return 'Con «I’m» la coletilla es «aren’t I?» (amn’t no existe).';
  if (/^Let’s\b/.test(s)) return 'Con «Let’s…» la coletilla es «shall we?».';
  return /n’t/.test(tag) ? 'Frase afirmativa → coletilla negativa, con el mismo auxiliar (o do/does/did si no hay).' : 'Frase negativa → coletilla afirmativa, con el mismo auxiliar.';
}
function stExercise(x, kind) {
  const [said, good, bads, where, note] = x;
  if (!kind) kind = speakingOn() && Math.random() < 0.3 ? 'speak' : 'mc';
  const mc = () => mcItem({ cardId: stId(x), prompt: `${esc(where)}. Te dicen:`, main: `<div class="row" style="margin:10px 0"><div class="jp-big" style="font-size:1.4rem">«${esc(said)}»</div>${sayBtn(said)}</div><p class="small muted">¿Qué respuesta suena más natural?</p>`,
    options: [good, ...bads], correct: good, answer: `«${esc(said)}» → <b>${esc(good)}</b>`, say: good, explain: note, onShow: () => speak(said) });
  if (kind !== 'speak') return mc();
  // Responder en voz alta: se oye la frase y se repite la respuesta natural.
  const item = speakExercise({ tokens: good.split(/\s+/), full: good, es: `Respuesta a «${said}» (${where})`, cardId: stId(x), fallback: (el, done) => mc().render(el, done) });
  const render = item.render;
  item.render = (el, done) => { render(el, done); el.querySelector('.prompt')?.insertAdjacentHTML('afterend', `<p class="small muted">${esc(where)}. Te dicen «${esc(said)}». Responde con naturalidad:</p>`); };
  return item;
}

// ---------- Dictados ----------
/** Frases de las unidades empezadas (o de las 3 primeras si aún no has empezado ninguna). */
export function dictationSentences(lang = 'en') {
  const units = course(lang).levels.flatMap(l => l.available ? l.units : []);
  const started = units.filter(u => Object.keys(state.lessons).some(k => k.startsWith(`${lang}:${u.id}:`)));
  return (started.length ? started : units.slice(0, 3)).flatMap(u => u.sentences);
}
export function dictationItem(s, lang = 'en') {
  const words = WORDS[lang];
  return {
    kind: 'dictation', graded: true, answer: `${esc(s.full)}<br><span class="small">${esc(s.es)}</span>`, say: s.full,
    render(el, done) {
      el.innerHTML = `<div class="prompt">Escucha y escribe la frase</div>
        <div class="row" style="margin:12px 0">${sayBtn(s.full)}<button class="btn small" type="button" data-say="${esc(s.full)}" data-rate="0.6">🐢 Lento</button></div>
        <form><textarea class="text" rows="2" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Escribe lo que oyes…"></textarea>
        <button class="btn primary" style="margin-top:8px">Comprobar</button></form><div data-diff style="margin-top:8px"></div>`;
      speak(s.full);
      const ta = el.querySelector('textarea');
      ta.focus();
      ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); el.querySelector('form').requestSubmit(); } });
      el.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        const want = words(s.full), got = words(ta.value);
        const ok = want.length === got.length && want.every((w, i) => w === got[i]);
        // Marca qué palabras del modelo faltan o están mal (en orden, como un dictado corregido).
        let pos = 0;
        const marks = want.map(w => { const k = got.indexOf(w, pos); if (k >= 0 && k - pos <= 2) { pos = k + 1; return true; } return false; });
        el.querySelector('[data-diff]').innerHTML = ok ? '' : `<div class="small">${want.map((w, i) => `<span class="sp-tok ${marks[i] ? 'sp-ok' : 'sp-bad'}">${esc(w)}</span>`).join(' ')}</div>`;
        ta.disabled = true; el.querySelector('form button').disabled = true;
        done({ correct: ok, explain: ok ? '' : `Has acertado ${marks.filter(Boolean).length} de ${want.length} palabras (en rojo, las que faltan o están mal).` });
      });
    },
  };
}

// ---------- Pronunciación ----------
function pronItems(t) {
  const items = [];
  if (t.kind === 'dictation') {
    items.push(...sample(dictationSentences(), 6).map(s => dictationItem(s)));
  } else if (t.kind === 'pairs') {
    for (const pair of shuffle(t.pairs).slice(0, 6)) {
      const w = pick(pair);
      items.push(mcItem({ prompt: 'Escucha: ¿qué palabra dice?', main: `<div class="row" style="margin:14px 0">${sayBtn(w, '🔊')}<button class="btn small" type="button" data-say="${esc(w)}" data-rate="0.6">🐢 Lento</button></div>`,
        options: pair, correct: w, answer: `<b>${esc(w)}</b> <span class="small muted">(${esc(t.es[w] || '')})</span> — la otra era <b>${esc(pair.find(x => x !== w))}</b>`, say: w, onShow: () => speak(w) }));
    }
    if (speakingOn()) for (const pair of sample(t.pairs, 3)) {
      const w = pick(pair);
      items.push(speakExercise({ tokens: [w], full: w, es: `${t.es[w] || ''} (no «${pair.find(x => x !== w)}»)`, fallback: (el, done) => mcItem({ prompt: 'Escucha: ¿qué palabra dice?', main: sayBtn(w), options: pair, correct: w, answer: esc(w), say: w, onShow: () => speak(w) }).render(el, done) }));
    }
  } else if (t.kind === 'words') {
    for (const w of sample(t.words, 6)) {
      items.push(speakingOn()
        ? speakExercise({ tokens: [w], full: w, fallback: (el, done) => { el.innerHTML = `<div class="prompt">Escucha y repite en voz alta</div>${bigWord(w)}<button class="btn primary" type="button">Hecho</button>`; speak(w); el.querySelector('.btn.primary').onclick = () => done({ correct: true }); } })
        : { kind: 'info', graded: false, render(el, done) { el.innerHTML = `<div class="prompt">Escucha y repite en voz alta</div>${bigWord(w)}`; speak(w); done({ correct: true, info: true }); } });
    }
  } else if (t.kind === 'ed') {
    const L = { t: '/t/', d: '/d/', id: '/ɪd/' };
    for (const [w, s] of sample(t.items, 8)) {
      items.push(mcItem({ prompt: '¿Cómo suena la -ed?', main: bigWord(w), options: Object.values(L), correct: L[s], answer: `<b>${esc(w)}</b> → ${L[s]}`, say: w, onShow: () => speak(w),
        explain: s === 'id' ? 'Tras t o d se añade una sílaba: /ɪd/.' : s === 't' ? 'Tras un sonido sordo (p, k, s, sh, ch, f) suena /t/.' : 'Tras vocal o sonido sonoro suena /d/.' }));
    }
  } else if (t.kind === 'stress') {
    for (const w of sample(t.items, 8)) {
      const syl = w.split('·');
      const plainW = syl.join('').toLowerCase();
      const variants = syl.map((_, i) => syl.map((s, k) => k === i ? s.toUpperCase() : s.toLowerCase()).join('·'));
      const correct = syl.map(s => s === s.toUpperCase() ? s : s.toLowerCase()).join('·');
      items.push(mcItem({ prompt: '¿Dónde va el acento? (en mayúsculas)', main: bigWord(plainW), options: variants.length > 1 ? variants : [correct], correct, answer: `<b>${esc(correct)}</b>`, say: plainW, onShow: () => speak(plainW) }));
    }
  } else if (t.kind === 'silent') {
    for (const [w, letter] of sample(t.items, 8)) {
      const letters = uniqBy([...w.toLowerCase()].filter(c => c !== letter), c => c);
      items.push(mcItem({ prompt: '¿Qué letra no se pronuncia?', main: bigWord(w), options: [letter, ...sample(letters, 3)], correct: letter, answer: `<b>${esc(w)}</b>: la <b>${esc(letter)}</b> es muda`, say: w, onShow: () => speak(w) }));
    }
  }
  return items;
}

/** Ejercicio para una tarjeta del repaso (en:x:…). */
export function englishLookup(id) {
  if (IRR_BY[id]) return irrExercise(IRR_BY[id]);
  if (PV_BY[id]) return pvExercise(PV_BY[id]);
  if (FF_BY[id]) return ffExercise(FF_BY[id]);
  if (QT_BY[id]) return qtExercise(QT_BY[id]);
  if (ST_BY[id]) return stExercise(ST_BY[id]);
  return null;
}
registerCardLookup('en', 'x', englishLookup);
/** Elementos de las secciones propias para el repaso mixto: { type, level, id }. */
export const englishPools = () => [
  ...PHRASAL.map(p => ({ type: 'pv', level: p[4], id: pvId(p) })),
  ...FALSE_FRIENDS.map(f => ({ type: 'ff', level: f[5], id: ffId(f) })),
  ...IRREGULAR.map(v => ({ type: 'irr', level: v[4], id: irrId(v) })),
  ...QUESTION_TAGS.map(q => ({ type: 'st', level: q[4], id: qtId(q) })),
  ...SMALL_TALK.map(s => ({ type: 'st', level: s[5], id: stId(s) })),
];

// ---------- Pantallas ----------
const levelKey = 'kotoba:enExtrasLevel';
function getLevel() { try { return sessionStorage.getItem(levelKey) || 'A1'; } catch { return 'A1'; } }
function setLevel(l) { try { sessionStorage.setItem(levelKey, l); } catch {} }
// Cada sección enseña solo los niveles que tienen contenido.
const SECTION_LEVELS = {
  irregulares: IRREGULAR.map(v => v[4]), phrasal: PHRASAL.map(p => p[4]), falsos: FALSE_FRIENDS.map(f => f[5]),
  smalltalk: [...QUESTION_TAGS.map(q => q[4]), ...SMALL_TALK.map(s => s[5])],
};
const levelsOf = section => LEVELS.filter(l => SECTION_LEVELS[section].includes(l));
/** Nivel elegido; si la sección no llega a él, el más alto que tenga. */
function sectionLevel(section) {
  const l = getLevel(), all = levelsOf(section);
  return l === 'Todos' || all.includes(l) ? l : all.at(-1);
}
const levelTabs = (section, sel) => `<div class="level-tabs" role="tablist">${[...levelsOf(section), 'Todos'].map(l => `<button class="chip ${l === sel ? 'active' : ''}" data-lv="${l}">${l}</button>`).join('')}</div>`;
const inLevel = (lvl, sel) => sel === 'Todos' || lvl === sel;

export function renderEnglishSection(section, sub) {
  if (state.settings.lang !== 'en') { location.hash = '#/curso'; return; }
  if (section === 'pronunciacion') return sub ? renderPronTopic(sub) : renderPronHome();
  if (!SECTIONS[section]) { location.hash = '#/curso'; return; }
  if (sub === 'practica') return practice(section);
  renderList(section);
}

function header(section) {
  const s = SECTIONS[section];
  return `<a href="#/curso" class="small">← Curso</a><h1>${s.icon} ${s.title}</h1>`;
}

function renderList(section) {
  const el = app();
  const lv = sectionLevel(section);
  const known = id => !!state.cards[id];
  let body = '', count = 0;
  if (section === 'irregulares') {
    const list = IRREGULAR.filter(v => inLevel(v[4], lv));
    count = list.length;
    body = `<input class="text" id="q" type="search" placeholder="Busca: go, comer…" autocomplete="off">
      <table class="scores irr-table" style="margin-top:10px"><tr><th></th><th>Base</th><th>Pasado</th><th>Participio</th><th>Significado</th></tr>
      ${list.map(v => `<tr data-s="${esc(normEs(v.join(' ')))}"><td>${sayBtn(`${v[0]}, ${v[1].replace('/', ', ')}, ${v[2]}`)}</td><td><b>${esc(v[0])}</b></td><td>${esc(v[1])}</td><td>${esc(v[2])}</td><td class="small">${esc(v[3])}${known(irrId(v)) ? ' ✓' : ''}</td></tr>`).join('')}</table>`;
  } else if (section === 'phrasal') {
    const list = PHRASAL.filter(p => inLevel(p[4], lv));
    count = list.length;
    body = `<input class="text" id="q" type="search" placeholder="Busca: get, aplazar…" autocomplete="off">
      <p class="small" style="margin:10px 0">✂️ <b>Se separa</b>: con un pronombre, este va en medio (<i>turn <b>it</b> off</i>, nunca “turn off it”). 🔗 <b>No se separa</b>: el objeto va detrás (<i>look after <b>it</b></i>). Sin icono: no suele llevar objeto; fíjate en el ejemplo.</p>` + list.map(p => `<div class="vocab-item" data-s="${esc(normEs(p.slice(0, 4).join(' ')))}" style="align-items:flex-start">${sayBtn(p[2])}<div style="flex:1"><div><b>${esc(p[0])}</b> — ${esc(p[1])} ${known(pvId(p)) ? '<span class="badge ok">✓</span>' : ''} <span class="badge gray">${p[4]}</span></div>
      ${p[5] ? `<div class="small">${isSeparable(p) ? '✂️' : '🔗'} <i>${esc(p[5])}</i></div>` : ''}
      <div class="small">${esc(p[2])}</div><div class="small muted">${esc(p[3])}</div></div></div>`).join('');
  } else if (section === 'falsos') {
    const list = FALSE_FRIENDS.filter(f => inLevel(f[5], lv));
    count = list.length;
    body = list.map(f => `<div class="vocab-item" style="align-items:flex-start">${sayBtn(f[0])}<div style="flex:1">
      <div><b>${esc(f[0])}</b> ≠ <s class="muted">${esc(f[1])}</s> ${known(ffId(f)) ? '<span class="badge ok">✓</span>' : ''} <span class="badge gray">${f[5]}</span></div>
      <div>Significa: <b>${esc(f[2])}</b></div>
      ${f[3] !== '—' ? `<div class="small muted">«${esc(f[1])}» se dice: ${esc(f[3])}</div>` : ''}
      <div class="small">${esc(f[4])}</div></div></div>`).join('');
  } else if (section === 'smalltalk') {
    const tags = QUESTION_TAGS.filter(q => inLevel(q[4], lv)), talk = SMALL_TALK.filter(s => inLevel(s[5], lv));
    count = tags.length + talk.length;
    body = `<h2 style="margin-top:0">Question tags</h2>
      <p class="small">Las coletillas (<i>…, isn’t it?</i>, <i>…, don’t you?</i>) equivalen a nuestro «¿verdad?» o «¿no?», pero cambian según la frase: <b>afirmativa → coletilla negativa</b> y <b>negativa → afirmativa</b>, con el mismo auxiliar (o <i>do/does/did</i> si no hay). Casi nunca buscan una respuesta: sirven para charlar y mostrar acuerdo.</p>
      ${tags.map(q => `<div class="vocab-item">${sayBtn(`${q[0]} ${q[1]}`)}<div style="flex:1"><div>${esc(q[0])} <b>${esc(q[1])}</b> ${known(qtId(q)) ? '<span class="badge ok">✓</span>' : ''}</div><div class="small muted">${esc(q[3])}</div></div></div>`).join('')}
      <h2>Small talk</h2>
      <p class="small">Charlas cortas con desconocidos o compañeros: el tiempo, el fin de semana, el tráfico… Se responde con algo breve, amable, un detalle propio y, si se puede, devolviendo la pregunta. Un «Yes.» seco suena borde.</p>
      ${talk.map(s => `<div class="vocab-item" style="align-items:flex-start">${sayBtn(s[0])}<div style="flex:1"><div class="small muted">${esc(s[3])} ${known(stId(s)) ? '<span class="badge ok">✓</span>' : ''}</div>
        <div>«${esc(s[0])}» → <b>${esc(s[1])}</b></div><div class="small">${esc(s[4])}</div></div>${sayBtn(s[1])}</div>`).join('')}`;
  }
  el.innerHTML = `${header(section)}
    ${levelTabs(section, lv)}
    <div class="row" style="margin:10px 0"><a class="btn primary" href="#/ingles/${section}/practica">▶️ Practicar (${lv === 'Todos' ? 'todos los niveles' : lv})</a><span class="small muted">${count} elementos · lo practicado entra en tu repaso</span></div>
    <div class="card">${body}</div>`;
  el.querySelectorAll('[data-lv]').forEach(b => b.addEventListener('click', () => { setLevel(b.dataset.lv); renderList(section); }));
  const q = el.querySelector('#q');
  if (q) q.addEventListener('input', () => { const s = normEs(q.value); el.querySelectorAll('[data-s]').forEach(x => x.classList.toggle('hidden', !!s && !x.dataset.s.includes(s))); });
}

/** Práctica: hasta 6 elementos nuevos del nivel elegido + repaso de los ya vistos. */
function practice(section) {
  const lv = sectionLevel(section);
  const conf = {
    irregulares: { list: IRREGULAR.filter(v => inLevel(v[4], lv)), id: irrId, ex: irrExercise },
    phrasal: { list: PHRASAL.filter(p => inLevel(p[4], lv)), id: pvId, ex: pvExercise },
    falsos: { list: FALSE_FRIENDS.filter(f => inLevel(f[5], lv)), id: ffId, ex: ffExercise },
    smalltalk: {
      list: [...QUESTION_TAGS.filter(q => inLevel(q[4], lv)).map(x => ({ qt: x })), ...SMALL_TALK.filter(s => inLevel(s[5], lv)).map(x => ({ st: x }))],
      id: o => o.qt ? qtId(o.qt) : stId(o.st), ex: o => o.qt ? qtExercise(o.qt) : stExercise(o.st),
    },
  }[section];
  const fresh = conf.list.filter(x => !state.cards[conf.id(x)]);
  const old = conf.list.filter(x => state.cards[conf.id(x)]);
  const chosen = [...fresh.slice(0, 6), ...sample(old, Math.max(4, 10 - Math.min(6, fresh.length)))];
  if (!chosen.length) { location.hash = `#/ingles/${section}`; return; }
  addCards(chosen.map(x => ({ id: conf.id(x), meta: { type: 'x' } })));
  const items = shuffle(chosen.flatMap(x => [conf.ex(x), conf.ex(x)]));
  runSession(app(), items, {
    srs: true, onQuit: () => location.hash = `#/ingles/${section}`,
    onFinish: r => {
      addXp(Math.max(5, r.correct), 'review');
      r.root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${SECTIONS[section].icon}</div><h1>¡Práctica terminada!</h1><p>${r.pct}% de aciertos.</p>
        <div class="grid" style="gap:8px"><a class="btn primary block" href="#/ingles/${section}/practica">Otra ronda</a><a class="btn block" href="#/ingles/${section}">Volver a la lista</a></div></div>`;
    },
  });
}

function renderPronHome() {
  app().innerHTML = `${header('pronunciacion')}
    <p class="muted">Los sonidos que más cuestan a los hispanohablantes. Escucha, distingue y repite en voz alta${canListen() ? ' (la app te corrige con el reconocimiento de voz)' : ''}.</p>
    ${PRONUNCIATION.map(t => `<a class="card unit" href="#/ingles/pronunciacion/${t.id}"><div class="num">${t.icon}</div><div style="flex:1"><div class="title">${esc(t.title)}</div></div><span class="badge gray">${t.level}</span></a>`).join('')}`;
}

function renderPronTopic(id) {
  const t = PRONUNCIATION.find(x => x.id === id);
  if (!t) { location.hash = '#/ingles/pronunciacion'; return; }
  const el = app();
  let list = '';
  if (t.kind === 'pairs') list = `<div class="grid grid-2">${t.pairs.map(([a, b]) => `<div class="vocab-item">${sayBtn(a)}<span><b>${esc(a)}</b> <span class="small muted">${esc(t.es[a] || '')}</span></span>${sayBtn(b)}<span><b>${esc(b)}</b> <span class="small muted">${esc(t.es[b] || '')}</span></span></div>`).join('')}</div>`;
  else if (t.kind === 'words') list = `<div class="row" style="flex-wrap:wrap;gap:6px">${t.words.map(w => `<button class="btn small" data-say="${esc(w)}">🔊 ${esc(w)}</button>`).join('')}</div>`;
  else if (t.kind === 'ed') list = ['t', 'd', 'id'].map(s => `<p><b>${{ t: '/t/', d: '/d/', id: '/ɪd/' }[s]}</b>: ${t.items.filter(x => x[1] === s).map(([w]) => `<button class="btn small" data-say="${esc(w)}">${esc(w)}</button>`).join(' ')}</p>`).join('');
  else if (t.kind === 'stress') list = `<div class="row" style="flex-wrap:wrap;gap:6px">${t.items.map(w => `<button class="btn small" data-say="${esc(w.replace(/·/g, '').toLowerCase())}">${esc(w)}</button>`).join('')}</div>`;
  else if (t.kind === 'dictation') list = `<p class="small muted" style="margin:0">${dictationSentences().length} frases disponibles · 6 por ronda. Pulsa Intro para comprobar.</p>`;
  else if (t.kind === 'silent') list = `<div class="row" style="flex-wrap:wrap;gap:6px">${t.items.map(([w, l]) => `<button class="btn small" data-say="${esc(w)}">${esc(w).replace(new RegExp(l), `<s>${l}</s>`)}</button>`).join('')}</div>`;
  el.innerHTML = `<a href="#/ingles/pronunciacion" class="small">← Pronunciación</a>
    <h1>${t.icon} ${esc(t.title)}</h1>
    <div class="card">${t.explain}</div>
    <div class="card">${list}</div>
    <button class="btn primary block" id="go">▶️ Practicar</button>`;
  el.querySelector('#go').addEventListener('click', () => {
    const items = pronItems(t);
    runSession(el, items, {
      srs: false, onQuit: () => renderPronTopic(id),
      onFinish: r => {
        addXp(Math.max(3, r.correct), 'review');
        r.root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">${t.icon}</div><h1>¡Bien hecho!</h1><p>${r.pct}% de aciertos.</p>
          <div class="grid" style="gap:8px"><button class="btn primary block" id="again">Otra ronda</button><a class="btn block" href="#/ingles/pronunciacion">Otros sonidos</a></div></div>`;
        r.root.querySelector('#again').addEventListener('click', () => renderPronTopic(id));
      },
    });
  });
}
