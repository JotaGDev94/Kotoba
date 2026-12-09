// Componentes de kanji: dibujo SVG de trazos (KanjiVG), animación del orden
// de trazos y lienzo para practicar la escritura a mano.
import { STROKES as STROKES_N5 } from '../data/ja/kanji-strokes.js';
import { STROKES as STROKES_N4 } from '../data/ja/kanji-strokes-n4.js';
import { STROKES as STROKES_N3 } from '../data/ja/kanji-strokes-n3.js';
import { STROKES as STROKES_N2 } from '../data/ja/kanji-strokes-n2.js';
import { STROKES as STROKES_N1 } from '../data/ja/kanji-strokes-n1.js';
import { modelStrokes, compareStroke, fitFrame, REASONS } from './stroke-check.js';

const STROKES = { ...STROKES_N5, ...STROKES_N4, ...STROKES_N3, ...STROKES_N2, ...STROKES_N1 };
export const strokesOf = k => STROKES[k] || [];
export const strokeCount = k => strokesOf(k).length;

const startPoint = d => { const m = /^[Mm]\s*([\d.]+)[,\s]*([\d.-]+)/.exec(d); return m ? [+m[1], +m[2]] : [0, 0]; };

/**
 * SVG del kanji.  upto: nº de trazos a mostrar (para el diagrama de orden).
 * numbers: numera cada trazo junto a su inicio.  ghost: trazos en gris claro.
 */
export function kanjiSvg(k, { cls = '', upto, numbers = false } = {}) {
  const all = strokesOf(k);
  const n = upto ?? all.length;
  const paths = all.slice(0, n).map((d, i) => `<path d="${d}"${upto && i === n - 1 ? ' class="cur"' : ''}/>`).join('');
  const nums = numbers ? all.map((d, i) => { const [x, y] = startPoint(d); return `<text x="${(x - 4).toFixed(1)}" y="${(y - 2).toFixed(1)}">${i + 1}</text>`; }).join('') : '';
  return `<svg class="ksvg ${cls}" viewBox="0 0 109 109" aria-label="${k}" role="img">${paths}${nums}</svg>`;
}

/** Diagrama clásico: una casilla por trazo, acumulando. */
export function strokeOrderStrip(k) {
  return `<div class="kstrip">${strokesOf(k).map((_, i) => `<div class="kstrip-cell">${kanjiSvg(k, { upto: i + 1 })}<span>${i + 1}</span></div>`).join('')}</div>`;
}

/** Anima los trazos en orden. Devuelve una función para cancelar. */
export function animateStrokes(svg, { speed = 1, onEnd } = {}) {
  const paths = [...svg.querySelectorAll('path')];
  let cancelled = false, raf = 0, timer = 0;
  const lens = paths.map(p => p.getTotalLength() || 1);
  paths.forEach((p, i) => { p.style.strokeDasharray = lens[i]; p.style.strokeDashoffset = lens[i]; p.classList.remove('cur'); });
  const run = i => {
    if (cancelled) return;
    if (i >= paths.length) { onEnd && onEnd(); return; }
    const p = paths[i], L = lens[i];
    const dur = Math.max(220, L * 9) / speed;
    p.classList.add('cur');
    const t0 = performance.now();
    const frame = now => {
      if (cancelled) return;
      const f = Math.min(1, (now - t0) / dur);
      p.style.strokeDashoffset = L * (1 - f);
      if (f < 1) raf = requestAnimationFrame(frame);
      else { p.classList.remove('cur'); timer = setTimeout(() => run(i + 1), 140 / speed); }
    };
    raf = requestAnimationFrame(frame);
  };
  timer = setTimeout(() => run(0), 150);
  return () => { cancelled = true; cancelAnimationFrame(raf); clearTimeout(timer); paths.forEach(p => { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; p.classList.remove('cur'); }); };
}

/** Reproductor: SVG grande + botones repetir / velocidad. */
export function mountPlayer(container, k) {
  container.innerHTML = `<div class="kplayer">${kanjiSvg(k, { cls: 'big' })}</div>
    <div class="row" style="justify-content:center;margin-top:6px">
      <button class="btn small" type="button" data-replay>▶️ Ver trazos</button>
      <button class="btn small" type="button" data-slow>🐢 Lento</button>
    </div>`;
  const svg = container.querySelector('svg');
  let cancel = null;
  const play = speed => { cancel && cancel(); cancel = animateStrokes(svg, { speed }); };
  container.querySelector('[data-replay]').addEventListener('click', () => play(1));
  container.querySelector('[data-slow]').addEventListener('click', () => play(0.45));
  play(1);
  return { play, stop: () => cancel && cancel() };
}


/**
 * Lienzo de escritura con corrección trazo a trazo.
 * Cada trazo se compara al soltar con el que toca: si está bien se sustituye
 * por el trazo limpio; si no, se borra y se explica el fallo. Con 2 fallos
 * seguidos en el mismo trazo aparece una pista animada.
 * onComplete({ mistakes, hinted, total, quality: 'good'|'hard'|'again' })
 */
export function mountPad(container, k, { guide = true, level = 'normal', autoHint = true, onComplete, onProgress } = {}) {
  const all = strokesOf(k);
  const total = all.length;
  const startOf = d => { const m = /^[Mm]\s*([\d.]+)[,\s]*([\d.-]+)/.exec(d); return m ? [+m[1], +m[2]] : [0, 0]; };
  container.innerHTML = `<div class="kpad">
      <div class="kpad-guide ${guide ? '' : 'hidden'}">${kanjiSvg(k, { cls: 'ghost' })}</div>
      <div class="kpad-done"><svg class="ksvg done" viewBox="0 0 109 109">${all.map(d => `<path d="${d}" class="pending"/>`).join('')}</svg></div>
      <div class="kpad-hint"><svg class="ksvg hint" viewBox="0 0 109 109"></svg></div>
      <canvas></canvas>
    </div>
    <p class="kpad-msg small" aria-live="polite"></p>`;
  const pad = container.querySelector('.kpad');
  const canvas = pad.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const donePaths = [...pad.querySelectorAll('.kpad-done path')];
  const hintSvg = pad.querySelector('.kpad-hint svg');
  const msgEl = container.querySelector('.kpad-msg');
  const models = modelStrokes(k);
  let idx = 0, mistakes = 0, failsHere = 0, finished = false;
  const hinted = new Set();
  const pairs = [];   // [centro usuario, centro modelo] de los trazos aceptados
  let current = null, wrongInk = null, wrongTimer = 0, cancelHint = null;

  const msg = (text, cls = '') => { msgEl.className = 'kpad-msg small ' + cls; msgEl.textContent = text; };
  const progress = () => onProgress && onProgress({ idx, total, mistakes });
  msg(`Trazo 1 de ${total}`);

  const resize = () => {
    const size = pad.clientWidth || 280;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr; canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redraw();
  };
  const cssVar = n => getComputedStyle(pad).getPropertyValue(n).trim();
  function line(s, color, size) {
    ctx.strokeStyle = color;
    ctx.beginPath();
    s.forEach(([x, y], i) => i ? ctx.lineTo(x * size, y * size) : ctx.moveTo(x * size, y * size));
    if (s.length === 1) ctx.lineTo(s[0][0] * size + 0.1, s[0][1] * size);
    ctx.stroke();
  }
  function redraw() {
    const size = pad.clientWidth || 280;
    ctx.clearRect(0, 0, size, size);
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.lineWidth = Math.max(4, size * 4 / 109);
    if (wrongInk) line(wrongInk, cssVar('--bad') || '#c00', size);
    if (current) line(current, cssVar('--text') || '#222', size);
  }

  function showHint(i) {
    hinted.add(i);
    cancelHint && cancelHint();
    const [x, y] = startOf(all[i]);
    hintSvg.innerHTML = `<path d="${all[i]}"/><circle cx="${x}" cy="${y}" r="3.2"/>`;
    cancelHint = animateStrokes(hintSvg, { speed: 0.8 });
  }
  function clearHint() { cancelHint && cancelHint(); cancelHint = null; hintSvg.innerHTML = ''; }

  function finish() {
    finished = true;
    clearHint();
    const quality = hinted.size === 0 && mistakes === 0 ? 'good' : hinted.size === 0 && mistakes <= 2 ? 'hard' : 'again';
    msg(quality === 'good' ? '¡Perfecto! Todos los trazos a la primera.'
      : `Terminado con ${mistakes} ${mistakes === 1 ? 'corrección' : 'correcciones'}${hinted.size ? ` y ${hinted.size} ${hinted.size === 1 ? 'pista' : 'pistas'}` : ''}.`,
      quality === 'again' ? 'bad' : 'ok');
    pad.classList.add('finished');
    onComplete && onComplete({ mistakes, hinted: hinted.size, total, quality });
  }

  function accept(r) {
    pairs.push([r.cu, r.cm]);
    const p = donePaths[idx];
    p.classList.remove('pending');
    p.classList.add('flash');
    setTimeout(() => p.classList.remove('flash'), 350);
    idx++; failsHere = 0; clearHint();
    progress();
    if (idx >= total) finish();
    else msg(`✓ Trazo ${idx + 1} de ${total}`, 'ok');
  }

  function reject(stroke, reason) {
    mistakes++; failsHere++;
    // ¿Ha hecho un trazo posterior? Entonces el problema es el orden.
    let text = REASONS[reason];
    const frame = fitFrame(pairs);
    for (let j = idx + 1; j < total; j++) {
      if (compareStroke(stroke, models[j], level, frame).ok) { text = `Ese es el trazo ${j + 1}: toca el ${idx + 1}. Respeta el orden.`; break; }
    }
    msg('✗ ' + text + (autoHint && failsHere >= 2 ? ' Mira la pista.' : ''), 'bad');
    wrongInk = stroke;
    clearTimeout(wrongTimer);
    wrongTimer = setTimeout(() => { wrongInk = null; redraw(); }, 600);
    if (autoHint && failsHere >= 2) showHint(idx);
    progress();
  }

  const pos = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; };
  canvas.addEventListener('pointerdown', e => {
    if (finished) return;
    e.preventDefault();
    canvas.setPointerCapture?.(e.pointerId);
    current = [pos(e)];
    redraw();
  });
  canvas.addEventListener('pointermove', e => { if (!current) return; current.push(pos(e)); redraw(); });
  const end = () => {
    if (!current) return;
    const stroke = current;
    current = null;
    redraw();
    // Toques accidentales: se ignoran.
    const len = stroke.reduce((s, p, i) => i ? s + Math.hypot(p[0] - stroke[i - 1][0], p[1] - stroke[i - 1][1]) : 0, 0);
    if (len < 0.015) return;
    const r = compareStroke(stroke, models[idx], level, fitFrame(pairs));
    r.ok ? accept(r) : reject(stroke, r.reason);
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);
  new ResizeObserver(resize).observe(pad);
  resize();

  return {
    get idx() { return idx; },
    get mistakes() { return mistakes; },
    /** Muestra el siguiente trazo (cuenta como pista). */
    hint() { if (!finished) { showHint(idx); msg(`Pista: trazo ${idx + 1} de ${total}. Empieza en el punto.`); } },
    /** Empieza de cero. */
    reset() {
      idx = 0; mistakes = 0; failsHere = 0; finished = false; hinted.clear(); pairs.length = 0;
      wrongInk = null; current = null; clearHint(); redraw();
      donePaths.forEach(p => p.classList.add('pending'));
      pad.classList.remove('finished');
      msg(`Trazo 1 de ${total}`); progress();
    },
    /** Se rinde: muestra el kanji completo animado. */
    giveUp() {
      finished = true; clearHint();
      donePaths.forEach(p => p.classList.remove('pending'));
      animateStrokes(pad.querySelector('.kpad-done svg'));
      pad.classList.add('finished');
      msg('Así se escribe. Fíjate en el orden y vuelve a intentarlo.');
    },
    setGuide(on) { pad.querySelector('.kpad-guide').classList.toggle('hidden', !on); },
    /** Para pruebas: procesa un trazo ya dibujado (puntos 0..1). */
    _feed(points) { current = points; end(); },
  };
}