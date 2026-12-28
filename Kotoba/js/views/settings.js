// Ajustes: idioma, objetivo, recordatorios, audio, IA y copia de seguridad.
import { state, save, exportData, importData, resetAll } from '../store.js';
import { COURSES } from '../../data/courses.js';
import { voicesFor, speak } from '../tts.js';
import { esc, toast } from '../util.js';
import { setupReminders } from '../reminders.js';
import { applyTheme } from '../theme.js';

export function renderSettings() {
  const s = state.settings;
  const voices = voicesFor(s.lang);
  const el = document.getElementById('app');
  el.innerHTML = `
    <h1>Ajustes</h1>
    <div class="card">
      <h3 style="margin-top:0">Idioma que aprendes</h3>
      <select id="lang">${Object.values(COURSES).map(c => `<option value="${c.id}" ${c.id === s.lang ? 'selected' : ''}>${c.flag} ${esc(c.name)}${c.levels.some(l => l.available) ? '' : ' (próximamente)'}</option>`).join('')}</select>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Estudio diario</h3>
      <label class="field"><span>Objetivo diario (XP): <b id="goalV">${s.dailyGoal}</b></span><input type="range" id="goal" min="10" max="300" step="10" value="${s.dailyGoal}"></label>
      <p class="small muted">Una lección da unos 20–40 XP. El objetivo es solo orientativo: nunca se bloquea nada.</p>
      <label class="field"><span>Máximo de tarjetas por sesión de repaso</span><input class="text" type="number" id="rlimit" min="10" max="500" value="${s.reviewLimit}"></label>
      <label class="field ${s.lang === 'ja' ? '' : 'hidden'}"><span>Exigencia al corregir los trazos de kanji</span><select id="strokeLvl">
        ${[['lenient', 'Indulgente — solo orden y dirección'], ['normal', 'Normal — orden, dirección y forma aproximada (recomendado)'], ['strict', 'Estricto — también posición y proporciones']]
          .map(([v, l]) => `<option value="${v}" ${v === s.strokeLevel ? 'selected' : ''}>${l}</option>`).join('')}
      </select></label>
      <label class="switch"><input type="checkbox" id="speakEx" ${s.speakExercises ? 'checked' : ''}> Ejercicios de hablar (repetir frases en voz alta) en lecciones y repaso</label>
      <p class="small muted">Usa el micrófono y el reconocimiento de voz del navegador (Chrome o Edge, con internet). En cada ejercicio puedes pulsar «Ahora no puedo hablar».</p>
      <label class="switch ${s.lang === 'ja' ? '' : 'hidden'}"><input type="checkbox" id="furi"${s.furigana ? 'checked' : ''}> Mostrar furigana (lectura sobre los kanji)</label>
      <label class="switch"><input type="checkbox" id="rem" ${s.reminders ? 'checked' : ''}> Recordatorio diario</label>
      <label class="field"><span>Hora del recordatorio</span><input class="text" type="time" id="remT" value="${s.reminderTime}"></label>
      <p class="small muted">El aviso llega si la app (o la pestaña) está abierta o instalada y en segundo plano. Si no has practicado ese día, verás también un aviso al abrirla.</p>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Audio</h3>
      <label class="field"><span>Voz</span><select id="voice"><option value="">Automática</option>${voices.map(v => `<option ${v.name === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
      ${voices.length ? '' : '<p class="small" style="color:var(--bad)">No se ha encontrado ninguna voz para este idioma en tu dispositivo.</p>'}
      <label class="field"><span>Velocidad: <b id="rateV">${s.ttsRate}</b></span><input type="range" id="rate" min="0.5" max="1.3" step="0.05" value="${s.ttsRate}"></label>
      <button class="btn small" id="test">🔊 Probar voz</button>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Inteligencia artificial (Claude)</h3>
      <p class="small muted">Opcional y de pago. En «Practicar con IA» tienes un modo gratis que no necesita clave.</p>
      <label class="field"><span>Clave de la API de Anthropic</span><input class="text" type="password" id="key" value="${esc(s.apiKey)}" placeholder="sk-ant-…" autocomplete="off"></label>
      <p class="small muted">Créala en <a href="https://console.anthropic.com/settings/keys" target="_blank" rel="noopener">console.anthropic.com</a>. Se guarda solo en este navegador y no se incluye en las copias de seguridad.</p>
      <label class="field"><span>Modelo</span><select id="model">
        ${[['claude-opus-5-5', 'Claude Opus 5.5 — mejor calidad (recomendado)'], ['claude-sonnet-5-5', 'Claude Sonnet 5.5 — equilibrado, más barato'], ['claude-haiku-5-5', 'Claude Haiku 5.5 — el más rápido y barato']]
          .map(([v, l]) => `<option value="${v}" ${v === s.model ? 'selected' : ''}>${l}</option>`).join('')}
      </select></label>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Apariencia</h3>
      <select id="theme"><option value="auto">Automático (según el sistema)</option><option value="light">Claro</option><option value="dark">Oscuro</option></select>
    </div>
    <div class="card">
      <h3 style="margin-top:0">Tus datos</h3>
      <p class="small muted">Todo tu progreso se guarda en este dispositivo. Haz una copia para pasarlo a otro o por seguridad.</p>
      <div class="row"><button class="btn" id="exp">⬇️ Exportar progreso</button><label class="btn">⬆️ Importar<input type="file" id="imp" accept="application/json" hidden></label><button class="btn" id="reset" style="color:var(--bad)">Borrar todo</button></div>
    </div>`;

  const q = id => el.querySelector('#' + id);
  q('theme').value = s.theme;
  const bind = (id, ev, fn) => q(id).addEventListener(ev, e => { fn(e.target); save(); });
  bind('lang', 'change', t => { s.lang = t.value; if (!COURSES[t.value].levels.some(l => l.available)) toast('Este idioma aún no tiene contenido. Se añadirá pronto.'); });
  q('lang').addEventListener('change', () => renderSettings());   // voces y ajustes propios del idioma nuevo
  bind('goal', 'input', t => { s.dailyGoal = +t.value; q('goalV').textContent = t.value; });
  bind('rlimit', 'change', t => { s.reviewLimit = Math.max(10, +t.value || 100); });
  bind('strokeLvl', 'change', t => { s.strokeLevel = t.value; });
  bind('speakEx', 'change', t => { s.speakExercises = t.checked; });
  bind('furi', 'change', t => { s.furigana = t.checked; document.body.classList.toggle('no-furigana', !t.checked); });
  bind('rem', 'change', async t => {
    s.reminders = t.checked;
    if (t.checked && 'Notification' in window && Notification.permission !== 'granted') {
      const p = await Notification.requestPermission();
      if (p !== 'granted') toast('Sin permiso de notificaciones: verás el aviso al abrir la app.');
    }
    setupReminders();
  });
  bind('remT', 'change', t => { s.reminderTime = t.value; setupReminders(); });
  bind('voice', 'change', t => { s.voice = t.value; });
  bind('rate', 'input', t => { s.ttsRate = +t.value; q('rateV').textContent = t.value; });
  q('test').addEventListener('click', () => speak(s.lang === 'ja' ? 'こんにちは。日本語[にほんご]の勉強[べんきょう]、頑張[がんば]りましょう！' : 'Hello! Let\'s study English together.'));
  bind('key', 'change', t => { s.apiKey = t.value.trim(); toast('Clave guardada en este dispositivo'); });
  bind('model', 'change', t => { s.model = t.value; });
  bind('theme', 'change', t => { s.theme = t.value; applyTheme(); });
  q('exp').addEventListener('click', () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `kotoba-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
  });
  q('imp').addEventListener('change', async e => {
    const f = e.target.files[0];
    if (!f) return;
    try { importData(await f.text()); toast('Progreso importado'); renderSettings(); }
    catch (err) { toast('No se pudo importar: ' + err.message); }
  });
  q('reset').addEventListener('click', () => {
    if (confirm('¿Borrar TODO tu progreso? No se puede deshacer (exporta antes una copia si la quieres).')) { resetAll(); toast('Progreso borrado'); location.hash = '#/'; }
  });
}
