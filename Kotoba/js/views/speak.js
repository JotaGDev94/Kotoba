// Práctica de hablar (shadowing): escucha una frase, repítela en voz alta y mira qué partes se entendieron.
import { state, addXp } from '../store.js';
import { esc, ruby, sample } from '../util.js';
import { allUnits } from '../../data/courses.js';
import { canListen, roughTokens, PASS, ERROR_MSG } from '../speech.js';
import { mountSpeakPanel } from '../speak-ui.js';

const app = () => document.getElementById('app');
const OPTS_KEY = 'kotoba:speakOpts';
const started = u => Object.keys(state.lessons).some(k => k.startsWith(`${u.lang}:${u.id}:`));

function loadOpts() {
  try { return { src: 'vistas', hide: false, n: 10, ...JSON.parse(sessionStorage.getItem(OPTS_KEY) || '{}') }; }
  catch { return { src: 'vistas', hide: false, n: 10 }; }
}

/** Frases para practicar según la fuente elegida. */
function pool(src) {
  const units = allUnits(state.settings.lang);
  const fromUnits = us => us.flatMap(u => u.sentences.map(s => ({ tokens: s.tokens.map(t => t.t), full: s.full, es: s.es })));
  const fromDialogues = us => us.flatMap(u => u.dialogue.lines.map(([who, jp, es]) => ({ tokens: roughTokens(jp), full: jp, es, who })));
  if (src === 'vistas') { const us = units.filter(started); return fromUnits(us.length ? us : units.slice(0, 1)); }
  if (src === 'dialogos') { const us = units.filter(started); return fromDialogues(us.length ? us : units.slice(0, 1)); }
  if (src.startsWith('d:')) return fromDialogues(units.filter(u => u.id === src.slice(2)));
  return fromUnits(units.filter(u => u.id === src));
}

export function renderSpeakHome() {
  const el = app();
  const o = loadOpts();
  const units = allUnits(state.settings.lang);
  const nStarted = units.filter(started).length;
  el.innerHTML = `
    <h1>🎙️ Hablar</h1>
    <p class="muted" style="margin-top:-8px">Shadowing: escucha una frase, repítela en voz alta y la app te marca qué partes se han entendido.</p>
    ${canListen() ? '' : `<div class="card soft">⚠️ ${esc(ERROR_MSG.unsupported)} Sin reconocimiento de voz no se puede corregir, pero sí puedes grabarte y compararte con la voz modelo.</div>`}
    <div class="card">
      <label class="field"><span>¿Qué quieres practicar?</span><select id="spSrc">
        <option value="vistas">Frases de las unidades que has empezado${nStarted ? ` (${nStarted})` : ' (unidad 1)'}</option>
        <option value="dialogos">Líneas de diálogo de tus unidades</option>
        <optgroup label="Frases de una unidad">${units.map(u => `<option value="${u.id}">${u.icon} ${esc(u.title)}</option>`).join('')}</optgroup>
        <optgroup label="Diálogo de una unidad">${units.map(u => `<option value="d:${u.id}">${u.icon} ${esc(u.dialogue.title)}</option>`).join('')}</optgroup>
      </select></label>
      <label class="field"><span>Frases por sesión</span><select id="spN">${[5, 10, 15, 20].map(n => `<option ${n === o.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
      <label class="switch"><input type="checkbox" id="spHide" ${o.hide ? 'checked' : ''}> Modo eco: ocultar el texto (repetir solo de oído)</label>
      <button class="btn primary block" id="spGo" style="margin-top:10px">Empezar</button>
    </div>
    <div class="card soft small">
      <b>Cómo funciona</b>
      <ol style="margin:6px 0 0;padding-left:20px">
        <li>Escucha la frase (🔊, o 🐢 para oírla despacio).</li>
        <li>Pulsa 🎙️ y dila en voz alta. Imita también el ritmo y la entonación.</li>
        <li>En verde lo que se entendió; en rojo lo que hay que repetir. A partir del 80 % cuenta como bien dicha.</li>
        <li>Pulsa ▶️ <b>Mi voz</b> para oírte, o 🔁 <b>Modelo → yo</b> para oír la voz modelo y justo después la tuya: así notas diferencias de ritmo y entonación.</li>
      </ol>
      <p class="muted" style="margin:8px 0 0">El reconocimiento dice si se te entiende, no puntúa el acento. Va en Chrome o Edge, necesita internet y permiso de micrófono.</p>
    </div>`;
  const src = el.querySelector('#spSrc');
  src.value = [...src.options].some(x => x.value === o.src) ? o.src : 'vistas';
  el.querySelector('#spGo').addEventListener('click', () => {
    const opts = { src: src.value, n: +el.querySelector('#spN').value, hide: el.querySelector('#spHide').checked };
    sessionStorage.setItem(OPTS_KEY, JSON.stringify(opts));
    runSpeak(opts);
  });
}

function runSpeak(o) {
  const el = app();
  const items = sample(pool(o.src), o.n);
  if (!items.length) { el.innerHTML = '<p>No hay frases para esa selección.</p><a class="btn" href="#/hablar">Volver</a>'; return; }
  const best = items.map(() => 0);
  let idx = 0, panel = null;

  el.innerHTML = `
    <div class="ex-head">
      <a class="icon-btn" href="#/hablar" aria-label="Salir">✕</a>
      <div class="progress"><div style="width:0%"></div></div>
      <span class="small muted" data-count></span>
    </div>
    <div class="card" data-stage></div>
    <div class="footer-actions row">
      <button class="btn" data-skip>Saltar</button>
      <button class="btn primary" data-next style="flex:1">Siguiente</button>
    </div>`;
  const stage = el.querySelector('[data-stage]');
  const bar = el.querySelector('.progress > div');
  const next = el.querySelector('[data-next]');

  function show() {
    panel?.destroy();
    if (idx >= items.length) return finish();
    bar.style.width = (idx / items.length * 100) + '%';
    el.querySelector('[data-count]').textContent = `${idx + 1}/${items.length}`;
    const it = items[idx];
    stage.innerHTML = `<div class="prompt">${it.who ? `Repite lo que dice ${esc(it.who)}` : 'Escucha y repite en voz alta'}</div><div data-panel></div>`;
    next.textContent = 'Siguiente';
    next.classList.remove('primary');
    panel = mountSpeakPanel(stage.querySelector('[data-panel]'), {
      ...it, hideText: o.hide,
      onResult({ score }) {
        best[idx] = Math.max(best[idx], score);
        if (best[idx] >= PASS) next.classList.add('primary');
      },
    });
  }
  function finish() {
    bar.style.width = '100%';
    const tried = best.filter(b => b > 0).length;
    const good = best.filter(b => b >= PASS).length;
    const avg = tried ? Math.round(best.reduce((a, b) => a + b, 0) / tried * 100) : 0;
    if (good) addXp(good * 2, 'speak');
    el.innerHTML = `
      <h1>🎙️ Sesión terminada</h1>
      <div class="card" style="text-align:center">
        <div style="font-size:2.4rem;font-weight:800">${good}/${items.length}</div>
        <div class="muted">frases bien dichas (≥ 80 %)${tried ? ` · media ${avg} %` : ''}${good ? ` · +${good * 2} XP` : ''}</div>
      </div>
      ${items.some((_, i) => best[i] < PASS) ? `<h2>Para repetir</h2><div class="card">${items.map((it, i) => best[i] >= PASS ? '' : `
        <div class="example"><button class="icon-btn" type="button" data-say="${esc(it.full)}">🔊</button><div><div class="jp">${ruby(it.full)}</div><div class="small muted">${esc(it.es || '')} · ${best[i] ? Math.round(best[i] * 100) + ' %' : 'sin intentar'}</div></div></div>`).join('')}</div>` : ''}
      <div class="row"><button class="btn primary" data-again>Otra sesión</button><a class="btn" href="#/hablar">Opciones</a></div>`;
    el.querySelector('[data-again]').addEventListener('click', () => runSpeak(o));
  }
  next.addEventListener('click', () => { idx++; show(); });
  el.querySelector('[data-skip]').addEventListener('click', () => { idx++; show(); });
  show();
}
