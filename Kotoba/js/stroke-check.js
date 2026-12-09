// Comparación de un trazo dibujado a mano con el trazo modelo de KanjiVG.
// Todo en coordenadas normalizadas 0..1 (el lienzo y el viewBox 0..109 coinciden).
import { strokesOf } from './kanji-draw.js';

const N = 32;
const NS = 'http://www.w3.org/2000/svg';
const cache = {};

/**
 * Niveles de exigencia (distancias en fracción del recuadro).
 * pos: desplazamiento del trazo respecto a donde debería ir (ya corregido el
 * desplazamiento/escala general de tu kanji); shape: forma media; ends: inicio y final.
 */
export const LEVELS = {
  lenient: { pos: 0.13, shape: 0.16, ends: 0.20, ratio: [0.30, 3.0] },
  normal:  { pos: 0.10, shape: 0.085, ends: 0.12, ratio: [0.45, 2.2] },
  strict:  { pos: 0.07, shape: 0.06, ends: 0.085, ratio: [0.60, 1.7] },
};

/**
 * Marco de referencia del dibujo del usuario a partir de los trazos ya aceptados
 * (pares [centro usuario, centro modelo]): usuario ≈ s·modelo + t.
 */
export function fitFrame(pairs) {
  if (!pairs.length) return { s: 1, t: [0, 0], n: 0 };
  const mu = centroid(pairs.map(p => p[0])), mm = centroid(pairs.map(p => p[1]));
  let s = 1;
  if (pairs.length >= 2) {
    let num = 0, den = 0;
    for (const [u, m] of pairs) { const a = sub(u, mu), b = sub(m, mm); num += a[0] * b[0] + a[1] * b[1]; den += b[0] * b[0] + b[1] * b[1]; }
    if (den > 0.002) s = Math.min(1.4, Math.max(0.6, num / den));
  }
  return { s, t: [mu[0] - s * mm[0], mu[1] - s * mm[1]], n: pairs.length };
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const norm = v => Math.hypot(v[0], v[1]);
const dist = (a, b) => norm(sub(a, b));
const pathLen = pts => pts.reduce((s, p, i) => i ? s + dist(p, pts[i - 1]) : 0, 0);
const centroid = pts => { const c = pts.reduce((a, p) => [a[0] + p[0], a[1] + p[1]], [0, 0]); return [c[0] / pts.length, c[1] / pts.length]; };

/** Puntos de cada trazo modelo, muestreados a la misma distancia. */
export function modelStrokes(k) {
  if (cache[k]) return cache[k];
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 109 109');
  svg.style.cssText = 'position:absolute;width:0;height:0;visibility:hidden';
  document.body.appendChild(svg);
  const res = strokesOf(k).map(d => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
    const L = p.getTotalLength();
    const pts = [];
    for (let i = 0; i < N; i++) { const q = p.getPointAtLength((L * i) / (N - 1)); pts.push([q.x / 109, q.y / 109]); }
    return pts;
  });
  svg.remove();
  return (cache[k] = res);
}

/** Remuestrea un trazo a n puntos equidistantes a lo largo del recorrido. */
export function resample(pts, n = N) {
  if (pts.length < 2) return Array.from({ length: n }, () => pts[0] || [0, 0]);
  const total = pathLen(pts);
  if (total === 0) return Array.from({ length: n }, () => pts[0]);
  const step = total / (n - 1);
  const out = [pts[0]];
  let acc = 0, i = 1, prev = pts[0];
  while (out.length < n - 1 && i < pts.length) {
    const d = dist(prev, pts[i]);
    if (acc + d >= step) {
      const t = (step - acc) / d;
      const q = [prev[0] + t * (pts[i][0] - prev[0]), prev[1] + t * (pts[i][1] - prev[1])];
      out.push(q); prev = q; acc = 0;
    } else { acc += d; prev = pts[i]; i++; }
  }
  while (out.length < n) out.push(pts[pts.length - 1]);
  return out;
}

/** Distancia media de forma (ambos centrados; el modelo escalado a s). */
function shapeDist(u, m, s, reverse = false) {
  const cu = centroid(u), cm = centroid(m);
  let d = 0;
  for (let i = 0; i < N; i++) {
    const a = sub(u[reverse ? N - 1 - i : i], cu), b = sub(m[i], cm);
    d += dist(a, [b[0] * s, b[1] * s]);
  }
  return d / N;
}
function endsDist(u, m, s) {
  const cu = centroid(u), cm = centroid(m);
  const rel = (p, c, k = 1) => [(p[0] - c[0]) * k, (p[1] - c[1]) * k];
  return (dist(rel(u[0], cu), rel(m[0], cm, s)) + dist(rel(u[N - 1], cu), rel(m[N - 1], cm, s))) / 2;
}

/**
 * Compara un trazo de usuario con un trazo modelo.
 * frame: marco de referencia (fitFrame) de los trazos ya aceptados.
 * Devuelve { ok, reason: 'dir'|'shape'|'size'|'pos'|null, shape, ends, pos, ratio, cu, cm }.
 */
export function compareStroke(userPts, model, level = 'normal', frame = { s: 1, t: [0, 0], n: 0 }) {
  const L = LEVELS[level] || LEVELS.normal;
  const s = frame.s;
  const u = resample(userPts);
  const lenU = pathLen(u), lenM = pathLen(model) * s;
  const fwd = shapeDist(u, model, s), rev = shapeDist(u, model, s, true);
  const ends = endsDist(u, model, s);
  const vm = sub(model[N - 1], model[0]), vu = sub(u[N - 1], u[0]);
  const cos = norm(vm) > 0.06 && norm(vu) > 0.03 ? (vm[0] * vu[0] + vm[1] * vu[1]) / (norm(vm) * norm(vu)) : 1;
  const k = Math.min(1.4, Math.max(0.6, 0.6 + lenM));   // trazos largos: algo más de margen
  const ratio = lenU / Math.max(lenM, 0.03);
  const maxRatio = L.ratio[1] * (lenM < 0.12 ? 1.6 : 1);
  const cu = centroid(u), cm = centroid(model);
  const expected = [s * cm[0] + frame.t[0], s * cm[1] + frame.t[1]];
  const pos = dist(cu, expected);
  // El primer trazo no tiene referencia: más margen de posición.
  const posTol = L.pos * (frame.n === 0 ? 1.8 : frame.n === 1 ? 1.3 : 1);
  const r = { shape: fwd, ends, pos, ratio, cu, cm, ok: false, reason: null };
  if (cos < -0.3 || (rev < fwd * 0.6 && fwd > L.shape * k * 0.8)) r.reason = 'dir';
  else if (fwd > L.shape * k || ends > L.ends * k) r.reason = 'shape';
  else if (ratio < L.ratio[0] || ratio > maxRatio) r.reason = 'size';
  else if (pos > posTol) r.reason = 'pos';
  else r.ok = true;
  return r;
}

export const REASONS = {
  dir: 'Dirección al revés: empieza por el otro extremo.',
  shape: 'La forma no coincide con el trazo que toca.',
  size: 'El tamaño del trazo no encaja (demasiado largo o corto).',
  pos: 'Buena forma, pero está fuera de sitio.',
};
