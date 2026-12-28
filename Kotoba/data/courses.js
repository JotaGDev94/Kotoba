// Registro de idiomas y niveles. Para añadir un nivel o idioma, se añade aquí su contenido.
import { UNITS_A } from './ja/units-a.js';
import { UNITS_B } from './ja/units-b.js';
import { UNITS_C } from './ja/units-c.js';
import { UNITS_D } from './ja/units-d.js';
import { UNITS_N4_A } from './ja/units-n4-a.js';
import { UNITS_N4_B } from './ja/units-n4-b.js';
import { UNITS_N4_C } from './ja/units-n4-c.js';
import { UNITS_N4_D } from './ja/units-n4-d.js';
import { UNITS_N3_A } from './ja/units-n3-a.js';
import { UNITS_N3_B } from './ja/units-n3-b.js';
import { UNITS_N3_C } from './ja/units-n3-c.js';
import { UNITS_N3_D } from './ja/units-n3-d.js';
import { UNITS_N3_E } from './ja/units-n3-e.js';
import { UNITS_N3_F } from './ja/units-n3-f.js';
import { UNITS_N3_G } from './ja/units-n3-g.js';
import { UNITS_N3_H } from './ja/units-n3-h.js';
import { UNITS_N3_I } from './ja/units-n3-i.js';
import { UNITS_N3_J } from './ja/units-n3-j.js';
import { UNITS_N2_A } from './ja/units-n2-a.js';
import { UNITS_N2_B } from './ja/units-n2-b.js';
import { UNITS_N2_C } from './ja/units-n2-c.js';
import { UNITS_N2_D } from './ja/units-n2-d.js';
import { UNITS_N2_E } from './ja/units-n2-e.js';
import { UNITS_N2_F } from './ja/units-n2-f.js';
import { UNITS_N2_G } from './ja/units-n2-g.js';
import { UNITS_N2_H } from './ja/units-n2-h.js';
import { UNITS_N2_I } from './ja/units-n2-i.js';
import { UNITS_N2_J } from './ja/units-n2-j.js';
import { UNITS_N2_K } from './ja/units-n2-k.js';
import { UNITS_N2_L } from './ja/units-n2-l.js';
import { UNITS_N1_A } from './ja/units-n1-a.js';
import { UNITS_N1_B } from './ja/units-n1-b.js';
import { UNITS_N1_C } from './ja/units-n1-c.js';
import { UNITS_N1_D } from './ja/units-n1-d.js';
import { UNITS_N1_E } from './ja/units-n1-e.js';
import { UNITS_N1_F } from './ja/units-n1-f.js';
import { UNITS_N1_G } from './ja/units-n1-g.js';
import { UNITS_N1_H } from './ja/units-n1-h.js';
import { UNITS_N1_I } from './ja/units-n1-i.js';
import { UNITS_N1_J } from './ja/units-n1-j.js';
import { UNITS_N1_K } from './ja/units-n1-k.js';
import { UNITS_N1_L } from './ja/units-n1-l.js';
import { EN_A1_A } from './en/units-a1-a.js';
import { EN_A1_B } from './en/units-a1-b.js';
import { EN_A1_C } from './en/units-a1-c.js';
import { EN_A1_D } from './en/units-a1-d.js';
import { EN_A2_A } from './en/units-a2-a.js';
import { EN_A2_B } from './en/units-a2-b.js';
import { EN_A2_C } from './en/units-a2-c.js';
import { EN_A2_D } from './en/units-a2-d.js';
import { EN_B1_A } from './en/units-b1-a.js';
import { EN_B1_B } from './en/units-b1-b.js';
import { EN_B1_C } from './en/units-b1-c.js';
import { EN_B1_D } from './en/units-b1-d.js';
import { EN_B1_E } from './en/units-b1-e.js';
import { EN_B2_A } from './en/units-b2-a.js';
import { EN_B2_B } from './en/units-b2-b.js';
import { EN_B2_C } from './en/units-b2-c.js';
import { EN_B2_D } from './en/units-b2-d.js';
import { EN_B2_E } from './en/units-b2-e.js';
import { EN_C1_A } from './en/units-c1-a.js';
import { EN_C1_B } from './en/units-c1-b.js';
import { EN_C1_C } from './en/units-c1-c.js';
import { EN_C1_D } from './en/units-c1-d.js';
import { EN_C1_E } from './en/units-c1-e.js';
import { FR_A1_A } from './fr/units-a1-a.js';
import { FR_A1_B } from './fr/units-a1-b.js';
import { FR_A1_C } from './fr/units-a1-c.js';
import { FR_A1_D } from './fr/units-a1-d.js';
import { FR_A2_A } from './fr/units-a2-a.js';
import { FR_A2_B } from './fr/units-a2-b.js';
import { FR_A2_C } from './fr/units-a2-c.js';
import { FR_A2_D } from './fr/units-a2-d.js';
import { FR_B1_A } from './fr/units-b1-a.js';
import { FR_B1_B } from './fr/units-b1-b.js';
import { FR_B1_C } from './fr/units-b1-c.js';
import { FR_B1_D } from './fr/units-b1-d.js';
import { FR_B1_E } from './fr/units-b1-e.js';

export const COURSES = {
  ja: {
    id: 'ja', name: 'Japonés', native: '日本語', flag: '🇯🇵', exam: 'JLPT',
    levels: [
      { id: 'A1', exam: 'N5', title: 'Principiante', available: true, units: [...UNITS_A, ...UNITS_B, ...UNITS_C, ...UNITS_D] },
      { id: 'A2', exam: 'N4', title: 'Elemental', available: true, units: [...UNITS_N4_A, ...UNITS_N4_B, ...UNITS_N4_C, ...UNITS_N4_D] },
      { id: 'B1', exam: 'N3', title: 'Intermedio', available: true, units: [
        ...UNITS_N3_A, ...UNITS_N3_B, ...UNITS_N3_C, ...UNITS_N3_D, ...UNITS_N3_E,
        ...UNITS_N3_F, ...UNITS_N3_G, ...UNITS_N3_H, ...UNITS_N3_I, ...UNITS_N3_J,
      ] },
      { id: 'B2', exam: 'N2', title: 'Intermedio alto', available: true, units: [
        ...UNITS_N2_A, ...UNITS_N2_B, ...UNITS_N2_C, ...UNITS_N2_D, ...UNITS_N2_E, ...UNITS_N2_F,
        ...UNITS_N2_G, ...UNITS_N2_H, ...UNITS_N2_I, ...UNITS_N2_J, ...UNITS_N2_K, ...UNITS_N2_L,
      ] },
      { id: 'C1', exam: 'N1', title: 'Avanzado', available: true, units: [
        ...UNITS_N1_A, ...UNITS_N1_B, ...UNITS_N1_C, ...UNITS_N1_D, ...UNITS_N1_E, ...UNITS_N1_F,
        ...UNITS_N1_G, ...UNITS_N1_H, ...UNITS_N1_I, ...UNITS_N1_J, ...UNITS_N1_K, ...UNITS_N1_L,
      ] },
    ],
  },
  en: {
    id: 'en', name: 'Inglés', native: 'English', flag: '🇬🇧', exam: 'Cambridge',
    levels: [
      { id: 'A1', exam: 'A1', title: 'Principiante', available: true, units: [...EN_A1_A, ...EN_A1_B, ...EN_A1_C, ...EN_A1_D] },
      { id: 'A2', exam: 'A2 Key', title: 'Elemental', available: true, units: [...EN_A2_A, ...EN_A2_B, ...EN_A2_C, ...EN_A2_D] },
      { id: 'B1', exam: 'B1 Preliminary', title: 'Intermedio', available: true, units: [...EN_B1_A, ...EN_B1_B, ...EN_B1_C, ...EN_B1_D, ...EN_B1_E] },
      { id: 'B2', exam: 'B2 First', title: 'Intermedio alto', available: true, units: [...EN_B2_A, ...EN_B2_B, ...EN_B2_C, ...EN_B2_D, ...EN_B2_E] },
      { id: 'C1', exam: 'C1 Advanced', title: 'Avanzado', available: true, units: [...EN_C1_A, ...EN_C1_B, ...EN_C1_C, ...EN_C1_D, ...EN_C1_E] },
    ],
  },
  fr: {
    id: 'fr', name: 'Francés', native: 'Français', flag: '🇫🇷', exam: '',
    levels: [
      { id: 'A1', exam: 'DELF', title: 'Principiante', available: true, units: [...FR_A1_A, ...FR_A1_B, ...FR_A1_C, ...FR_A1_D] },
      { id: 'A2', exam: 'DELF', title: 'Elemental', available: true, units: [...FR_A2_A, ...FR_A2_B, ...FR_A2_C, ...FR_A2_D] },
      { id: 'B1', exam: 'DELF', title: 'Intermedio', available: true, units: [...FR_B1_A, ...FR_B1_B, ...FR_B1_C, ...FR_B1_D, ...FR_B1_E] },
      { id: 'B2', exam: 'DELF', title: 'Intermedio alto', available: false, units: [] },
      { id: 'C1', exam: 'DALF', title: 'Avanzado', available: false, units: [] },
    ],
  },
};

// Índices para buscar rápidamente vocabulario y frases por id.
export const INDEX = { vocab: {}, sentences: {}, units: {} };

// Idiomas que separan las palabras con espacios (al unir piezas de una frase).
export const SPACED = { en: true, fr: true };
/** Une piezas. En francés, lo que acaba en apóstrofo va pegado a lo siguiente (l’ + ami). */
export const joinTokens = (lang, parts) => lang === 'fr' ? parts.join(' ').replace(/’ /g, '’') : SPACED[lang] ? parts.join(' ') : parts.join('');

for (const [lang, course] of Object.entries(COURSES)) {
  for (const level of course.levels) {
    for (const u of level.units) {
      u.lang = lang; u.level = level.id;
      // En inglés y francés los textos van en el campo `en` o `fr`; el motor usa `jp` como “texto en el idioma estudiado”.
      if (lang !== 'ja') {
        u.jp ??= u[lang] || '';
        u.grammar.forEach(g => g.examples.forEach(ex => { ex.jp ??= ex[lang]; }));
        u.sentences.forEach(s => { s.jp ??= s[lang]; });
      }
      INDEX.units[`${lang}:${u.id}`] = u;
      u.vocab.forEach((v, i) => { v.id = `${lang}:v:${u.id}:${i}`; v.unit = u.id; INDEX.vocab[v.id] = v; });
      u.sentences.forEach((s, i) => {
        s.id = `${lang}:s:${u.id}:${i}`; s.unit = u.id;
        // «*palabra» se puede preguntar; «*palabra~a~b~c» trae además sus propias opciones falsas (w).
        s.tokens = s.jp.split('|').map(x => {
          if (!x.startsWith('*')) return { t: x, p: false };
          const [t, ...w] = x.slice(1).split('~');
          return w.length ? { t, p: true, w } : { t, p: true };
        });
        s.full = joinTokens(lang, s.tokens.map(x => x.t));
        INDEX.sentences[s.id] = s;
      });
    }
  }
}

export function course(lang) { return COURSES[lang]; }
export function allUnits(lang) { return COURSES[lang].levels.flatMap(l => l.units); }
export function allVocab(lang) { return allUnits(lang).flatMap(u => u.vocab); }
export function allSentences(lang) { return allUnits(lang).flatMap(u => u.sentences); }

/** Divide una unidad en lecciones cortas (estilo app): vocabulario por bloques, gramática, diálogo y control. */
export function lessonsOf(unit) {
  const out = [];
  const chunk = 7;
  for (let i = 0; i < unit.vocab.length; i += chunk) {
    out.push({ key: `v${i / chunk}`, type: 'vocab', title: `Vocabulario ${i / chunk + 1}`, vocab: unit.vocab.slice(i, i + chunk) });
  }
  unit.grammar.forEach((g, i) => out.push({ key: `g${i}`, type: 'grammar', title: g.title, grammar: g }));
  out.push({ key: 'dlg', type: 'dialogue', title: 'Diálogo: ' + unit.dialogue.title });
  out.push({ key: 'test', type: 'test', title: 'Control de la unidad' });
  return out;
}
