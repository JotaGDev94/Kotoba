// Funciones con IA: ejercicios nuevos, conversación (role-play), corrección de redacciones y preguntas al profesor.
import { state, addXp } from '../store.js';
import { aiReady, generateExercises, chatTurn, correctWriting, askTeacher, scenarios } from '../ai.js';
import { runSession } from '../runner.js';
import { INDEX, allUnits } from '../../data/courses.js';
import { ruby, esc, shuffle, attachKanaInput } from '../util.js';
import { speak } from '../tts.js';
import { sayBtn } from '../exercises.js';
import { langInfo } from '../langs.js';
import { aiMode, setAiMode, useFree, renderFreeChat, renderFreeWriting, renderFreeTeacher, renderFreePractice } from './ai-free.js';

const app = () => document.getElementById('app');

const WRITING_PROMPTS_EN = [
  'Introduce yourself: name, country, job and a hobby.',
  'Describe a normal day: what time you get up, what you do…',
  'What did you do last weekend? How was it?',
  'Describe your flat or your bedroom: what is there and where.',
  'Write a message to a British friend to meet this Saturday.',
  'Write a short email to a hotel in London to book a room.',
];
const WRITING_PROMPTS_FR = [
  'Présentez-vous : nom, nationalité, travail et loisirs.',
  'Décrivez votre journée : à quelle heure vous vous levez, ce que vous faites…',
  'Qu’est-ce que vous avez fait le week-end dernier ? C’était comment ?',
  'Décrivez votre appartement ou votre chambre.',
  'Écrivez un message à un ami français pour l’inviter samedi soir.',
  'Écrivez un courriel à un hôtel de Nice pour réserver une chambre.',
];
const writingPrompts = () => ({ en: WRITING_PROMPTS_EN, fr: WRITING_PROMPTS_FR })[state.settings.lang] || WRITING_PROMPTS;
const WRITING_PROMPTS = [
  'Preséntate: nombre, país, a qué te dedicas y una afición (自己紹介).',
  'Describe tu rutina de un día normal: a qué hora te levantas, qué haces…',
  '¿Qué hiciste el fin de semana pasado? ¿Qué tal fue?',
  'Describe tu habitación o tu casa: qué hay y dónde está.',
  'Escribe un mensaje a un amigo japonés para quedar este sábado.',
  '¿Qué quieres hacer si vas a Japón? ¿Por qué?',
];

function needKey() {
  return `<div class="card banner">
    <b>Necesitas una clave de la API de Anthropic</b>
    <p class="small">Las funciones de IA usan Claude. Crea una clave en <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a> y pégala en Ajustes. Se guarda solo en este dispositivo. Cada uso tiene un coste pequeño que se cobra en tu cuenta de Anthropic.</p>
    <p class="small">Mientras no haya clave, se abrirá el modo gratis.</p>
    <a class="btn primary" href="#/ajustes">Ir a Ajustes</a>
  </div>`;
}

export function renderAiHome() {
  const units = allUnits(state.settings.lang);
  app().innerHTML = `
    <h1>✨ Práctica con IA</h1>
    <p class="muted">Practica con un “profesor nativo” que conversa contigo, corrige lo que escribes y crea ejercicios nuevos cada vez.</p>
    <div class="level-tabs"><button class="chip ${aiMode() === 'free' ? 'active' : ''}" type="button" data-mode="free">🆓 Gratis</button><button class="chip ${aiMode() === 'key' ? 'active' : ''}" type="button" data-mode="key">🔑 Con mi clave (de pago)</button></div>
    ${aiMode() === 'free' ? '<p class="small muted">Kotoba prepara las instrucciones y tú las pegas en Claude, ChatGPT o Gemini. No necesitas clave.</p>'
      : aiReady() ? '<p class="small muted">La IA responde dentro de Kotoba. Cada uso se cobra en tu cuenta de Anthropic.</p>' : needKey()}
    <h2>🎭 Sin salir de Kotoba</h2>
    <a class="card unit" href="#/charlas"><div class="num">🎭</div><div><div class="title">Charlas guiadas</div><div class="small muted">Escenas ya escritas, gratis y sin IA: eliges tu respuesta o la dices de memoria.</div></div></a>
    <h2>💬 Conversación (role-play)</h2>
    <div class="grid grid-2">${scenarios().map(s => `<a class="card unit" href="#/ia/chat/${s.id}"><div class="num">${s.icon}</div><div class="title">${esc(s.title)}</div></a>`).join('')}${useFree() ? '<a class="card unit" href="#/ia/chat/libre"><div class="num">✏️</div><div class="title">Inventa tu situación</div></a>' : ''}</div>
    <h2>✍️ Redacción corregida</h2>
    <a class="card unit" href="#/ia/redaccion"><div class="num">✍️</div><div><div class="title">Escribe un texto corto</div><div class="small muted">Te corrige como en una academia: errores, nota y versión natural.</div></div></a>
    <h2>🧑‍🏫 Pregunta al profesor</h2>
    <a class="card unit" href="#/ia/pregunta"><div class="num">❓</div><div><div class="title">Resuelve tus dudas</div><div class="small muted">“¿Diferencia entre ${langInfo().doubt}?”, “¿Cómo digo ‘me da igual’?”…</div></div></a>
    <h2>🎯 Ejercicios nuevos por unidad</h2>
    <div class="grid grid-2">${units.map(u => `<a class="card unit" href="#/ia/practica/${u.id}"><div class="num">${u.icon}</div><div class="title small">${esc(u.title)}</div></a>`).join('')}</div>`;
  app().querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => { setAiMode(b.dataset.mode); renderAiHome(); }));
}

function loading(msg) {
  app().innerHTML = `<div class="card" style="text-align:center"><div style="font-size:2rem">⏳</div><p>${esc(msg)}</p></div>`;
}
function errorBox(e, back) {
  app().innerHTML = `<div class="card feedback bad"><b>No se pudo completar</b><p>${esc(e.message)}</p></div><a class="btn" href="${back}">Volver</a>`;
}

// ---------- Ejercicios generados ----------
export async function renderAiPractice(unitId) {
  const u = INDEX.units[`${state.settings.lang}:${unitId}`];
  if (useFree()) return renderFreePractice(unitId);
  loading(`Creando ejercicios nuevos sobre «${u.title}»…`);
  let items;
  try { items = await generateExercises(u, 8); }
  catch (e) { errorBox(e, `#/unidad/${unitId}`); return; }
  const exercises = items.map(it => {
    const order = shuffle(it.options.map((o, i) => ({ o, i })));
    const correctIndex = order.findIndex(x => x.i === it.answer_index);
    const jpOpts = it.type !== 'translate';
    return {
      kind: 'ai', graded: true,
      answer: `${jpOpts ? ruby(it.options[it.answer_index]) : esc(it.options[it.answer_index])}<div class="small" style="margin-top:6px">${esc(it.explanation_es)}</div>`,
      say: it.japanese ? it.japanese.replace(/[（(][\s_　]*[）)]/g, jpOpts ? it.options[it.answer_index] : '') : (jpOpts ? it.options[it.answer_index] : ''),
      render(el, done) {
        el.innerHTML = `<div class="prompt">${esc(it.question_es)}</div>
          ${it.japanese ? `<div class="jp-big" style="font-size:1.5rem">${ruby(it.japanese)}</div>` : ''}
          <div class="choices">${order.map((x, k) => `<button class="choice ${jpOpts ? 'jp' : ''}" data-k="${k}">${jpOpts ? ruby(x.o) : esc(x.o)}</button>`).join('')}</div>`;
        el.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
          const k = +b.dataset.k;
          el.querySelectorAll('.choice').forEach(x => x.disabled = true);
          b.classList.add(k === correctIndex ? 'correct' : 'wrong');
          el.querySelector(`[data-k="${correctIndex}"]`).classList.add('correct');
          done({ correct: k === correctIndex });
        }));
      },
    };
  });
  runSession(app(), exercises, {
    srs: false, requeueWrong: false,
    onQuit: () => location.hash = `#/unidad/${unitId}`,
    onFinish: ({ pct, correct, root }) => {
      addXp(5 + correct, 'lesson');
      root.innerHTML = `<div class="card" style="text-align:center"><div style="font-size:3rem">✨</div><h1>${pct}% de aciertos</h1>
        <div class="grid" style="gap:8px"><a class="btn primary block" href="#/ia/practica/${unitId}?${Date.now()}">Otra tanda de ejercicios</a><a class="btn block" href="#/unidad/${unitId}">Volver a la unidad</a></div></div>`;
    },
  });
}

// ---------- Conversación ----------
export function renderChat(scenarioId) {
  const sc = scenarios().find(s => s.id === scenarioId);
  if (useFree()) return renderFreeChat(scenarioId);
  if (!sc) { location.hash = '#/ia'; return; }
  const ja = state.settings.lang === 'ja';
  const history = [];
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>${sc.icon} ${esc(sc.title)}</h1>
    <p class="small muted">${ja ? 'Escribe en japonés (puedes teclear en romaji y se convierte a kana).' : `Escribe en ${langInfo().name}.`} Si te atascas, escribe en español.</p>
    <label class="switch small"><input type="checkbox" id="showEs"> Mostrar traducciones</label>
    <div class="chat" id="chat"></div>
    <div id="sugg" class="row" style="margin-bottom:8px"></div>
    <form id="f" class="row"><input class="text ${ja ? 'jp-input' : ''}" id="msg" autocomplete="off" placeholder="${langInfo().placeholder}"><button class="btn primary">Enviar</button></form>
    ${ja ? '<label class="switch small"><input type="checkbox" id="kana" checked> Convertir romaji a kana</label>' : ''}`;
  const chat = el.querySelector('#chat');
  const input = el.querySelector('#msg');
  const kanaToggle = el.querySelector('#kana');
  if (ja) attachKanaInput(input);
  kanaToggle?.addEventListener('change', () => {
    if (kanaToggle.checked) delete input.dataset.nokana; else input.dataset.nokana = '1';
  });
  el.querySelector('#showEs').addEventListener('change', e => chat.querySelectorAll('.es').forEach(x => x.classList.toggle('hidden', !e.target.checked)));

  function addMsg(role, html) {
    const d = document.createElement('div');
    d.className = `msg ${role}`;
    d.innerHTML = html;
    chat.appendChild(d);
    d.scrollIntoView({ block: 'end', behavior: 'smooth' });
    return d;
  }

  async function turn() {
    const wait = addMsg('ai', '…');
    try {
      const r = await chatTurn(sc, history);
      history.push({ role: 'assistant', content: r.reply });
      const showEs = el.querySelector('#showEs').checked;
      wait.innerHTML = `<div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="jp">${ruby(r.reply)}</div>${sayBtn(r.reply)}</div><div class="es small muted ${showEs ? '' : 'hidden'}">${esc(r.translation_es)}</div>`;
      if (r.correction_es) {
        const prev = chat.querySelectorAll('.msg.user');
        const last = prev[prev.length - 1];
        if (last) last.insertAdjacentHTML('afterend', `<div class="note small" style="align-self:flex-end;max-width:88%">✏️ ${ruby(r.correction_es)}</div>`);
      }
      speak(r.reply);
      el.querySelector('#sugg').innerHTML = (r.suggestions || []).map(s => `<button class="btn small jp" type="button">${ruby(s)}</button>`).join('');
      el.querySelectorAll('#sugg button').forEach((b, i) => b.addEventListener('click', () => { el.querySelector('#msg').value = r.suggestions[i].replace(/\[[^\]]*\]/g, ''); el.querySelector('#msg').focus(); }));
    } catch (e) {
      wait.innerHTML = `<span style="color:var(--bad)">${esc(e.message)}</span>`;
      history.pop?.();
    }
  }

  el.querySelector('#f').addEventListener('submit', async e => {
    e.preventDefault();
    const box = el.querySelector('#msg');
    const text = box.value.trim();
    if (!text) return;
    box.value = '';
    addMsg('user', esc(text));
    history.push({ role: 'user', content: text });
    await turn();
    if (history.length === 4) addXp(5, 'lesson');
  });
  turn();
}

// ---------- Redacción ----------
export function renderWriting() {
  if (useFree()) return renderFreeWriting(writingPrompts());
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>✍️ Redacción</h1>
    <label class="field"><span>Tema</span><select id="topic">${writingPrompts().map(p => `<option>${esc(p)}</option>`).join('')}<option value="">Tema libre</option></select></label>
    ${state.settings.lang === 'ja' ? '<label class="field"><span>Tu texto (en japonés; usa el teclado japonés del sistema o escribe en kana)</span><textarea id="txt" rows="7" class="jp" placeholder="はじめまして。わたしは…"></textarea></label>'
      : `<label class="field"><span>Tu texto (en ${langInfo().name})</span><textarea id="txt" rows="7" placeholder="${langInfo().writing}"></textarea></label>`}
    <button class="btn primary" id="go">Corregir</button>
    <div id="out"></div>`;
  el.querySelector('#go').addEventListener('click', async () => {
    const text = el.querySelector('#txt').value.trim();
    if (text.length < 5) { alert('Escribe algo un poco más largo.'); return; }
    const out = el.querySelector('#out');
    out.innerHTML = '<p class="muted">Corrigiendo…</p>';
    try {
      const r = await correctWriting(el.querySelector('#topic').value || 'Tema libre', text);
      addXp(10, 'lesson');
      out.innerHTML = `
        <div class="card"><div class="row spread"><h2 style="margin:0">Nota</h2><span class="badge" style="font-size:1.2rem">${r.score}/10</span></div></div>
        <div class="card"><h3>Texto corregido</h3><div class="jp" style="font-size:1.15rem;line-height:2">${ruby(r.corrected)}</div></div>
        <div class="card"><h3>🗣️ Cómo lo diría ${langInfo().native}</h3><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="jp" style="font-size:1.15rem;line-height:2">${ruby(r.natural)}</div>${sayBtn(r.natural)}</div><p class="small muted">${esc(r.translation_es)}</p></div>
        <div class="card"><h3>Comentarios</h3><ul>${(r.comments_es || []).map(c => `<li>${ruby(c)}</li>`).join('')}</ul></div>`;
    } catch (e) { out.innerHTML = `<div class="feedback bad">${esc(e.message)}</div>`; }
  });
}

// ---------- Profesor ----------
export function renderTeacher() {
  if (useFree()) return renderFreeTeacher();
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>🧑‍🏫 Pregunta al profesor</h1>
    <form id="f"><textarea id="q" rows="3" placeholder="¿Cuál es la diferencia entre ${langInfo().doubt}?"></textarea><button class="btn primary" style="margin-top:8px">Preguntar</button></form>
    <div id="out"></div>`;
  el.querySelector('#f').addEventListener('submit', async e => {
    e.preventDefault();
    const q = el.querySelector('#q').value.trim();
    if (!q) return;
    const out = el.querySelector('#out');
    out.innerHTML = '<p class="muted">Pensando…</p>';
    try {
      const a = await askTeacher(q);
      out.innerHTML = `<div class="card" style="white-space:pre-wrap;line-height:1.9">${ruby(a)}</div>`;
    } catch (err) { out.innerHTML = `<div class="feedback bad">${esc(err.message)}</div>`; }
  });
}
