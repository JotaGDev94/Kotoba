// Punto de entrada: enrutado por hash, barra superior y eventos globales.
import { state, onChange, today, currentStreak } from './store.js';
import { stats } from './srs.js';
import { speak, speakDialogue } from './tts.js';
import { applyTheme } from './theme.js';
import { setupReminders } from './reminders.js';
import { renderHome } from './views/home.js';
import { renderCourse, renderUnit, renderLesson, renderKana, renderKanaPractice } from './views/course.js';
import { renderReviewHome, renderReviewSession, renderMistakes, renderUnitReview } from './views/review.js';
import { renderMixed } from './views/mixed.js';
import { renderExamsHome, renderExam, renderControl } from './views/exam.js';
import { renderAiHome, renderAiPractice, renderChat, renderWriting, renderTeacher } from './views/ai.js';
import { renderGuidedHome, renderGuidedChat } from './views/guided.js';
import { renderSettings } from './views/settings.js';
import { renderDictionary } from './views/dictionary.js';
import { renderKanjiHome, renderKanjiDetail, renderKanjiPractice } from './views/kanji.js';
import { renderKanjiExam } from './views/kanji-exam.js';
import { renderSpeakHome } from './views/speak.js';
import { renderEnglishSection } from './views/english.js';
import { renderEnExam } from './views/exam-en.js';
import { renderFrenchSection } from './views/french.js';
import { renderFrExam } from './views/exam-fr.js';
import { renderPlacement, renderPlacementTest } from './views/placement.js';
import { course } from '../data/courses.js';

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
  [/^\/repaso\/mezcla$/, renderMixed, 'repaso'],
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
  [/^\/charlas$/, renderGuidedHome, 'home'],
  [/^\/charlas\/(\w+)$/, renderGuidedChat, 'home'],
  [/^\/ajustes$/, renderSettings, 'ajustes'],
  [/^\/diccionario$/, renderDictionary, 'curso'],
  [/^\/kanji$/, renderKanjiHome, 'curso'],
  [/^\/kanji\/practica\/(\w+)$/, renderKanjiPractice, 'curso'],
  [/^\/kanji\/(.)$/u, renderKanjiDetail, 'curso'],
  [/^\/hablar$/, renderSpeakHome, 'home'],
  [/^\/nivel$/, renderPlacement, 'curso'],
  [/^\/nivel\/test$/, renderPlacementTest, 'curso'],
  [/^\/examen-en\/(\w+)$/, renderEnExam, 'examenes'],
  [/^\/ingles\/(\w+)(?:\/([\w-]+))?$/, renderEnglishSection, 'curso'],
  [/^\/examen-fr\/(\w+)$/, renderFrExam, 'examenes'],
  [/^\/frances\/(\w+)(?:\/([\w-]+))?$/, renderFrenchSection, 'curso'],
];

function router() {
  let path = location.hash.replace(/^#/, '').split('?')[0] || '/';
  try { path = decodeURIComponent(path); } catch {}
  speechSynthesis?.cancel();
  for (const [re, fn, tab] of routes) {
    const m = path.match(re);
    if (m) {
      // Kana y kanji solo existen en japonés.
      if (state.settings.lang !== 'ja' && /^\/(kana|kanji|examen\/kanji)/.test(path)) { location.replace('#/curso'); return; }
      document.querySelectorAll('.tabbar a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
      // Un idioma sin contenido todavía: se muestra un aviso en vez de pantallas vacías.
      const c = course(state.settings.lang);
      document.body.dataset.lang = state.settings.lang;
      if (!c.levels.some(l => l.available) && !['ajustes'].includes(tab)) {
        document.getElementById('app').innerHTML = `<h1>${c.flag} ${c.name}</h1><div class="card">Este curso está en preparación.</div><a class="btn" href="#/ajustes">Cambiar idioma en Ajustes</a>`;
      } else {
        fn(...m.slice(1));
        // El buscador del diccionario ya entiende francés; solo se ajusta su texto de ayuda.
        if (fn === renderDictionary && state.settings.lang === 'fr') {
          const p = document.querySelector('#app p.muted.small');
          p.textContent = p.textContent.replace('en inglés', 'en francés (con o sin acentos)');
          document.getElementById('q').placeholder = 'Ej.: comer, manger, petit déjeuner…';
        }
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
    const lines = [...dlg.parentElement.parentElement.querySelectorAll('.dialogue .line')].map(l => [l.querySelector('.who')?.textContent || '', l.querySelector('[data-say]').dataset.say]);
    speakDialogue(lines);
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
