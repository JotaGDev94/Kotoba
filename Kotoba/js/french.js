// Reglas propias del francés para los ejercicios: opciones falsas, artículos al escribir y comparación de voz.
import { normEn, sample, shuffle } from './util.js';

// ---------- Opciones falsas para las palabras gramaticales ----------
// Para cada palabra marcada con * en las frases: opciones que en esas frases nunca son correctas.
const WRONGS = {
  // être, avoir, aller, faire
  suis: ['es', 'est', 'sommes'], es: ['est', 'suis', 'êtes'], est: ['es', 'sont', 'êtes'], sommes: ['sont', 'êtes', 'est'], 'êtes': ['es', 'est', 'sont'], sont: ['est', 'sommes', 'êtes'],
  ai: ['as', 'a', 'avons'], as: ['a', 'ai', 'avez'], a: ['as', 'est', 'ont'], avons: ['avez', 'ont', 'sommes'], avez: ['avons', 'as', 'ont'], ont: ['sont', 'a', 'avons'],
  vais: ['va', 'vas', 'allons'], vas: ['va', 'vais', 'allez'], va: ['vas', 'vais', 'vont'], allons: ['allez', 'vont', 'vais'],
  faites: ['faisons', 'fait', 'font'], fait: ['fais', 'font', 'a'],
  // savoir, pouvoir, vouloir, devoir
  sais: ['sait', 'savez', 'savent'], savez: ['sais', 'savent', 'sait'], peux: ['peut', 'pouvez', 'peuvent'], peut: ['peux', 'pouvez', 'peuvent'], pouvez: ['peux', 'peut', 'peuvent'],
  veux: ['veut', 'veulent', 'voulez'], veulent: ['veut', 'veux', 'voulez'], dois: ['doit', 'devez', 'doivent'], devez: ['dois', 'doit', 'doivent'],
  // Artículos y contracciones
  un: ['une', 'des', 'la'], une: ['un', 'des', 'le'], des: ['un', 'une', 'du'], le: ['la', 'les', 'au'], la: ['le', "l'", 'les'], "l'": ['le', 'la', 'les'], les: ['le', 'la', "l'"],
  du: ['de la', 'des', 'au'], 'de la': ['du', 'des', 'à la'], "de l'": ['du', 'de la', 'des'], au: ['à la', 'en', 'aux'], 'à la': ['au', "à l'", 'aux'], aux: ['au', 'à la', 'à les'],
  // Posesivos, demostrativos y pronombres
  mon: ['ma', 'mes', 'moi'], ma: ['mon', 'mes', 'moi'], tes: ['ton', 'ta', 'toi'], ce: ['cette', 'cet', 'ces'], cette: ['ce', 'cet', 'ces'], ces: ['ce', 'cet', 'cette'],
  me: ['te', 'se', 'moi'], te: ['me', 'se', 'toi'], se: ['me', 'te', 'lui'], vous: ['me', 'se', 'les'], nous: ['on', 'notre', 'nos'],
  // Preposiciones
  'à': ['au', 'aux', 'chez'], en: ['à', 'au', 'dans'], de: ['du', 'des', 'en'], "d'": ['de', 'du', 'à'], dans: ['sur', 'en', 'entre'], chez: ['à', 'dans', 'en'], pour: ['par', 'en', 'dans'], par: ['pour', 'dans', 'chez'],
  avec: ['chez', 'sous', 'entre'], sans: ['pas', 'non', 'chez'], sur: ['sous', 'dans', 'derrière'], sous: ['sur', 'dans', 'devant'], 'derrière': ['devant', 'sur', 'entre'], 'après': ['avant', 'pendant', 'chez'],
  ton: ['ta', 'tes', 'toi'],
  // Negación, cantidad y preguntas
  ne: ["n'", 'pas', 'non'], "n'": ['ne', 'pas', 'non'], pas: ['ne', 'non', 'personne'], jamais: ['toujours', 'souvent', 'parfois'], rien: ['non', 'ne', "quelqu'un"],
  beaucoup: ['très', 'tout', 'beaucoup de'], 'beaucoup de': ['très', 'beaucoup', 'beaucoup des'], 'il y a': ['il est', 'ils sont', 'il fait'], 'parce que': ['pourquoi', 'à cause de', 'pour'],
  quel: ['quelle', 'que', 'quoi'], quelle: ['quel', 'que', 'quoi'], combien: ['comment', 'quel', 'quand'], 'où': ['que', 'qui', 'quel'],
  'est-ce que': ["qu'est-ce que", 'où', 'qui'], "qu'est-ce que": ['est-ce que', 'qui', 'quel'],
};
/** Opciones falsas de una palabra gramatical (o null si no está en la tabla). */
export function frWrongs(correct) {
  // Al final de la frase la palabra lleva su signo («combien ?»): las opciones falsas también.
  const [, word, end] = correct.match(/^(.*?)([\s.,?!…]*)$/);
  if (end) return frWrongs(word)?.map(w => w + end) || null;
  const low = correct.toLowerCase().replace(/’/g, "'");
  const cap = correct[0] !== correct[0].toLowerCase();
  const list = WRONGS[low];
  return list ? sample(list, 3).map(w => w.replace(/'/g, '’')).map(w => cap ? w[0].toUpperCase() + w.slice(1) : w) : null;
}

/** Hasta dos formas “trampa” para las transformaciones (français → française): terminaciones mal puestas. */
export function frVariants(phrase) {
  const words = phrase.trim().split(' ');
  // Imperativos («Tournez à gauche.»): lo que cambia es el verbo, que va delante.
  if (/\.$/.test(phrase)) return [[words[0].replace(/(ez|e)$/, 'es'), ...words.slice(1)].join(' ')];
  const w = words.at(-1), head = words.slice(0, -1);
  // «je parle», «que je prenne», «qu’il aille»
  const verb = /^(que )?(je|tu|il|elle|nous|vous|ils|elles)$|^qu’(il|elle)s?$/i.test(head.join(' '));
  const noun = /^(le|la|l’\S+)$/.test(head[0] || w) && w.match(/(ure|ment|tion|age)$/)?.[0];
  const forms = noun ? sample(['ure', 'ment', 'tion', 'age'].filter(x => x !== noun), 2).map(x => w.slice(0, -noun.length) + x)
    : head[0] === 'en' && /ant$/.test(w) ? [w.replace(/ant$/, 'er'), w.replace(/ant$/, 'ent')]
    : /amment$/.test(w) ? [w.replace(/amment$/, 'ament'), w.replace(/amment$/, 'antement')]
    : /emment$/.test(w) ? [w.replace(/emment$/, 'ement'), w.replace(/emment$/, 'entement')]
    : /ement$/.test(w) ? [w.replace(/ement$/, 'ment'), w.replace(/ement$/, 'emment')]
    : /iment$/.test(w) ? [w.replace(/ment$/, 'ement'), w.replace(/ment$/, 'mment')]
    : !verb && /é$/.test(w) ? [w.slice(0, -1) + 'er', w + 's']
    : verb && /rai$/.test(w) ? [w.slice(0, -1), w.slice(0, -1) + 's']
    : verb && /ra$/.test(w) ? [w + 's', w + 'i']
    : verb
    ? /ez$/.test(w) ? [w.slice(0, -1) + 'r', w.slice(0, -2) + 'és'] : /ent$/.test(w) ? [w.slice(0, -2), w.slice(0, -3) + 'es'] : /ons$/.test(w) ? [w.slice(0, -1), w.slice(0, -1) + 't']
      : /s$/.test(w) ? [w.slice(0, -1), w.slice(0, -1) + 't'] : /e$/.test(w) ? [w + 's', w + 'nt'] : [w + 's', w + 'e']
    : /([ln])\1e$/.test(w) ? [w.slice(0, -2) + 'e', w.slice(0, -2)] : /s$/.test(w) ? [w.slice(0, -1)] : /e$/.test(w) ? [w.slice(0, -1), w + 's'] : [w + 's', w + 't'];
  return shuffle(forms.map(f => [...head, f].join(' ')));
}

// ---------- Escribir una palabra ----------
const ART = /^(?:(le|la|les|un|une|des) |(l)')(?=\S)/;
/** ¿Se le pide el artículo? (no a «lundi», «monsieur»…) */
export const frHasArticle = v => v.t === 'n' && ART.test(normEn(v.w));
/** Formas aceptadas: con su artículo, con el indefinido del mismo género o sin artículo. */
export function frForms(v) {
  const w = normEn(v.w), m = w.match(ART);
  if (!m || v.t !== 'n') return new Set(v.t === 'n' ? [w, `le ${w}`] : [w]);
  const bare = w.replace(ART, ''), art = m[1] || "l'";
  const indef = art === 'le' ? 'un' : art === 'la' ? 'une' : art === 'les' ? 'des' : /^Fem/.test(v.note || '') ? 'une' : 'un';
  return new Set([w, bare, `${indef} ${bare}`]);
}
/** Aviso que acompaña a la corrección: género equivocado o acentos que faltan. */
export function frTypeNote(v, typed, ok) {
  const a = normEn(typed), w = normEn(v.w);
  if (!ok) return v.t === 'n' && ART.test(a) && a.replace(ART, '') === w.replace(ART, '') ? `La palabra está bien, pero el artículo no: es «${v.w}».` : undefined;
  const strict = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/[^\p{L}' ]+/gu, ' ').replace(/^(le|la|les|un|une|des) |^l'/, '').trim();
  return strict(typed) !== strict(v.w) ? `Se escribe «${v.w}»: fíjate en los acentos.` : undefined;
}

// ---------- Números ----------
const UNITS = ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze', 'treize', 'quatorze', 'quinze', 'seize', 'dix-sept', 'dix-huit', 'dix-neuf'];
const TENS = ['', '', 'vingt', 'trente', 'quarante', 'cinquante', 'soixante'];
/** 75 → «soixante-quinze» (0 a 9999). */
export function frNumber(n) {
  if (n < 20) return UNITS[n];
  if (n < 80) {
    const t = n >= 60 ? 6 : Math.floor(n / 10), r = n - t * 10;
    return TENS[t] + (r === 0 ? '' : r === 1 || r === 11 ? ` et ${UNITS[r]}` : `-${UNITS[r]}`);
  }
  if (n < 100) return n === 80 ? 'quatre-vingts' : `quatre-vingt-${UNITS[n - 80]}`;
  if (n < 1000) { const c = Math.floor(n / 100), r = n % 100; return `${c > 1 ? UNITS[c] + ' ' : ''}cent${r ? ' ' + frNumber(r) : c > 1 ? 's' : ''}`; }
  if (n < 10000) { const m = Math.floor(n / 1000), r = n % 1000; return `${m > 1 ? UNITS[m] + ' ' : ''}mille${r ? ' ' + frNumber(r) : ''}`; }
  return String(n);
}

// ---------- Comparar lo dicho o lo escrito ----------
/** «J’ai 75 ans.» → ['j','ai','soixante','quinze','ans']: cifras en letra, sin acentos ni elisiones. */
export function frWords(s) {
  const t = String(s)
    .replace(/(\d+)\s?(?:h|heures?|:)\s?(\d\d)?(?!\d)/gi, (_, h, m) => ` ${+h === 1 ? 'une heure' : `${h} heures`} ${m && +m ? (+h <= 12 && { 30: 'et demie', 15: 'et quart' }[+m]) || +m : ''} `)
    .replace(/(\d+)[,.](\d\d)\s?(?:€|euros?)/gi, '$1 euros $2').replace(/(\d)\s?€/g, '$1 euros')
    .replace(/\d+/g, d => frNumber(+d));
  return normEn(t).split(/[' ]/).filter(Boolean);
}
// Palabras que suenan igual: el reconocedor puede escribir cualquiera de ellas.
const HOMOPHONES = ['sans sang cent cents sent', 'vent vend vends vents', 'temps tant tend', 'ton thon', 'pain pin pains', 'vin vingt vint vins', 'vu vue vues', 'bout boue bouts', 'lu lue lus', 'su sue', 'nu nue nus',
  'son sont', 'mon mont', 'mer mere maire', 'on ont', 'vert verre vers', 'cours court', 'bois boit', 'vois voit voix', 'viens vient', 'champ chant chants champs', 'gens jean', 'dis dit', 'faim fin', 'ca sa',
  'mes mais', 'quel quelle quels quelles', 'travail travaille', 'peux peut', 'veux veut', 'sais sait', 'dois doit', 'fais fait', 'pars part', 'dors dort', 'prends prend', 'attends attend', 'ces ses', 'pull', 'loup loups', 'cage cages', 'pleine plaine', 'vol vole',
  'chou choux', 'joie joies', 'manche manches', 'feu feux', 'jeu jeux', 'choix', 'sac sacs', 'neuf neufs', 'avril avrils', 'demi demie'];
const SAME = new Map(HOMOPHONES.flatMap(g => g.split(' ').map((w, _, all) => [w, all[0]])));
/** Como frWords(), pero igualando lo que no se distingue al oído (parler = parlé = parlez, livre = livres). */
export function frSounds(s) {
  return frWords(s).map(w => SAME.get(w)
    || (w.length > 3 ? w.replace(/(?:ees?|er|ez|es)$/, 'e').replace(/[sx]$/, '').replace(/ent$/, 'e') : w));
}
