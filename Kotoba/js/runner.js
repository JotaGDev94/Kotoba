// Ejecuta una sesión de ejercicios (lección, repaso, práctica) estilo app:
// barra de progreso, corrección inmediata y los fallos vuelven a salir al final.
import { esc } from './util.js';
import { review, Grade } from './srs.js';
import { speak } from './tts.js';
import { state } from './store.js';

/**
 * @param {HTMLElement} root
 * @param {Array} items  ejercicios (ver exercises.js)
 * @param {Object} opts  { title, requeueWrong, srs, onFinish(result) }
 */
export function runSession(root, items, opts = {}) {
  const queue = [...items];
  const total = items.filter(i => i.graded).length || 1;
  let done = 0, correct = 0, wrong = 0, idx = 0;
  const graded = new Map();   // cardId → primera nota (para el SRS)
  const requeued = new Set();

  root.innerHTML = `
    <div class="ex-head">
      <button class="icon-btn" data-quit aria-label="Salir">✕</button>
      <div class="progress"><div style="width:0%"></div></div>
      <span class="small muted" data-count></span>
    </div>
    <div class="card" data-stage></div>
    <div data-fb></div>
    <div class="footer-actions"><button class="btn primary block hidden" data-next>Continuar</button></div>`;
  const stage = root.querySelector('[data-stage]');
  const fb = root.querySelector('[data-fb]');
  const next = root.querySelector('[data-next]');
  const bar = root.querySelector('.progress > div');
  const count = root.querySelector('[data-count]');

  root.querySelector('[data-quit]').addEventListener('click', () => {
    if (confirm('¿Salir de la sesión? Lo respondido hasta ahora se guarda.')) { flushSrs(); opts.onQuit ? opts.onQuit() : history.back(); }
  });

  function flushSrs() {
    if (!opts.srs) return;
    for (const [id, g] of graded) review(id, g);
    graded.clear();
  }

  function updateBar() {
    bar.style.width = Math.min(100, (done / total) * 100) + '%';
    count.textContent = `${Math.min(done, total)}/${total}`;
  }

  function show() {
    updateBar();
    fb.innerHTML = '';
    next.classList.add('hidden');
    if (idx >= queue.length) return finish();
    const item = queue[idx];
    stage.innerHTML = '';
    item.render(stage, res => onAnswer(item, res));
    stage.scrollIntoView({ block: 'nearest' });
  }

  function onAnswer(item, res) {
    if (res.info) {
      next.textContent = 'Continuar';
      next.classList.remove('hidden');
      next.focus();
      return;
    }
    const firstTime = !requeued.has(item);
    if (firstTime) {
      done++;
      if (res.correct) correct++; else wrong++;
      if (item.cardId && !graded.has(item.cardId)) graded.set(item.cardId, res.correct ? Grade.Good : Grade.Again);
      if (item.cardId && graded.get(item.cardId) === Grade.Good && !res.correct) graded.set(item.cardId, Grade.Again);
    }
    if (!res.correct && opts.requeueWrong !== false && firstTime) {
      requeued.add(item);
      queue.push(item.regen ? item.regen() : item);
    }
    fb.innerHTML = `<div class="feedback ${res.correct ? 'ok' : 'bad'}">
      <b>${res.correct ? pickPraise() : 'Respuesta correcta:'}</b>
      ${item.answer ? `<div class="jp" style="margin-top:6px;font-size:1.1rem">${item.answer}</div>` : ''}
      ${res.explain ? `<div class="small" style="margin-top:6px">${esc(res.explain)}</div>` : ''}
    </div>`;
    if (item.say) speak(item.say);
    updateBar();
    next.textContent = 'Continuar';
    next.classList.remove('hidden');
    next.focus();
  }

  function finish() {
    flushSrs();
    const pct = Math.round((correct / Math.max(1, correct + wrong)) * 100);
    opts.onFinish && opts.onFinish({ correct, wrong, pct, root });
  }

  next.addEventListener('click', () => { idx++; show(); });
  show();
}

const PRAISE = ['¡Correcto!', '¡Muy bien!', '¡Perfecto!', '¡Eso es!'];
const PRAISE_LANG = { ja: ['いいね！', 'すごい！'], en: ['Well done!', 'Brilliant!'], fr: ['Bravo !', 'Très bien !', 'Parfait !'] };
function pickPraise() {
  const all = [...PRAISE, ...(PRAISE_LANG[state.settings.lang] || [])];
  return all[Math.floor(Math.random() * all.length)];
}
