// Hiragana y katakana organizados por filas (gojūon), con dakuten y combinaciones (yōon).
// Cada fila tiene 5 huecos para pintar la tabla; null = hueco vacío.

const H = [
  ['あ a','い i','う u','え e','お o'],
  ['か ka','き ki','く ku','け ke','こ ko'],
  ['さ sa','し shi','す su','せ se','そ so'],
  ['た ta','ち chi','つ tsu','て te','と to'],
  ['な na','に ni','ぬ nu','ね ne','の no'],
  ['は ha','ひ hi','ふ fu','へ he','ほ ho'],
  ['ま ma','み mi','む mu','め me','も mo'],
  ['や ya',null,'ゆ yu',null,'よ yo'],
  ['ら ra','り ri','る ru','れ re','ろ ro'],
  ['わ wa',null,null,null,'を wo'],
  ['ん n',null,null,null,null],
];
const H_DAKU = [
  ['が ga','ぎ gi','ぐ gu','げ ge','ご go'],
  ['ざ za','じ ji','ず zu','ぜ ze','ぞ zo'],
  ['だ da','ぢ ji','づ zu','で de','ど do'],
  ['ば ba','び bi','ぶ bu','べ be','ぼ bo'],
  ['ぱ pa','ぴ pi','ぷ pu','ぺ pe','ぽ po'],
];
const H_YOON = [
  ['きゃ kya','きゅ kyu','きょ kyo'],['しゃ sha','しゅ shu','しょ sho'],['ちゃ cha','ちゅ chu','ちょ cho'],
  ['にゃ nya','にゅ nyu','にょ nyo'],['ひゃ hya','ひゅ hyu','ひょ hyo'],['みゃ mya','みゅ myu','みょ myo'],
  ['りゃ rya','りゅ ryu','りょ ryo'],['ぎゃ gya','ぎゅ gyu','ぎょ gyo'],['じゃ ja','じゅ ju','じょ jo'],
  ['びゃ bya','びゅ byu','びょ byo'],['ぴゃ pya','ぴゅ pyu','ぴょ pyo'],
];

const toKata = s => s.replace(/[ぁ-ゖ]/g, c => String.fromCharCode(c.charCodeAt(0) + 0x60));
const mapRows = (rows, fn) => rows.map(r => r.map(c => c ? fn(c) : null));
const parse = s => { const [k, r] = s.split(' '); return { k, r }; };

function build(rows, kata = false) {
  return mapRows(rows, c => { const { k, r } = parse(c); return { k: kata ? toKata(k) : k, r }; });
}

export const KANA = {
  hiragana: {
    title: 'Hiragana', jp: 'ひらがな',
    intro: 'El silabario base del japonés. Se usa para partículas, terminaciones verbales y palabras sin kanji. Es lo primero que se aprende: con él ya puedes leer y escribir cualquier palabra.',
    groups: [
      { id: 'basic', title: 'Básicos', rows: build(H) },
      { id: 'daku', title: 'Con dakuten ゛ y handakuten ゜', rows: build(H_DAKU) },
      { id: 'yoon', title: 'Combinaciones (yōon)', rows: build(H_YOON) },
    ],
  },
  katakana: {
    title: 'Katakana', jp: 'カタカナ',
    intro: 'Mismos sonidos que el hiragana, pero se usa para palabras extranjeras (コーヒー, パン, テレビ), nombres extranjeros, onomatopeyas y para dar énfasis. Hay muchísimo katakana en menús, tiendas y carteles.',
    groups: [
      { id: 'basic', title: 'Básicos', rows: build(H, true) },
      { id: 'daku', title: 'Con dakuten ゛ y handakuten ゜', rows: build(H_DAKU, true) },
      { id: 'yoon', title: 'Combinaciones (yōon)', rows: build(H_YOON, true) },
    ],
    extra: [
      { k: 'ー', r: '(alarga la vocal)', note: 'コーヒー (kōhī): el guion alarga la vocal anterior.' },
      { k: 'ッ', r: '(pausa doble)', note: 'ベッド (beddo): la ッ pequeña duplica la consonante siguiente.' },
      { k: 'ファ', r: 'fa', note: 'Combinaciones para sonidos extranjeros: ファ fa, ティ ti, ディ di, ウィ wi, ヴ vu, チェ che, シェ she, ジェ je.' },
    ],
  },
  tips: [
    'Las vocales japonesas suenan casi como en español: a, i, u, e, o. ¡Ventaja enorme para hispanohablantes!',
    'La う (u) se pronuncia con los labios poco redondeados, y a menudo casi desaparece: です suena “des”, します suena “shimas”.',
    'Las vocales largas cambian el significado: おばさん (tía) ≠ おばあさん (abuela). En hiragana se alargan con あ/い/う: おかあさん, がっこう (gakkō).',
    'La っ pequeña marca una pausa breve que duplica la consonante: きって (kitte, sello) ≠ きて (kite, ven).',
    'La ん cambia de sonido según lo que sigue: antes de b/p/m suena como “m” (さんぽ → sampo).',
    'Las partículas は, へ y を se leen “wa”, “e” y “o” cuando funcionan como partículas.',
  ],
};

/** Lista plana de todos los kana de un silabario: [{ k, r, group }] */
export function flatKana(script) {
  const out = [];
  for (const g of KANA[script].groups) for (const row of g.rows) for (const c of row) if (c) out.push({ ...c, group: g.id });
  return out;
}
