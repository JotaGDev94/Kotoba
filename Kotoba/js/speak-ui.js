// Panel de “escucha y repite” (shadowing): reproduce la frase, escucha al alumno y marca
// en verde/rojo qué partes se han reconocido. Lo usan la práctica de hablar y las lecciones.
import { ruby, esc } from './util.js';
import { speak } from './tts.js';
import { state } from './store.js';
import { listen, stopListening, compareSpeech, verdict, ERROR_MSG, canListen } from './speech.js';

// ---------- Grabación de la propia voz (para compararla con el modelo) ----------
let lastUrl = null;           // solo se guarda la última grabación (se libera al grabar otra)
let player = null;
const canRecord = () => !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);

// En Android (y en algunos otros equipos) el micrófono no se puede compartir: si se graba a la vez,
// el reconocimiento de voz recibe silencio y siempre dice «No te he oído». Ahí se graba aparte.
const SOLO_KEY = 'kotoba:micSolo';
let soloMem = null;
const isAndroid = /Android/i.test(navigator.userAgent);
function micSolo() {
  if (isAndroid || soloMem) return true;
  try { return localStorage.getItem(SOLO_KEY) === '1'; } catch { return false; }
}
function setMicSolo() { soloMem = true; try { localStorage.setItem(SOLO_KEY, '1'); } catch {} }
let suspect = false;   // falló «no te he oído» mientras se grababa: el próximo intento va sin grabar

async function startRecording() {
  if (!canRecord()) return null;
  let stream;
  try { stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } }); }
  catch { return null; }
  const chunks = [];
  const rec = new MediaRecorder(stream);
  rec.ondataavailable = e => e.data.size && chunks.push(e.data);
  rec.start();
  return {
    stop: () => new Promise(res => {
      const finish = () => { stream.getTracks().forEach(t => t.stop()); res(chunks.length ? new Blob(chunks, { type: rec.mimeType || 'audio/webm' }) : null); };
      if (rec.state === 'inactive') return finish();
      rec.onstop = finish;
      rec.stop();
    }),
  };
}

function playMine() {
  if (!lastUrl) return Promise.resolve();
  speechSynthesis?.cancel();
  player?.pause();
  player = new Audio(lastUrl);
  return new Promise(res => { player.onended = res; player.onerror = res; player.play().catch(res); });
}
export function stopPlayback() { player?.pause(); }
window.addEventListener('hashchange', stopPlayback);

/**
 * @param {HTMLElement} el
 * @param {{ tokens: string[], full: string, es?: string, hideText?: boolean, autoPlay?: boolean,
 *           onResult?: (r: {score:number, attempt:number, marks:boolean[]}) => void }} o
 * @returns {{ destroy(), reveal() }}
 */
export function mountSpeakPanel(el, o) {
  let attempt = 0, busy = false, alive = true;
  el.innerHTML = `
    <div class="sp-target jp ${o.hideText ? 'sp-hidden' : ''}">${o.tokens.map((t, i) => `<span class="sp-tok" data-i="${i}">${ruby(t)}</span>${state.settings.lang === 'ja' || t.endsWith('’') ? '' : ' '}`).join('')}</div>
    ${o.hideText ? '<button class="btn small" type="button" data-reveal>👁️ Ver texto</button>' : ''}
    ${o.es ? `<p class="muted" style="margin:6px 0 0">${esc(o.es)}</p>` : ''}
    <div class="row sp-controls">
      <button class="icon-btn" type="button" data-play aria-label="Escuchar">🔊</button>
      <button class="btn small" type="button" data-slow>🐢 Lento</button>
      <button class="btn primary sp-mic" type="button" data-mic>🎙️ Hablar</button>
    </div>
    <div class="sp-live small muted" aria-live="polite"></div>
    <div class="row sp-recbtn hidden"><button class="btn small" type="button" data-keep data-rec>⏺️ Grabarme</button><span class="small muted">para oírte y compararte con el modelo</span></div>
    <div class="row sp-rec hidden">
      <button class="btn small" type="button" data-keep data-mine>▶️ Mi voz</button>
      <button class="btn small" type="button" data-keep data-compare title="Primero la voz modelo y justo después la tuya">🔁 Modelo → yo</button>
    </div>
    <div class="sp-result"></div>`;
  const $ = s => el.querySelector(s);
  const mic = $('[data-mic]'), live = $('.sp-live'), out = $('.sp-result');
  const recRow = $('.sp-rec');
  const recordOn = o.record !== false && canRecord();
  if (!canListen()) mic.textContent = recordOn ? '🎙️ Grabarme' : '🎙️ Hablar';
  // Con reconocimiento pero sin poder grabar a la vez: botón aparte para grabarse.
  const recBtn = $('[data-rec]');
  const showRecBtn = () => { if (recordOn && canListen() && micSolo()) $('.sp-recbtn').classList.remove('hidden'); };
  showRecBtn();
  recBtn.addEventListener('click', () => { if (!busy) recordOnly(recBtn); });
  $('[data-mine]').addEventListener('click', () => playMine());
  $('[data-compare]').addEventListener('click', async () => { stopPlayback(); await speak(o.full); await new Promise(r => setTimeout(r, 300)); if (alive || el.isConnected) await playMine(); });

  /** Guarda la grabación y muestra los botones para oírla. */
  async function keep(recorder) {
    const blob = await recorder?.stop();
    if (!blob || blob.size < 1000) return;   // grabación vacía o casi
    if (lastUrl) URL.revokeObjectURL(lastUrl);
    lastUrl = URL.createObjectURL(blob);
    recRow.classList.remove('hidden');
  }

  // Sin reconocimiento de voz (Firefox, Safari…): al menos grabarse y compararse con el modelo.
  let manual = null;
  async function recordOnly(btn = mic) {
    if (manual) { const r = manual; manual = null; btn.classList.remove('listening'); btn.textContent = btn === mic ? '🎙️ Grabarme otra vez' : '⏺️ Grabarme otra vez'; live.textContent = ''; if (btn !== mic) mic.disabled = false; await keep(r); return; }
    stopPlayback(); speechSynthesis?.cancel();
    manual = await startRecording();
    if (!manual) { out.innerHTML = `<div class="feedback bad small">${esc(btn === mic ? ERROR_MSG.unsupported : 'No se pudo usar el micrófono para grabar.')}</div>`; return; }
    btn.classList.add('listening'); btn.textContent = '⏹️ Grabando… (parar)';
    if (btn !== mic) mic.disabled = true;   // mientras se graba, el micro no está libre para el reconocimiento
    live.textContent = 'Habla ahora y pulsa parar al terminar.';
    const mine = manual;
    setTimeout(() => { if (manual === mine) recordOnly(btn); }, 15000);
  }

  const reveal = () => { $('.sp-target').classList.remove('sp-hidden'); $('[data-reveal]')?.remove(); };
  $('[data-reveal]')?.addEventListener('click', reveal);
  $('[data-play]').addEventListener('click', () => speak(o.full));
  $('[data-slow]').addEventListener('click', () => speak(o.full, { rate: 0.6 }));

  mic.addEventListener('click', async () => {
    if (!canListen()) { if (recordOn) recordOnly(); else out.innerHTML = `<div class="feedback bad small">${esc(ERROR_MSG.unsupported)}</div>`; return; }
    if (busy) { stopListening(); return; }   // segunda pulsación = parar
    busy = true;
    speechSynthesis?.cancel(); stopPlayback();
    out.innerHTML = '';
    const together = recordOn && !micSolo() && !suspect;
    const recorder = together ? await startRecording() : null;   // a la vez que el reconocimiento
    mic.classList.add('listening'); mic.textContent = '⏹️ Escuchando… (parar)';
    live.textContent = 'Habla ahora 🎙️';
    const { alts, error } = await listen({ onInterim: t => { live.textContent = `… ${t}`; } });
    await keep(recorder);
    if (!alive) return;
    busy = false;
    mic.classList.remove('listening'); mic.textContent = '🎙️ Repetir';
    live.textContent = '';
    if (!alts.length) {
      // ¿Ha sido por grabar a la vez? Se prueba la siguiente vez sin grabar.
      if (together && (!error || error === 'no-speech')) suspect = true;
      else if (suspect && recordOn) suspect = false;   // tampoco sin grabar: era silencio de verdad
      if (error !== 'aborted') out.innerHTML = `<div class="feedback bad small">${esc(ERROR_MSG[error] || ERROR_MSG['no-speech'])}${suspect ? '<div style="margin-top:4px">Vuelve a pulsar «Repetir»: esta vez dejaré el micrófono solo para escucharte.</div>' : ''}</div>`;
      return;
    }
    // Sin grabar sí ha funcionado: este equipo no comparte el micro. Desde ahora, grabar va aparte.
    if (suspect) { suspect = false; setMicSolo(); showRecBtn(); }
    attempt++;
    const r = compareSpeech(o.tokens, alts);
    const ok = new Set(r.pieces.filter((p, k) => r.marks[k]).map(p => p.i));
    const scored = new Set(r.pieces.map(p => p.i));
    el.querySelectorAll('.sp-tok').forEach(s => {
      const i = +s.dataset.i;
      s.classList.toggle('sp-ok', ok.has(i));
      s.classList.toggle('sp-bad', scored.has(i) && !ok.has(i));
    });
    reveal();
    const v = verdict(r.score);
    out.innerHTML = `<div class="feedback ${v.cls === 'mid' ? 'sp-mid' : v.cls}">
      <b>${v.txt}</b> <span class="small">(${Math.round(r.score * 100)} %)</span>
      <div class="small" style="margin-top:4px">He entendido: <span class="jp">${esc(r.heard)}</span></div>
    </div>`;
    o.onResult && o.onResult({ score: r.score, attempt, marks: r.marks });
  });

  if (o.autoPlay !== false) speak(o.full);
  return {
    destroy() { alive = false; stopListening(); if (manual) { const r = manual; manual = null; r.stop(); } },
    reveal,
  };
}
