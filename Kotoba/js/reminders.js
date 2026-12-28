// Recordatorio diario. Sin servidor no hay notificaciones push, así que:
//  · Mientras la app está abierta (o instalada y en segundo plano), se programa un aviso a la hora elegida.
//  · Al abrir la app, si no has practicado hoy, se muestra un aviso en Inicio.
import { state, today } from './store.js';
import { langInfo } from './langs.js';

let timer = null;

export function setupReminders() {
  clearTimeout(timer);
  const s = state.settings;
  if (!s.reminders) return;
  const [hh, mm] = s.reminderTime.split(':').map(Number);
  const now = new Date();
  const at = new Date(now); at.setHours(hh, mm, 0, 0);
  if (at <= now) at.setDate(at.getDate() + 1);
  timer = setTimeout(async () => {
    if (today().xp === 0) await notify(`¡Hora de practicar! ${langInfo().self}`, 'Una lección corta o un repaso mantiene tu racha.');
    setupReminders();
  }, at - now);
}

async function notify(title, body) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    const reg = await navigator.serviceWorker?.getRegistration();
    if (reg) reg.showNotification(title, { body, icon: 'icons/icon.svg', tag: 'daily' });
    else new Notification(title, { body, icon: 'icons/icon.svg' });
  } catch { /* algunos navegadores no permiten notificaciones aquí */ }
}
