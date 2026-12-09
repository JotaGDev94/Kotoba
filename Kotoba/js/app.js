// Punto de entrada: enrutado por hash, barra superior y eventos globales.
import { state, onChange, today, currentStreak } from './store.js';
import { stats } from './srs.js';
import { speak, speakSequence } from './tts.js';
import { applyTheme } from './theme.js';
import { setupReminders } from './reminders.js';
import { renderHome } from './views/home.js';
import { renderCourse, renderUnit, renderLesson, renderKana, renderKanaPractice } from './views/course.js';
import { renderReviewHome, renderReviewSession, renderMistakes, renderMix, renderUnitReview } from './views/review.js';
import { renderExamsHome, renderExam, renderControl } from './views/exam.js';
import { renderAiHome, renderAiPractice, renderChat, renderWriting, renderTeacher } from './views/ai.js';
import { renderSettings } from './views/settings.js';
import { renderDictionary } from './views/dictionary.js';
import { renderKanjiHome, renderKanjiDetail, renderKanjiPractice } from './views/kanji.js';
import { renderKanjiExam } from './views/kanji-exam.js';
import { renderSpeakHome } from './views/speak.js';

const routes = [
  [/^\/?$/, renderHome, 'home'],
  [/^\/curso$/, renderCourse, 'curso'],
  [/^\/unidad\/(\w+)$/, renderUnit, 'curso'],
  [/^\/leccion\/(\w+)\/(\d+)$/, renderLesson, 'curso'],
  [/^\/kana\/(hiragana|katakana)$/, renderKana, 'curso'],
  [/^\/kana\/(hiragana|katakana)\/practica\/(\w+)$/, renderKanaPractice, 'curso'],
  [/^\/repaso$/, renderReviewHome, 'repaso'],
  [/^\/repaso\/sesion$/, renderReviewSession, 'repaso'],
  [/^\/repaso\/errores$/, renderMistakes, 'repaso'],
  [/^\/repaso\/mezcla$/, renderMix, 'repaso'],
  [/^\/repaso\/unidad\/(\w+)$/, renderUnitReview, 'repaso'],
  [/^\/examenes$/, renderExamsHome, 'examenes'],
  [/^\/examen\/(n[1-5])$/, renderExam, 'examenes'],
  [/^\/examen\/kanji$/, renderKanjiExam, 'examenes'],
  [/^\/control\/(\w+)$/, renderControl, 'examenes'],
  [/^\/ia$/, renderAiHome, 'home'],
  [/^\/ia\/practica\/(\w+)$/, renderAiPractice, 'home'],
  [/^\/ia\/chat\/(\w+)$/, renderChat, 'home'],
  [/^\/ia\/redaccion$/, renderWriting, 'home'],
  [/^\/ia\/pregunta$/, renderTeacher, 'home'],
  [/^\/ajustes$/, renderSettings, 'ajustes'],
  [/^\/diccionario$/, renderDictionary, 'curso'],
  [/^\/kanji$/, renderKanjiHome, 'curso'],
  [/^\/kanji\/practica\/(\w+)$/, renderKanjiPractice, 'curso'],
  [/^\/kanji\/(.)$/u, renderKanjiDetail, 'curso'],
  [/^\/hablar$/, renderSpeakHome, 'home'],
];

function router() {
  let path = location.hash.replace(/^#/, '').split('?')[0] || '/';
  try { path = decodeURIComponent(path); } catch {}
  speechSynthesis?.cancel();
  for (const [re, fn, tab] of routes) {
    const m = path.match(re);
    if (m) {
      document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
      // Un idioma sin contenido todavía: se muestra un aviso en vez de pantallas vacías.
      if (state.settings.lang !== 'ja' && !['ajustes'].includes(tab)) {
        document.getElementById('app').innerHTML = `<h1>🇬🇧 Inglés</h1><div class="card">El curso de inglés está en preparación. La estructura (niveles A1–C1, exámenes tipo Cambridge) ya está prevista en la app.</div><a class="btn" href="#/ajustes">Cambiar idioma en Ajustes</a>`;
      } else {
        fn(...m.slice(1));
      }
      window.scrollTo(0, 0);
      updateTop();
      return;
    }
  }
  location.hash = '#/';
}

function updateTop() {
  const st = stats(state.settings.lang);
  document.getElementById('topstats').innerHTML =
    `<span title="Racha">🔥 <b>${currentStreak()}</b></span><span title="XP de hoy">⭐ <b>${today().xp}</b></span><span title="Repasos pendientes">🔁 <b>${st.due}</b></span>`;
}

// Botones de audio en cualquier pantalla: <button data-say="texto">
document.addEventListener('click', e => {
  const say = e.target.closest('[data-say]');
  if (say) { e.preventDefault(); speak(say.dataset.say, say.dataset.rate ? { rate: +say.dataset.rate } : {}); return; }
  const dlg = e.target.closest('[data-play-dialogue]');
  if (dlg) {
    const lines = [...dlg.parentElement.parentElement.querySelectorAll('.dialogue [data-say]')].map(b => b.dataset.say);
    speakSequence(lines);
  }
});

window.addEventListener('hashchange', router);
onChange(updateTop);
applyTheme();
setupReminders();
router();

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js').catch(() => {});
}
