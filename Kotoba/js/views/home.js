// Inicio: racha, objetivo diario, siguiente lección y repasos pendientes.
import { state, today, currentStreak } from '../store.js';
import { stats } from '../srs.js';
import { nextLesson, kanaProgress } from './course.js';
import { placementCard } from './placement-card.js';
import { course } from '../../data/courses.js';
import { esc, todayKey } from '../util.js';
import { hasVoice } from '../tts.js';
import { langInfo } from '../langs.js';

export function renderHome() {
  const lang = state.settings.lang;
  const c = course(lang);
  const d = today();
  const goal = state.settings.dailyGoal;
  const pct = Math.min(100, Math.round((d.xp / goal) * 100));
  const streak = currentStreak();
  const st = stats(lang);
  const nl = nextLesson(lang);
  const hira = kanaProgress('hiragana');
  const hour = new Date().getHours();
  const hello = lang === 'en' ? (hour < 12 ? 'Good morning' : hour < 19 ? 'Good afternoon' : 'Good evening')
    : lang === 'fr' ? (hour >= 5 && hour < 18 ? 'Bonjour\u00a0' : 'Bonsoir\u00a0')
    : hour < 12 ? 'おはよう' : hour < 19 ? 'こんにちは' : 'こんばんは';
  const last7 = [...Array(7)].map((_, i) => { const dt = new Date(); dt.setDate(dt.getDate() - (6 - i)); const k = todayKey(dt); return { k, xp: state.days[k]?.xp || 0, label: dt.toLocaleDateString('es-ES', { weekday: 'narrow' }) }; });
  const maxXp = Math.max(goal, ...last7.map(x => x.xp));

  document.getElementById('app').innerHTML = `
    <h1><span class="jp">${hello}</span>! ${c.flag}</h1>
    ${d.xp === 0 ? `<div class="card banner">📅 Aún no has practicado hoy. ${streak ? `¡No pierdas tu racha de ${streak} días!` : 'Una lección de 5 minutos es suficiente para empezar.'}</div>` : ''}
    ${lang === 'ja' && !hasVoice('ja') ? `<div class="card soft small">🔇 Tu dispositivo no tiene voz japonesa instalada, así que el audio no sonará. En Windows: Configuración → Hora e idioma → Voz → Agregar voces → Japonés. En Android/iOS suele venir de serie.</div>` : ''}
    <div class="grid grid-2">
      <div class="card stat"><div class="num">🔥 ${streak}</div><div class="muted small">días de racha${state.streak.best ? ` · récord ${state.streak.best}` : ''}</div></div>
      <div class="card"><div class="row spread"><b>Objetivo de hoy</b><span class="small muted">${d.xp}/${goal} XP</span></div>
        <div class="progress" style="margin-top:8px"><div style="width:${pct}%"></div></div>
        <div class="small muted" style="margin-top:6px">${pct >= 100 ? '✅ ¡Objetivo cumplido! Puedes seguir todo lo que quieras.' : 'Sin límites: es solo una referencia.'}</div></div>
    </div>
    ${lang !== 'ja' && !hasVoice(lang) ? `<div class="card soft small">🔇 Tu dispositivo no tiene voz en ${langInfo().name} instalada. En Windows: Configuración → Hora e idioma → Voz → Agregar voces → ${langInfo().voice}.</div>` : ''}
    ${placementCard(lang, { onlyNew: true })}
    ${lang === 'ja' && !state.placement?.ja?.start && hira.learned < hira.total ? `
      <a class="card unit" href="#/kana/hiragana"><div class="num">あ</div><div style="flex:1"><div class="title">Aprende hiragana</div><div class="small muted">Recomendado antes de empezar las unidades · ${hira.learned}/${hira.total}</div></div><span class="btn small primary">Practicar</span></a>` : ''}
    ${nl ? `
      <a class="card unit" href="#/leccion/${nl.unit.id}/${nl.index}"><div class="num">${nl.unit.icon}</div>
        <div style="flex:1"><div class="small muted">Continuar · ${esc(nl.unit.title)}</div><div class="title">${esc(nl.lesson.title)}</div></div>
        <span class="btn small primary">Empezar</span></a>` : `<div class="card">🎉 ¡Has completado todas las lecciones disponibles! Haz el simulacro de examen o repasa.</div>`}
    <a class="card unit" href="#/repaso"><div class="num">🔁</div><div style="flex:1"><div class="title">Repaso</div><div class="small muted">${st.due ? `${st.due} pendientes ahora` : 'Nada pendiente ahora mismo'} · ${st.total} elementos aprendidos</div></div>${st.due ? '<span class="btn small primary">Repasar</span>' : ''}</a>
    <a class="card unit" href="#/hablar"><div class="num">🎙️</div><div><div class="title">Hablar</div><div class="small muted">Escucha y repite frases en voz alta (shadowing)</div></div></a>
    <a class="card unit" href="#/charlas"><div class="num">🎭</div><div><div class="title">Charlas guiadas</div><div class="small muted">Conversa dentro de Kotoba, gratis y sin IA</div></div></a>
    <a class="card unit" href="#/ia"><div class="num">✨</div><div><div class="title">Practicar con IA</div><div class="small muted">Conversación, redacciones corregidas y ejercicios nuevos</div></div></a>
    <h2>Últimos 7 días</h2>
    <div class="card"><div style="display:flex;align-items:flex-end;gap:8px;height:110px">
      ${last7.map(x => `<div style="flex:1;text-align:center"><div title="${x.xp} XP" style="height:${Math.max(4, (x.xp / maxXp) * 80)}px;background:${x.xp >= goal ? 'var(--accent)' : 'var(--border)'};border-radius:6px"></div><div class="small muted">${x.label}</div></div>`).join('')}
    </div></div>`;
}
