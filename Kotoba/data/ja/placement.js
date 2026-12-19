// Gramática N5 para la prueba de nivel (el resto de niveles usa los bancos de los simulacros).
// Como en los demás bancos, la opción correcta va la primera y se baraja al usarla.
export const PLACEMENT_GRAMMAR_N5 = [
  { s: '私[わたし]は毎日[まいにち]学校[がっこう]（　）行[い]きます。', es: 'へ (o に) marca la dirección.', options: ['へ', 'を', 'で', 'が'] },
  { s: '図書館[としょかん]（　）本[ほん]を読[よ]みます。', es: 'で marca el lugar donde se hace la acción.', options: ['で', 'に', 'を', 'へ'] },
  { s: 'りんご（　）三[みっ]つください。', es: 'を marca el objeto directo.', options: ['を', 'に', 'で', 'と'] },
  { s: '昨日[きのう]、映画[えいが]を（　）。', es: '昨日 (ayer) pide pasado: 〜ました.', options: ['見[み]ました', '見[み]ます', '見[み]ません', '見[み]ましょう'] },
  { s: '昨日[きのう]はとても（　）です。', es: 'Pasado de los adjetivos い: 〜かったです.', options: ['寒[さむ]かった', '寒[さむ]いでした', '寒[さむ]くて', '寒[さむ]かったの'] },
  { s: 'この部屋[へや]は（　）ありません。', es: 'Negativa de los adjetivos い: 〜くありません.', options: ['広[ひろ]く', '広[ひろ]い', '広[ひろ]いじゃ', '広[ひろ]'] },
  { s: 'ここに名前[なまえ]を（　）ください。', es: 'Petición: forma て + ください.', options: ['書[か]いて', '書[か]きて', '書[か]く', '書[か]き'] },
  { s: 'ここで写真[しゃしん]を（　）はいけません。', es: 'Prohibición: forma て + はいけません.', options: ['撮[と]って', '撮[と]り', '撮[と]る', '撮[と]った'] },
  { s: '来年[らいねん]、日本[にほん]へ（　）たいです。', es: 'Deseo: raíz de ます + たい.', options: ['行[い]き', '行[い]く', '行[い]って', '行[い]か'] },
  { s: '机[つくえ]の上[うえ]に本[ほん]が（　）。', es: 'Cosas: あります. Personas y animales: います.', options: ['あります', 'います', 'します', 'なります'] },
  { s: '電車[でんしゃ]はバス（　）速[はや]いです。', es: 'より = que (comparación).', options: ['より', 'から', 'まで', 'だけ'] },
  { s: 'テレビを（　）ながら、ご飯[はん]を食[た]べます。', es: 'ながら va con la raíz de ます.', options: ['見[み]', '見[み]て', '見[み]る', '見[み]た'] },
  { s: '今朝[けさ]は何[なに]も（　）。', es: '何も pide verbo en negativo.', options: ['食[た]べませんでした', '食[た]べました', '食[た]べます', '食[た]べましょう'] },
];
