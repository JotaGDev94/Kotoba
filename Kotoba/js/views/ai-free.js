// Modo gratis de la IA: Kotoba prepara las instrucciones y el alumno las lleva a la app de IA
// que ya use (Claude, ChatGPT, Gemini…). No hace falta clave y Kotoba no envía nada por su cuenta.
import { state, addXp } from '../store.js';
import { aiReady, scenarios } from '../ai.js';
import { course, INDEX } from '../../data/courses.js';
import { nextLesson } from './course.js';
import { esc, plain, sample, toast } from '../util.js';
import { langInfo } from '../langs.js';

const app = () => document.getElementById('app');
const isJa = () => state.settings.lang === 'ja';

// ---------- Preferencias (fuera del progreso) ----------
const mem = {};   // por si localStorage no está disponible (modo privado)
const getPref = k => { if (k in mem) return mem[k]; try { return localStorage.getItem(`kotoba:${k}`); } catch { return null; } };
const setPref = (k, v) => { mem[k] = v; try { localStorage.setItem(`kotoba:${k}`, v); } catch {} };

/** 'free' (por defecto) o 'key'. */
export const aiMode = () => getPref('aiMode') === 'key' ? 'key' : 'free';
export const setAiMode = m => setPref('aiMode', m);
/** Sin clave, siempre se usa el modo gratis. */
export const useFree = () => aiMode() === 'free' || !aiReady();

const levels = () => course(state.settings.lang).levels.filter(l => l.available);
function level() {
  const all = levels().map(l => l.id), saved = getPref(`aiLevel:${state.settings.lang}`);
  return all.includes(saved) ? saved : nextLesson(state.settings.lang)?.unit.level || all.at(-1);
}
const levelName = id => { const l = levels().find(x => x.id === id); return isJa() ? `${id} (JLPT ${l.exam})` : `${id} del MCER`; };

// ---------- Instrucciones para la IA ----------
const RULES = () => ({
  en: 'Usa inglés británico natural y actual (ortografía y vocabulario británicos). Si algo se dice distinto en Estados Unidos, menciónalo solo en las correcciones.',
  fr: 'Usa francés de Francia natural y actual, y respeta el tu o el vous que pida la situación. Si algo se dice distinto en Bélgica, Suiza o Quebec, menciónalo solo en las correcciones.',
  ja: 'Usa japonés natural y cotidiano. Escribe la lectura en hiragana entre paréntesis detrás de las palabras con kanji, por ejemplo 学生（がくせい）.',
})[state.settings.lang];
const LANG = () => langInfo().name;
const NATIVE = () => langInfo().native;
const TEACHER = () => `profesor nativo de ${LANG()}${state.settings.lang === 'en' ? ' británico' : ''}`;

/** Palabras que conviene practicar: primero las falladas y después otras ya vistas. */
function wordsToPractise(n = 6) {
  const pre = `${state.settings.lang}:v:`;
  const ids = Object.keys(state.cards).filter(id => id.startsWith(pre) && INDEX.vocab[id]);
  const bad = ids.filter(id => state.mistakes[id]);
  const chosen = [...sample(bad, n), ...sample(ids.filter(id => !state.mistakes[id]), n)].slice(0, n);
  return chosen.map(id => plain(INDEX.vocab[id].w));
}

function chatPrompt(situation, lv, voice, words) {
  return `Vamos a hacer un role-play para que practique ${LANG()} hablando contigo. Soy hispanohablante y mi nivel es ${levelName(lv)}.

SITUACIÓN: ${situation}

CÓMO QUIERO QUE LO HAGAS:
- Habla como lo haría ${NATIVE()} de verdad en esa situación, con vocabulario y gramática de mi nivel.
- Di solo 1 o 2 frases cada vez, haz avanzar la escena y espera siempre mi respuesta. No escribas nunca mi parte.
- ${voice && isJa() ? 'Usa japonés natural y cotidiano.' : RULES()}
- ${voice
    ? 'Vamos a hablar por voz: no uses listas, símbolos ni traducciones. Si cometo un error importante, corrígeme en una frase corta en español y sigue con la escena.'
    : 'Si mi mensaje tiene errores o suena poco natural, empieza tu respuesta con una línea «✏️» que lo corrija brevemente en español. Si está bien, no digas nada.'}
- Si te escribo o te hablo en español, entiéndeme, dime cómo se dice en ${LANG()} y sigue en ${LANG()}.
- Si digo «ayuda», dame dos respuestas posibles.${words.length ? `\n- Intenta que aparezcan de forma natural algunas de estas palabras que estoy aprendiendo: ${words.join(', ')}.` : ''}
- Cuando diga «fin», o después de unos 10 turnos, termina la escena y dame en español: lo que he hecho bien, mis 3 errores principales con su corrección y 5 expresiones útiles de la charla.

Empieza tú con la primera frase de la escena.`;
}
const writingPrompt = (topic, text, lv) => `Eres un ${TEACHER()}, amable pero exigente. Corrige esta redacción de un hispanohablante de nivel ${levelName(lv)}.

TEMA: ${topic}

MI TEXTO:
"""
${text}
"""

Responde en español con estos apartados:
1. Nota del 0 al 10 para mi nivel.
2. Texto corregido, cambiando lo mínimo.
3. Cómo lo diría ${NATIVE()} de forma natural.
4. Cada error explicado en una línea (gramática, vocabulario, ${isJa() ? 'partículas' : 'preposiciones, artículos, ortografía'}${state.settings.lang === 'fr' ? ', género y concordancia' : ''}, registro).
${RULES()}`;
const teacherPrompt = (q, lv) => `Eres un ${TEACHER()} para hispanohablantes. Mi nivel es ${levelName(lv)}. Responde en español, de forma clara y breve, con 3 o 4 ejemplos naturales traducidos, y di si la expresión es formal, neutra o coloquial. ${RULES()}

MI PREGUNTA: ${q}`;
const exercisesPrompt = u => `Eres un ${TEACHER()}. Hazme 8 ejercicios de ${LANG()} para un hispanohablante de nivel ${levelName(u.level)}, sobre la unidad «${u.title}».

VOCABULARIO: ${u.vocab.map(v => `${plain(v.w)} (${v.es})`).join('; ')}
GRAMÁTICA: ${u.grammar.map(g => `${plain(g.title)}: ${plain(g.pattern)}`).join('; ')}

- Mezcla: elegir la opción correcta (4 opciones), rellenar huecos, traducir frases y reaccionar a una situación.
- Hazlos DE UNO EN UNO: espera mi respuesta, dime si está bien, explícalo en una o dos frases en español y pasa al siguiente. No me des la solución antes.
- Frases naturales del día a día. ${RULES()}
- Al final, dime cuántos he acertado y qué debería repasar.

Empieza con el primer ejercicio.`;

// ---------- Copiar o compartir ----------
async function copy(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {}
  const t = document.createElement('textarea');
  t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
  document.body.append(t); t.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch {}
  t.remove();
  return ok;
}
const APPS = [['Claude', 'https://claude.ai/new'], ['ChatGPT', 'https://chatgpt.com/'], ['Gemini', 'https://gemini.google.com/app']];

/**
 * Bloque para llevarse las instrucciones. getPrompt() devuelve el texto, o null si aún falta algo.
 */
function mountSend(box, getPrompt, { xp = 10, doneLabel = 'He terminado', voice = false } = {}) {
  const canShare = !!navigator.share;
  box.innerHTML = `
    <div class="card">
      <b>1. Copia las instrucciones</b>
      <button class="btn primary block" type="button" data-copy style="margin:8px 0 14px">📋 Copiar</button>
      <b>2. Abre tu app de IA y pégalas</b>
      <div class="row" style="margin:8px 0">${APPS.map(([n, u]) => `<a class="btn small" href="${u}" target="_blank" rel="noopener">${n} ↗</a>`).join('')}</div>
      ${canShare ? '<button class="btn small" type="button" data-share>📤 O enviarlas directamente a una app del móvil</button>' : ''}
      <p class="small muted" style="margin-bottom:0">Vale la versión gratuita de cualquiera (cada una tiene su límite diario).${voice ? ' Para hablar, envía primero el texto y activa después el modo de voz.' : ''}</p>
      <details class="mix-gram"><summary>Ver las instrucciones</summary><div class="small" data-text style="white-space:pre-wrap;overflow-wrap:anywhere"></div></details>
    </div>
    <button class="btn block" type="button" data-done>✅ ${doneLabel} (+${xp} XP)</button>`;
  const $ = s => box.querySelector(s);
  const need = () => { const t = getPrompt(); if (t) $('[data-text]').textContent = t; return t; };
  $('details').addEventListener('toggle', e => { if (e.target.open) $('[data-text]').textContent = getPrompt(true) || 'Rellena primero el texto de arriba.'; });
  $('[data-copy]').addEventListener('click', async () => {
    const t = need();
    if (!t) return;
    toast(await copy(t) ? 'Copiado. Ahora pégalo en tu app de IA' : 'No se pudo copiar: ábrelo en «Ver las instrucciones» y cópialo a mano');
  });
  $('[data-share]')?.addEventListener('click', () => { const t = need(); if (t) navigator.share({ text: t }).catch(() => {}); });
  $('[data-done]').addEventListener('click', e => { e.target.disabled = true; addXp(xp, 'lesson'); toast(`+${xp} XP`); });
  return () => { if ($('details').open) $('[data-text]').textContent = getPrompt(true) || ''; };
}

const levelField = () => `<label class="field"><span>Nivel</span><select id="lv">${levels().map(l => `<option value="${l.id}" ${l.id === level() ? 'selected' : ''}>${l.id} — ${esc(l.title)}</option>`).join('')}</select></label>`;
function bindLevel(el, refresh) {
  el.querySelector('#lv').addEventListener('change', e => { setPref(`aiLevel:${state.settings.lang}`, e.target.value); refresh(); });
}

// ---------- Pantallas ----------
export function renderFreeChat(id) {
  const own = id === 'libre';
  const sc = own ? { icon: '✏️', title: 'Inventa tu situación' } : scenarios().find(s => s.id === id);
  if (!sc) { location.hash = '#/ia'; return; }
  const words = wordsToPractise();
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>${sc.icon} ${esc(sc.title)}</h1>
    <p class="muted">Charla gratis, sin clave: Kotoba prepara la escena y tú la haces en tu app de IA.</p>
    <div class="card">
      ${own ? `<label class="field"><span>¿Qué situación quieres practicar? (en español)</span><textarea id="sit" rows="3" placeholder="Estoy en una entrevista de trabajo y tú eres quien me entrevista…"></textarea></label>` : ''}
      ${levelField()}
      <label class="switch"><input type="checkbox" id="voice" ${getPref('aiVoice') === '1' ? 'checked' : ''}> 🎙️ Voy a hablar por voz</label>
      ${words.length ? `<label class="switch"><input type="checkbox" id="words" checked> Practicar palabras mías: <span class="small muted">${esc(words.join(', '))}</span></label>` : ''}
    </div>
    <div id="send"></div>`;
  const q = s => el.querySelector(s);
  const refresh = mountSend(q('#send'), quiet => {
    const situation = own ? q('#sit').value.trim() : `${sc.prompt} (${{ en: '«The student»', fr: '«L’élève»' }[state.settings.lang] || '«El alumno»'} soy yo.)`;
    if (!situation) { if (!quiet) { toast('Escribe primero la situación'); q('#sit').focus(); } return null; }
    return chatPrompt(situation, q('#lv').value, q('#voice').checked, q('#words')?.checked ? words : []);
  }, { doneLabel: 'He hecho la charla', voice: true });
  bindLevel(el, refresh);
  q('#voice').addEventListener('change', e => { setPref('aiVoice', e.target.checked ? '1' : '0'); refresh(); });
  q('#words')?.addEventListener('change', refresh);
  q('#sit')?.addEventListener('input', refresh);
}

export function renderFreeWriting(topics) {
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>✍️ Redacción</h1>
    <p class="muted">Escribe aquí y llévala a tu app de IA para que te la corrija gratis.</p>
    <div class="card">
      <label class="field"><span>Tema</span><select id="topic">${topics.map(p => `<option>${esc(p)}</option>`).join('')}<option value="">Tema libre</option></select></label>
      ${levelField()}
      <label class="field"><span>Tu texto (en ${LANG()})</span><textarea id="txt" rows="7" class="${isJa() ? 'jp' : ''}" placeholder="${langInfo().writing}"></textarea></label>
    </div>
    <div id="send"></div>`;
  const q = s => el.querySelector(s);
  const refresh = mountSend(q('#send'), quiet => {
    const text = q('#txt').value.trim();
    if (text.length < 5) { if (!quiet) { toast('Escribe primero tu texto'); q('#txt').focus(); } return null; }
    return writingPrompt(q('#topic').value || 'Tema libre', text, q('#lv').value);
  }, { doneLabel: 'Ya he leído la corrección' });
  bindLevel(el, refresh);
  q('#topic').addEventListener('change', refresh);
  q('#txt').addEventListener('input', refresh);
}

export function renderFreeTeacher() {
  const el = app();
  el.innerHTML = `
    <a href="#/ia" class="small">← IA</a>
    <h1>🧑‍🏫 Pregunta al profesor</h1>
    <p class="muted">Escribe tu duda. Kotoba añade tu nivel y cómo debe explicártelo la IA.</p>
    <div class="card">
      <label class="field"><span>Tu pregunta</span><textarea id="q" rows="3" placeholder="¿Cuál es la diferencia entre ${langInfo().doubt}?"></textarea></label>
      ${levelField()}
    </div>
    <div id="send"></div>`;
  const q = s => el.querySelector(s);
  const refresh = mountSend(q('#send'), quiet => {
    const text = q('#q').value.trim();
    if (!text) { if (!quiet) { toast('Escribe primero tu pregunta'); q('#q').focus(); } return null; }
    return teacherPrompt(text, q('#lv').value);
  }, { xp: 5, doneLabel: 'Duda resuelta' });
  bindLevel(el, refresh);
  q('#q').addEventListener('input', refresh);
}

export function renderFreePractice(unitId) {
  const u = INDEX.units[`${state.settings.lang}:${unitId}`];
  if (!u) { location.hash = '#/ia'; return; }
  const el = app();
  el.innerHTML = `
    <a href="#/unidad/${u.id}" class="small">← ${esc(u.title)}</a>
    <h1>🎯 Ejercicios nuevos</h1>
    <p class="muted">8 ejercicios sobre «${esc(u.title)}» en tu app de IA, de uno en uno y corregidos al momento.</p>
    <div id="send"></div>`;
  mountSend(el.querySelector('#send'), () => exercisesPrompt(u), { doneLabel: 'He hecho los ejercicios' });
}
