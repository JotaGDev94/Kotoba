// Diccionario: todas las palabras del curso con buscador (español, kana, kanji o romaji) y filtros.
import { state } from '../store.js';
import { allUnits } from '../../data/courses.js';
import { ruby, plain, reading, esc, normEs, normEn, toHiragana, romajiToKana } from '../util.js';
import { sayBtn } from '../exercises.js';
import { dueLabel } from '../srs.js';
import { KANJI_INDEX } from '../../data/ja/kanji.js';

const kanjiHref = k => `#/kanji/${encodeURIComponent(k)}`;
/** Kanji de la palabra que tienen ficha, sin repetir. */
const kanjiOf = w => [...new Set([...plain(w)].filter(c => KANJI_INDEX[c]))];
const kanjiChip = k => `<a class="badge" style="text-decoration:none" href="${kanjiHref(k)}" title="Ver la ficha del kanji"><span class="jp" style="font-size:1rem">${k}</span> ${esc(KANJI_INDEX[k].es.split(' / ')[0])}</a>`;

const TYPES = { n: 'sustantivo', v: 'verbo', 'adj-i': 'adj. い', 'adj-na': 'adj. な', adv: 'adverbio', exp: 'expresión', pron: 'pronombre', num: 'número', adj: 'demostrativo', prep: 'preposición', det: 'determinante', conj: 'conjunción', pv: 'phrasal verb' };

function status(v) {
  const c = state.cards[v.id];
  if (!c) return { cls: 'gray', label: 'Nueva', key: 'new' };
  if (c.state === 'review' && c.s >= 21) return { cls: 'ok', label: 'Consolidada', key: 'mature' };
  return { cls: '', label: `Aprendiendo · repaso ${dueLabel(c)}`, key: 'learning' };
}

export function renderDictionary() {
  const lang = state.settings.lang;
  const ja = lang === 'ja';
  const units = allUnits(lang);
  const rows = units.flatMap(u => u.vocab.map(v => ({
    v, u,
    es: normEs(v.es),
    kana: ja ? toHiragana(reading(v.w)).replace(/[〜~]/g, '') : normEn(`${v.w} ${v.us || ''}`),
    kanji: ja ? plain(v.w) : normEn(v.w),
  })));
  let saved = {};
  try { saved = JSON.parse(sessionStorage.getItem('kotoba:dict') || '{}'); } catch { /* sin almacenamiento */ }

  const el = document.getElementById('app');
  el.innerHTML = `
    <a href="#/curso" class="small">← Curso</a>
    <h1>📖 Diccionario</h1>
    <p class="muted small">${rows.length} palabras del curso. ${ja ? 'Busca en español, en kana, en kanji o en romaji.' : 'Busca en español o en inglés.'}</p>
    <input class="text" id="q" type="search" placeholder="${ja ? 'Ej.: comer, たべる, 食, taberu…' : 'Ej.: comer, eat, breakfast…'}" autocomplete="off" value="${esc(saved.q || '')}">
    <div class="grid grid-2" style="margin:10px 0">
      <select id="unit"><option value="">Todas las unidades</option>${units.map(u => `<option value="${u.id}">${u.icon} ${esc(u.title)}</option>`).join('')}</select>
      <select id="st"><option value="">Todas</option><option value="new">Nuevas (sin estudiar)</option><option value="learning">Aprendiendo</option><option value="mature">Consolidadas</option></select>
    </div>
    <div class="small muted" id="count"></div>
    <div class="vocab-list" id="list" style="margin-top:8px"></div>`;
  const q = el.querySelector('#q'), unitSel = el.querySelector('#unit'), stSel = el.querySelector('#st');
  unitSel.value = saved.unit || '';
  stSel.value = saved.st || '';

  function draw() {
    const raw = q.value.trim();
    const esQ = normEs(raw);
    const jaQ = ja ? toHiragana(/^[a-z' -]+$/i.test(raw) ? romajiToKana(raw) : raw) : normEn(raw);
    const res = rows.filter(r =>
      (!unitSel.value || r.u.id === unitSel.value) &&
      (!stSel.value || status(r.v).key === stSel.value) &&
      (!raw || r.es.includes(esQ) || r.kana.includes(jaQ) || r.kanji.includes(raw)));
    try { sessionStorage.setItem('kotoba:dict', JSON.stringify({ q: raw, unit: unitSel.value, st: stSel.value })); } catch { /* sin almacenamiento */ }
    el.querySelector('#count').textContent = `${res.length} resultado${res.length === 1 ? '' : 's'}`;
    // Si se busca un kanji con ficha, se muestra primero un acceso a ella.
    const searchedK = ja ? [...new Set([...raw].filter(c => KANJI_INDEX[c]))].slice(0, 3) : [];
    el.querySelector('#list').innerHTML = searchedK.map(k => { const x = KANJI_INDEX[k]; return `<a class="card unit" href="${kanjiHref(k)}" style="margin:0">
        <div class="num jp" style="font-size:1.6rem">${k}</div>
        <div style="flex:1"><div class="title">Ficha del kanji ${k}: ${esc(x.es)}</div>
        <div class="small muted jp">${esc(x.on.join('、'))}${x.on.length && x.kun.length ? ' / ' : ''}${esc(x.kun.map(r => r.replace('.', '')).join('、'))} · trazos y práctica a mano</div></div></a>`; }).join('')
      + res.slice(0, 300).map(({ v, u }) => {
      const s = status(v);
      return `<div class="vocab-item" style="align-items:flex-start">
        ${sayBtn(v.w)}
        <div style="flex:1;min-width:0">
          <div class="row" style="gap:8px"><span class="jp" style="font-size:1.3rem">${ruby(v.w)}</span>${/[一-鿿]/.test(v.w) ? `<span class="small muted jp">${esc(reading(v.w))}</span>` : ''}${v.ipa ? `<span class="small muted ipa">${esc(v.ipa)}</span>` : ''}</div>
          ${v.us ? `<div class="small muted">🇺🇸 EE. UU.: <b>${esc(v.us)}</b></div>` : ''}
          <div>${esc(v.es)}</div>
          ${v.note ? `<div class="small muted">${esc(v.note)}</div>` : ''}
          <div class="row small" style="gap:6px;margin-top:4px">
            <span class="badge gray">${(!ja && v.t === 'adj') ? 'adjetivo' : TYPES[v.t] || v.t}</span>
            <a class="badge gray" style="text-decoration:none" href="#/unidad/${u.id}">${u.icon} ${esc(u.title)}</a>
            <span class="badge ${s.cls}">${esc(s.label)}</span>
          </div>
          ${kanjiOf(v.w).length ? `<div class="row small" style="gap:6px;margin-top:4px">${kanjiOf(v.w).map(kanjiChip).join('')}</div>` : ''}
        </div>
      </div>`;
    }).join('') + (res.length > 300 ? '<p class="small muted">Mostrando 300. Afina la búsqueda para ver más.</p>' : '')
      + (!res.length ? '<p class="muted">No hay palabras que coincidan.</p>' : '');
  }
  q.addEventListener('input', draw);
  unitSel.addEventListener('change', draw);
  stSel.addEventListener('change', draw);
  draw();
}
