// Charlas guiadas: conversaciones con ramas escritas a mano. Sin IA, sin clave y sin conexión
// (solo el micrófono necesita internet). Se responde eligiendo, o de memoria hablando o escribiendo.
import { state, save, addXp } from '../store.js';
import { esc, ruby, shuffle, attachKanaInput, romajiToKana } from '../util.js';
import { speak, hasVoice } from '../tts.js';
import { listen, stopListening, canListen, ERROR_MSG } from '../speech.js';
import { sayBtn } from '../exercises.js';
import { parseChats, matchReply } from '../chat-script.js';
import { nextLesson } from './course.js';
import jaChats from '../../data/ja/chats.js';
import enChats from '../../data/en/chats.js';
import frChats from '../../data/fr/chats.js';
import { langInfo } from '../langs.js';

const app = () => document.getElementById('app');
const SRC = { ja: jaChats, en: enChats, fr: frChats };
const cache = {};
export const guidedScenes = (lang = state.settings.lang) => cache[lang] ||= parseChats(SRC[lang] || '');

const KEY = 'kotoba:chatOpts';
let opts = { memory: false, es: true, ear: false };
try { opts = { ...opts, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const saveOpts = () => { try { localStorage.setItem(KEY, JSON.stringify(opts)); } catch {} };

/** Finales ya vistos de una escena (se guarda con el progreso). */
const seen = id => state.chats?.[`${state.settings.lang}:${id}`] || [];

export function renderGuidedHome() {
  const all = guidedScenes();
  const mine = nextLesson(state.settings.lang)?.unit.level;
  const levels = [...new Set(all.map(s => s.level))];
  app().innerHTML = `
    <h1>🎭 Charlas guiadas</h1>
    <p class="muted">Conversaciones dentro de Kotoba, gratis y sin IA. Lo que respondes cambia la charla, y muchas tienen varios finales.</p>
    ${levels.map(l => `<h2>${l}${l === mine ? ' <span class="badge">tu nivel</span>' : ''}</h2>
      <div class="grid grid-2">${all.filter(s => s.level === l).map(s => {
        const n = seen(s.id).length;
        return `<a class="card unit" href="#/charlas/${s.id}"><div class="num">${n >= s.ends.length ? '🏆' : s.icon}</div><div><div class="title">${esc(s.title)}</div><div class="small muted">${n ? `${n}/${s.ends.length} finales` : s.ends.length > 1 ? `${s.ends.length} finales` : '1 final'}</div></div></a>`;
      }).join('')}</div>`).join('')}
    <div class="card soft small">¿Quieres hablar con total libertad? Aquí las respuestas están escritas. Para charlar de lo que sea, usa <a href="#/ia">Práctica con IA</a>.</div>`;
}

export function renderGuidedChat(id) {
  const sc = guidedScenes().find(s => s.id === id);
  if (!sc) { location.hash = '#/charlas'; return; }
  const lang = state.settings.lang, isJa = lang === 'ja';
  app().innerHTML = `<div data-guided>
    <a href="#/charlas" class="small">← Charlas</a>
    <h1>${sc.icon} ${esc(sc.title)}</h1>
    <p class="muted" style="margin-top:-8px">${esc(sc.goal)} Hablas con: <span class="jp">${ruby(sc.who)}</span>.</p>
    <div class="level-tabs">
      <button class="chip" type="button" data-mode="0">👆 Elegir</button><button class="chip" type="button" data-mode="1">🧠 De memoria</button>
    </div>
    <label class="switch small"><input type="checkbox" data-es ${opts.es ? 'checked' : ''}> Mostrar traducciones</label>
    <label class="switch small"><input type="checkbox" data-ear ${opts.ear ? 'checked' : ''}> 👂 Solo oír (oculta lo que te dicen)</label>
    ${hasVoice(lang) ? '' : `<div class="card soft small">⚠️ Este dispositivo no tiene voz en ${langInfo().name}: para «Solo oír» hay que instalarla antes en los ajustes del sistema.</div>`}
    <div class="chat ${opts.es ? '' : 'no-es'}" data-chat aria-live="polite"></div>
    <div data-reply></div>
  </div>`;
  const root = app().querySelector('[data-guided]');
  const $ = s => root.querySelector(s);
  const chat = $('[data-chat]'), box = $('[data-reply]');
  const used = [], tips = [];
  let node = null, clean = true, firstTry = 0, turns = 0, busy = false, heard = 0, blind = 0;

  const bubble = (cls, html) => {
    const d = document.createElement('div');
    d.className = cls; d.innerHTML = html;
    chat.append(d);
    return d;
  };
  const scroll = () => box.scrollIntoView({ block: 'end', behavior: 'smooth' });

  // Solo oír: la frase queda tapada hasta que se pide verla o se responde bien.
  function hide(d) {
    d.querySelector('[data-line]').classList.add('hidden');
    d.insertAdjacentHTML('beforeend', `<div class="row" data-cover>${sayBtn(node.text)}<button class="icon-btn" type="button" data-say="${esc(node.text)}" data-rate="0.6" aria-label="Escuchar despacio">🐢</button><button class="btn small" type="button" data-peek>👁️ Ver texto</button></div>`);
    d.querySelector('[data-peek]').addEventListener('click', () => show(d));
  }
  function show(d) {
    const cover = d?.querySelector('[data-cover]');
    if (!cover) return false;
    cover.remove(); d.querySelector('[data-line]').classList.remove('hidden');
    return true;
  }
  const lastLine = () => [...chat.querySelectorAll('.msg.ai')].at(-1);

  function go(nodeId) {
    node = sc.nodes[nodeId]; clean = true;
    const d = bubble('msg ai', `<div data-line><div class="row" style="flex-wrap:nowrap;align-items:flex-start"><div class="jp">${ruby(node.text)}</div>${sayBtn(node.text)}</div><div class="es small muted">${esc(node.es)}</div></div>`);
    if (opts.ear) hide(d);
    speak(node.text);
    if (node.opts.length) { node.order = shuffle(node.opts); drawReply(); scroll(); }
    else { finish(); chat.lastElementChild.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
  }

  function drawReply() {
    stopListening(); busy = false;
    root.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('active', (b.dataset.mode === '1') === opts.memory));
    if (!node.opts.length) return;
    const mic = canListen() ? '<button class="btn" type="button" data-mic>🎙️ Decirla</button>' : '';
    box.innerHTML = opts.memory ? `
      <div class="card">
        <b class="small">Puedes decir, por ejemplo:</b>
        <ul class="small" style="margin:6px 0 12px;padding-left:20px">${node.order.filter(o => o.kind === 'good').map(o => `<li>${esc(o.es)}</li>`).join('')}</ul>
        <form class="row" data-f style="flex-wrap:nowrap"><input class="text ${isJa ? 'jp-input' : ''}" data-in autocomplete="off" autocapitalize="off" aria-label="Tu respuesta" placeholder="${langInfo().placeholder}" style="min-width:0;flex:1"><button class="btn primary">Enviar</button></form>
        <div class="row" style="margin-top:10px">${mic}<button class="btn small" type="button" data-show>👁️ Ver respuestas</button></div>
        <div class="small muted" data-live aria-live="polite"></div><div data-out></div>
      </div>` : `
      <div class="card">
        <b class="small">¿Qué respondes?</b>
        <div class="choices" style="margin:8px 0 12px">${node.order.map((o, i) => `<button class="choice ${isJa ? 'jp' : ''}" type="button" data-i="${i}">${ruby(o.text)}</button>`).join('')}</div>
        <div class="row">${mic}${mic ? '<span class="small muted">o tócala</span>' : ''}</div>
        <div class="small muted" data-live aria-live="polite"></div><div data-out></div>
      </div>`;
    box.querySelectorAll('[data-i]').forEach(b => b.addEventListener('click', () => answer(node.order[+b.dataset.i], b)));
    box.querySelector('[data-show]')?.addEventListener('click', () => { clean = false; setMode(false); });
    box.querySelector('[data-mic]')?.addEventListener('click', hear);
    const input = box.querySelector('[data-in]');
    if (input) {
      if (isJa) attachKanaInput(input);
      box.querySelector('[data-f]').addEventListener('submit', e => {
        e.preventDefault();
        input.blur();
        if (isJa) input.value = romajiToKana(input.value);
        const t = input.value.trim();
        if (t) understand([t]);
      });
    }
  }

  const out = (html, cls = 'bad') => { box.querySelector('[data-out]').innerHTML = `<div class="feedback ${cls} small">${html}</div>`; scroll(); };

  async function hear() {
    if (busy) { stopListening(); return; }
    busy = true;
    const at = node, btn = box.querySelector('[data-mic]'), live = box.querySelector('[data-live]');
    speechSynthesis?.cancel();
    btn.classList.add('listening'); btn.textContent = '⏹️ Escuchando… (parar)'; live.textContent = 'Habla ahora 🎙️';
    const { alts, error } = await listen({ onInterim: t => { live.textContent = `… ${t}`; } });
    if (!btn.isConnected || node !== at) return;   // ha cambiado de turno o de pantalla
    busy = false;
    btn.classList.remove('listening'); btn.textContent = '🎙️ Repetir'; live.textContent = '';
    if (alts.length) understand(alts);
    else if (error !== 'aborted') out(esc(ERROR_MSG[error] || ERROR_MSG['no-speech']));
  }

  function understand(alts) {
    const m = matchReply(node.opts, alts, lang);
    if (m) { answer(m.opt, box.querySelector(`[data-i="${node.order.indexOf(m.opt)}"]`)); return; }
    clean = false;
    out(`He entendido: <span class="jp">${esc(alts[0])}</span><div style="margin-top:4px">No se parece a ninguna respuesta de esta escena. Puede que esté bien, pero sin IA solo reconozco las previstas. ${opts.memory ? 'Prueba con una de las ideas o mira las respuestas.' : 'Lee en voz alta una de las de arriba.'}</div>`);
  }

  function answer(o, btn) {
    stopListening(); busy = false;
    if (o.tip && !tips.includes(o)) tips.push(o);
    if (o.kind === 'bad') {
      clean = false;
      if (btn) {   // el motivo, justo debajo de la respuesta elegida
        btn.classList.add('wrong'); btn.disabled = true;
        box.querySelector('[data-out]').innerHTML = '';
        btn.insertAdjacentHTML('afterend', `<div class="feedback bad small" data-why style="margin:0">${esc(o.es)}<div style="margin-top:4px">❌ ${ruby(o.tip)}</div></div>`);
        btn.nextElementSibling.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }
      out(`<b>${ruby(o.text)}</b><div>${esc(o.es)}</div><div style="margin-top:4px">❌ ${ruby(o.tip)}</div>`);
      return;
    }
    turns++;
    if (opts.ear) { blind++; if (show(lastLine())) heard++; }   // destapada al responder: entendida de oído
    if (clean && o.kind === 'good') firstTry++;
    if (o.kind === 'good') used.push(o);
    bubble('msg user', `<div class="jp">${ruby(o.text)}</div><div class="es small">${esc(o.es)}</div>`);
    if (o.kind === 'fair') bubble('note small chat-tip', `✏️ ${ruby(o.tip)}`);
    box.innerHTML = '';
    go(o.next);
  }

  function finish() {
    const key = `${lang}:${sc.id}`, had = seen(sc.id), isNew = !had.includes(node.id);
    const xp = isNew ? 10 : 5;
    root.querySelector('[data-ear]').closest('label').classList.add('hidden');
    if (isNew) { state.chats = { ...state.chats, [key]: [...had, node.id] }; save(); }
    addXp(xp, 'lesson');
    const n = seen(sc.id).length, total = sc.ends.length;
    root.querySelector('.level-tabs').classList.add('hidden');
    box.innerHTML = `
      <div class="card" style="text-align:center"><div style="font-size:2.4rem">${n >= total ? '🏆' : '🎉'}</div>
        <b>¡Charla terminada! +${xp} XP</b>
        <div class="small muted">${firstTry} de ${turns} respuestas naturales a la primera${total > 1 ? ` · ${n} de ${total} finales descubiertos` : ''}</div></div>
      ${blind ? `<div class="card small">👂 Has respondido ${heard} de ${blind} frases solo de oído, sin mirar el texto.</div>` : ''}
      ${tips.length ? `<div class="card"><h3>✏️ Para recordar</h3>${tips.map(o => `<div style="margin-bottom:10px"><span class="jp">${ruby(o.text)}</span><div class="small muted">${ruby(o.tip)}</div></div>`).join('')}</div>` : ''}
      ${used.length ? `<details class="card"><summary><b>🗣️ Tus frases, para escucharlas</b></summary>${used.map(o => `<div class="example">${sayBtn(o.text)}<div><div class="jp">${ruby(o.text)}</div><div class="small muted">${esc(o.es)}</div></div></div>`).join('')}</details>` : ''}
      <div class="grid" style="gap:8px"><button class="btn primary block" type="button" data-again>${n < total ? 'Otra vez, a por otro final' : 'Otra vez'}</button>
        ${opts.memory ? '' : '<button class="btn block" type="button" data-hard>🧠 Repetirla de memoria</button>'}
        <a class="btn block" href="#/charlas">Más charlas</a></div>`;
    const again = () => { renderGuidedChat(id); window.scrollTo(0, 0); };
    box.querySelector('[data-again]').addEventListener('click', again);
    box.querySelector('[data-hard]')?.addEventListener('click', () => { opts.memory = true; saveOpts(); again(); });
  }

  function setMode(memory) { opts.memory = memory; saveOpts(); drawReply(); scroll(); }
  root.querySelectorAll('[data-mode]').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode === '1')));
  $('[data-es]').addEventListener('change', e => { opts.es = e.target.checked; saveOpts(); chat.classList.toggle('no-es', !opts.es); });
  $('[data-ear]').addEventListener('change', e => {
    opts.ear = e.target.checked; saveOpts();
    if (opts.ear) { hide(lastLine()); speak(node.text); } else show(lastLine());
  });
  go(sc.start);
  window.scrollTo(0, 0);
}
