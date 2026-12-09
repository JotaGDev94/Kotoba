import { state } from './store.js';

export function applyTheme() {
  const t = state.settings.theme;
  if (t === 'auto') document.documentElement.removeAttribute('data-theme');
  else document.documentElement.setAttribute('data-theme', t);
  document.body.classList.toggle('no-furigana', !state.settings.furigana);
}
