// Utilidades generales: furigana, mezclas, conversor romaji→kana, toasts.

const KANJI_RUN = /([㐀-䶿一-鿿豈-﫿々〆ヶ]+)\[([^\]]+)\]/g;

export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

/** "学生[がくせい]です" → HTML con <ruby>. */
export function ruby(text) {
  return esc(text).replace(KANJI_RUN, (_, k, r) => `<ruby>${k}<rt>${r}</rt></ruby>`);
}
/** Igual que ruby() pero para HTML de confianza (explicaciones del temario): no escapa. */
export function rubyHtml(html) {
  return String(html ?? '').replace(KANJI_RUN, (_, k, r) => `<ruby>${k}<rt>${r}</rt></ruby>`);
}
/** Texto solo con kanji (sin lecturas): "学生です". */
export function plain(text) {
  return String(text ?? '').replace(KANJI_RUN, '$1');
}
/** Texto solo en kana (lecturas): "がくせいです". Útil para TTS y comparar respuestas. */
export function reading(text) {
  return String(text ?? '').replace(KANJI_RUN, '$2');
}
/** Normaliza una respuesta japonesa para compararla (sin espacios ni puntuación, katakana→hiragana). */
export function normJa(s) {
  return toHiragana(reading(s)).replace(/[\s　。、！？!?.,「」『』・〜~ー]/g, '');
}
/** Normaliza una respuesta en inglés o francés: minúsculas, sin acentos ni puntuación, apóstrofos rectos y espacios simples. */
export function normEn(s) {
  return String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe').replace(/æ/g, 'ae').replace(/[’‘`]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}
export function normEs(s) {
  return String(s ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[¿?¡!.,;:()"']/g, '').replace(/\s+/g, ' ').trim();
}
export function toHiragana(s) {
  return String(s).replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60));
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
export function sample(arr, n) { return shuffle(arr).slice(0, n); }
export function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
export function uniqBy(arr, fn) { const seen = new Set(); return arr.filter(x => { const k = fn(x); if (seen.has(k)) return false; seen.add(k); return true; }); }

export function todayKey(d = new Date()) {
  const z = n => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${z(d.getMonth() + 1)}-${z(d.getDate())}`;
}
export function daysBetween(a, b) {
  return Math.round((new Date(b + 'T00:00:00') - new Date(a + 'T00:00:00')) / 86400000);
}

let toastTimer;
export function toast(msg, ms = 2400) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

export function h(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

// ---------- Romaji → hiragana (para escribir sin teclado japonés) ----------
const R2K = {
  kya:'きゃ',kyu:'きゅ',kyo:'きょ',sha:'しゃ',shu:'しゅ',sho:'しょ',she:'しぇ',sya:'しゃ',syu:'しゅ',syo:'しょ',
  cha:'ちゃ',chu:'ちゅ',cho:'ちょ',che:'ちぇ',tya:'ちゃ',tyu:'ちゅ',tyo:'ちょ',nya:'にゃ',nyu:'にゅ',nyo:'にょ',
  hya:'ひゃ',hyu:'ひゅ',hyo:'ひょ',mya:'みゃ',myu:'みゅ',myo:'みょ',rya:'りゃ',ryu:'りゅ',ryo:'りょ',
  gya:'ぎゃ',gyu:'ぎゅ',gyo:'ぎょ',ja:'じゃ',ju:'じゅ',jo:'じょ',je:'じぇ',jya:'じゃ',jyu:'じゅ',jyo:'じょ',zya:'じゃ',zyu:'じゅ',zyo:'じょ',
  bya:'びゃ',byu:'びゅ',byo:'びょ',pya:'ぴゃ',pyu:'ぴゅ',pyo:'ぴょ',dya:'ぢゃ',dyu:'ぢゅ',dyo:'ぢょ',
  shi:'し',chi:'ち',tsu:'つ',fu:'ふ',ji:'じ',di:'ぢ',du:'づ',
  ka:'か',ki:'き',ku:'く',ke:'け',ko:'こ',sa:'さ',si:'し',su:'す',se:'せ',so:'そ',ta:'た',ti:'ち',tu:'つ',te:'て',to:'と',
  na:'な',ni:'に',nu:'ぬ',ne:'ね',no:'の',ha:'は',hi:'ひ',hu:'ふ',he:'へ',ho:'ほ',ma:'ま',mi:'み',mu:'む',me:'め',mo:'も',
  ya:'や',yu:'ゆ',yo:'よ',ra:'ら',ri:'り',ru:'る',re:'れ',ro:'ろ',wa:'わ',wo:'を',
  ga:'が',gi:'ぎ',gu:'ぐ',ge:'げ',go:'ご',za:'ざ',zi:'じ',zu:'ず',ze:'ぜ',zo:'ぞ',da:'だ',de:'で',do:'ど',
  ba:'ば',bi:'び',bu:'ぶ',be:'べ',bo:'ぼ',pa:'ぱ',pi:'ぴ',pu:'ぷ',pe:'ぺ',po:'ぽ',
  fa:'ふぁ',fi:'ふぃ',fe:'ふぇ',fo:'ふぉ',ti_:'てぃ',
  a:'あ',i:'い',u:'う',e:'え',o:'お',"nn":'ん',"n'":'ん',
  xa:'ぁ',xi:'ぃ',xu:'ぅ',xe:'ぇ',xo:'ぉ',xtu:'っ',xtsu:'っ',xya:'ゃ',xyu:'ゅ',xyo:'ょ',
  '-':'ー', ',':'、', '.':'。', '?':'？', '!':'！'
};
export function romajiToKana(input) {
  let s = String(input).toLowerCase();
  let out = '';
  let i = 0;
  while (i < s.length) {
    const c = s[i];
    // consonante doble → っ
    if (c === 'n' && s[i + 1] === 'n' && /[aiueoy]/.test(s[i + 2] || '')) { out += 'ん'; i++; continue; }
    if (i + 1 < s.length && c === s[i + 1] && /[bcdfghjkmpqrstvwxyz]/.test(c)) { out += 'っ'; i++; continue; }
    if (c === 't' && s[i + 1] === 'c' && s[i + 2] === 'h') { out += 'っ'; i++; continue; }
    // n antes de consonante (no y) o al final → ん
    if (c === 'n' && s[i + 1] !== undefined && !/[aiueoy n']/.test(s[i + 1])) { out += 'ん'; i++; continue; }
    let matched = false;
    for (let len = 4; len >= 1; len--) {
      const chunk = s.substr(i, len);
      if (R2K[chunk]) { out += R2K[chunk]; i += len; matched = true; break; }
    }
    if (!matched) {
      if (c === 'n' && i === s.length - 1) { out += 'ん'; i++; continue; }
      out += c; i++;
    }
  }
  return out;
}
/** Convierte en vivo un <input>: el texto latino se transforma a kana dejando la última sílaba incompleta. */
export function attachKanaInput(input) {
  input.addEventListener('input', e => {
    if (input.dataset.nokana || e.isComposing) return; // teclado japonés del sistema (IME) activo
    const v = input.value;
    // Convierte todo salvo un posible final incompleto (consonantes sueltas)
    const m = v.match(/^(.*?)([bcdfghjkmnpqrstvwxyz']*)$/i);
    let head = m[1], tail = m[2];
    if (/^n$/i.test(tail)) { /* esperar: puede ser na/ni... */ }
    const conv = romajiToKana(head) + tail;
    if (conv !== v) input.value = conv;
  });
  input.addEventListener('blur', () => { if (!input.dataset.nokana) input.value = romajiToKana(input.value); });
}
