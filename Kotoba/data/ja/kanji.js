// Kanji de todos los niveles disponibles. Para añadir un nivel: crear kanji-nX.js
// (KANJI_GROUPS + LOOKALIKE), su archivo de trazos, y registrarlo aquí.
import * as N5 from './kanji-n5.js';
import * as N4 from './kanji-n4.js';
import * as N3 from './kanji-n3.js';
import * as N2 from './kanji-n2.js';
import * as N1 from './kanji-n1.js';

export const KANJI_LEVELS = [
  { id: 'n5', exam: 'N5', cefr: 'A1', groups: N5.KANJI_GROUPS },
  { id: 'n4', exam: 'N4', cefr: 'A2', groups: N4.KANJI_GROUPS },
  { id: 'n3', exam: 'N3', cefr: 'B1', groups: N3.KANJI_GROUPS },
  { id: 'n2', exam: 'N2', cefr: 'B2', groups: N2.KANJI_GROUPS },
  { id: 'n1', exam: 'N1', cefr: 'C1', groups: N1.KANJI_GROUPS },
];

export const ALL_GROUPS = KANJI_LEVELS.flatMap(L => L.groups.map(g => ({ ...g, level: L.id })));
export const ALL_KANJI = KANJI_LEVELS.flatMap(L => L.groups.flatMap(g => g.kanji.map(x => ({ ...x, group: g.id, level: L.id }))));
export const KANJI_INDEX = Object.fromEntries(ALL_KANJI.map(x => [x.k, x]));
export const LOOKALIKE = { ...N5.LOOKALIKE, ...N4.LOOKALIKE, ...N3.LOOKALIKE, ...N2.LOOKALIKE, ...N1.LOOKALIKE };

export const levelInfo = id => KANJI_LEVELS.find(L => L.id === id) || KANJI_LEVELS[0];
export const kanjiOfLevel = id => ALL_KANJI.filter(x => x.level === id);
export const groupsOfLevel = id => ALL_GROUPS.filter(g => g.level === id);
/** Kanji de ese nivel y de los anteriores (N4 incluye los del N5). */
export function kanjiUpTo(id) {
  const i = KANJI_LEVELS.findIndex(L => L.id === id);
  const ids = new Set(KANJI_LEVELS.slice(0, i + 1).map(L => L.id));
  return ALL_KANJI.filter(x => ids.has(x.level));
}
