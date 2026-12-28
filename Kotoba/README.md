# Kotoba — Aprende idiomas (japonés A1 → C1, inglés A1 → C1, francés A1)

App web instalable (PWA) para aprender japonés, inglés y francés con lecciones diarias, repaso espaciado y exámenes tipo JLPT, Cambridge y DELF. El idioma se cambia en Ajustes; cada idioma tiene su propio progreso de tarjetas.

## Cómo abrirla

No necesita instalar nada. Desde esta carpeta:

```powershell
powershell -ExecutionPolicy Bypass -File serve.ps1
```

Abre **http://localhost:8080**. En Chrome/Edge puedes instalarla con el icono «Instalar» de la barra de direcciones.
Para usarla en el móvil hay que publicarla en un hosting estático (GitHub Pages, Netlify…), porque las PWA necesitan HTTPS.

## Qué incluye (v1)

- **Kana**: hiragana y katakana completos (básicos, dakuten, combinaciones) con práctica.
- **26 unidades A1 / JLPT N5**: 662 palabras (vocabulario N5 prácticamente completo), ~90 puntos de gramática, diálogos realistas y notas de «cómo se dice de verdad». Unidades 1–15: gramática base; 16–26: temáticas (fechas y contadores, cuerpo, ropa, casa, ciudad, tiempo, adjetivos, verbos, personas, expresiones, comida).
- **20 unidades A2 / JLPT N4** (u27–u46): 602 palabras nuevas y toda la gramática N4 (forma informal, た/て, potencial, volitivo, condicionales と/たら/ば/なら, dar y recibir, pasiva, causativa, causativa-pasiva, そうだ/らしい/ようだ, keigo de respeto y de humildad, ことにする/ことになる, しか〜ない…), con notas de «cómo se dice de verdad». El mapa del curso tiene un selector de nivel (A1, A2…) que abre por defecto el nivel en el que estás.
- **50 unidades B1 / JLPT N3** (u47–u96): 1.600 palabras nuevas (32 por unidad) y 150 puntos de gramática N3 (ようになる/ことになる avanzados, わけ/はず/べき, ばかり/ところ/うちに, によって/にとって/に対して, からこそ, ないかぎり, づらい/がたい/っこない, ばよかった/べきだった, に向けて, たいものだ…), con diálogos y notas de «cómo se dice de verdad».
- **60 unidades B2 / JLPT N2** (u97–u156): 1.980 palabras nuevas (33 por unidad) y 180 puntos de gramática N2 (かねない/かねる, にほかならない, ずにはいられない, ものの, ざるを得ない, 次第, あげく/末に, だけあって, に限って, はさておき, たところで, からというもの, どころではない, までもない, をもって, をよそに…), sobre temas de trabajo, sociedad, economía, medio ambiente, ciencia, cultura y opinión, con diálogos y notas de «cómo se dice de verdad».
- **60 unidades C1 / JLPT N1** (u157–u216): 1.980 palabras nuevas (33 por unidad) y 180 puntos de gramática N1 (を皮切りに, や否や, べからず, たる者, を禁じ得ない, に足る, をものともせず, んがために, といえども, だに, なくして, に難くない, をおいて, いかんでは, ともなく, ながらにして, こととて, とあって, ばこそ, なきにしもあらず, に即して, ずくめ/まみれ, なりとも, じゃあるまいし, に忍びない, ずして, しかるに, 所存だ, とおぼしき, べし/ざる/ぬ, なかれ, を旨とする, に尽きる, たるや, と相成る…), con registro culto, escrito y formal, diálogos y notas de «cómo se dice de verdad».
- **Diccionario** con buscador (español, kana, kanji o romaji) y filtros por unidad y estado de aprendizaje.
- **Kanji N5, N4, N3, N2 y N1** (103 + 177 + 370 + 370 + 1.116 = los 2.136 jōyō, en 10 + 16 + 27 + 22 + 43 grupos temáticos, con pestañas de nivel; los N3 y N2 son los que más aparecen en las unidades B1 y B2, y N1 reúne el resto de los jōyō): significado, lecturas on/kun, palabras del curso que los usan, orden de trazos animado, lienzo para escribir a mano con corrección automática trazo a trazo (orden, dirección, forma y posición; tres niveles de exigencia en Ajustes) y pistas, lecciones por grupo y tarjetas en el repaso.
- **Lecciones cortas** estilo app: vocabulario, gramática, diálogo y control de unidad (80% para aprobar). Nada bloqueado.
- **Repaso espaciado (FSRS)**, repaso de errores, por unidad y **mixto A1–C1** (`js/views/mixed.js`): mezcla niveles y tipos de ejercicio (vocabulario, gramática, frases, diálogos y, según el idioma, kanji o phrasal verbs, falsos amigos, irregulares y small talk), con lo ya visto o con todo el curso, 10, 20 o 40 preguntas. Da prioridad a lo fallado y pendiente, cuenta para el SRS y acaba con un resumen por nivel y por ejercicio.
- **Simulacro JLPT N5**: 3 secciones, tiempo, nota sobre 180 con los mínimos oficiales y revisión de errores con la estructura del examen actual: 漢字読み ×7 y 表記 ×5 (palabra subrayada dentro de una frase, solo kanji N5, opciones con kanji parecidos), 文脈規定 ×6 y 言い換え類義 ×3 (banco de 60 preguntas escritas a mano y, opcionalmente, preguntas nuevas generadas por Claude en cada simulacro).
- **Simulacro JLPT N4**: formato oficial, 115 minutos, aprobado con 90/180 (mínimos 38/120 y 19/60). 文字・語彙: 漢字読み 7, 表記 5, 文脈規定 8, 言い換え類義 4, 用法 4. 文法・読解: 文法形式 13, 文の組み立て 4, 文章の文法 4, 内容理解（短文）3, 内容理解（中文）3, 情報検索 2. 聴解: 課題理解 8, ポイント理解 7, 発話表現 5, 即時応答 8. Las preguntas de kanji salen de frases del temario N4; el resto, de un banco escrito a mano (`data/ja/exam-n4.js`).
- **Simulacro JLPT N3**: formato oficial, 140 minutos, aprobado con 95/180 y mínimo 19/60 en cada uno de los tres bloques puntuados (言語知識, 読解, 聴解). 文字・語彙: 漢字読み 8, 表記 6, 文脈規定 11, 言い換え類義 5, 用法 5. 文法: 文法形式 13, 文の組み立て 5, 文章の文法 5. 読解: 短文 4, 中文 6, 長文 4, 情報検索 2. 聴解: 課題理解 6, ポイント理解 6, 概要理解 3, 発話表現 4, 即時応答 9. Banco en `data/ja/exam-n3.js`.
- **Simulacro JLPT N2**: formato oficial, 155 minutos (言語知識・読解 105 + 聴解 50), aprobado con 90/180 y mínimo 19/60 en cada bloque (言語知識, 読解, 聴解). 文字・語彙: 漢字読み 5, 表記 5, 語形成 3, 文脈規定 7, 言い換え類義 5, 用法 5. 文法: 文法形式 12, 文の組み立て 5, 文章の文法 5. 読解: 短文 5, 中文 9, 統合理解 2 (textos A y B), 主張理解 3, 情報検索 2. 聴解: 課題理解 5, ポイント理解 6, 概要理解 5, 即時応答 12, 統合理解 4. Banco en `data/ja/exam-n2.js`.
- **Simulacro JLPT N1**: formato oficial, 165 minutos (言語知識・読解 110 + 聴解 55), aprobado con 100/180 y mínimo 19/60 en cada bloque (言語知識, 読解, 聴解). 文字・語彙: 漢字読み 6, 文脈規定 7, 言い換え類義 6, 用法 6. 文法: 文法形式 10, 文の組み立て 5, 文章の文法 4. 読解: 短文 4, 中文 9, 長文 4, 統合理解 2, 主張理解 3, 情報検索 2. 聴解: 課題理解 5, ポイント理解 6, 概要理解 5, 即時応答 11, 統合理解 3. Banco en `data/ja/exam-n1.js`.
- **Control de kanji** (propio, no JLPT): lectura, significado, elegir kanji y escritura a mano corregida trazo a trazo; nota sobre 100 (aprobado 60). Alcance: kanji vistos, todos los de un nivel (N5, N4, N3, N2, N1) o un grupo.
- **Hablar (shadowing)**: escucha una frase o línea de diálogo, repítela en voz alta y la app marca en verde/rojo qué partes reconoció (≥ 80 % = bien dicha). Graba tu voz a la vez para oírte («Mi voz») o comparar justo después de la voz modelo («Modelo → yo»); la grabación no se guarda ni sale del dispositivo. Modo eco sin texto. También aparece como ejercicio en lecciones y repaso (desactivable en Ajustes; botón «Ahora no puedo hablar» que lo pausa 15 min). Usa el reconocimiento de voz del navegador (Chrome/Edge, con internet); no puntúa el acento.
- **Racha, objetivo diario (solo orientativo) y recordatorio**.
- **Charlas guiadas, sin IA** (`#/charlas`, `js/views/guided.js`): 12 escenas en japonés y en inglés, de A1 a C1, y 4 en francés (A1), con ramas y varios finales. Se responde eligiendo o de memoria (voz o teclado), y con «Solo oír» se oculta lo que dice la otra persona; los errores típicos llevan su consejo. Guiones en `data/<idioma>/chats.js`, con el formato explicado en `js/chat-script.js`. Los finales vistos se guardan en `state.chats`.
- **IA gratis, sin clave** (`js/views/ai-free.js`, modo por defecto): Kotoba prepara las instrucciones (escena, nivel, palabras que estás aprendiendo, voz o texto) y las copias o compartes a la app de IA que uses. Vale para conversación, situación inventada, redacciones, dudas y ejercicios por unidad.
- **IA (Claude)** dentro de la app, con tu clave de API (de pago): role-play, corrección de redacciones, preguntas al profesor y ejercicios nuevos.
- **Audio** con la voz japonesa del sistema (en Windows: Configuración → Hora e idioma → Voz → Agregar voces → Japonés).

### Inglés (A1, A2, B1, B2 y C1)

- **Inglés británico** con notas de inglés americano (🇺🇸 trousers/pants, jumper/sweater…); si escribes la forma americana se acepta y se avisa. Audio con voz en-GB (en Windows: Agregar voces → English (United Kingdom)).
- **20 unidades A1** (`data/en/units-a1-*.js`): ~550 palabras con transcripción fonética (IPA), 60 puntos de gramática (to be, present simple y continuous, can, there is/are, was/were, past simple regular e irregular, going to, should, imperativo…), diálogos situados en Reino Unido y notas culturales de «cómo se dice de verdad». Mismos tipos de lección y ejercicios que en japonés (sin escritura de trazos); en las frases se pregunta por preposiciones, auxiliares y artículos.
- **Secciones propias** (en Curso): **Pronunciación** (pares mínimos sheep/ship, b/v, th…, la -ed del pasado, acento de palabra, letras mudas, «s» inicial sin «e» y **dictados** con frases de las unidades empezadas, que aceptan contracciones y números en cifra; con escucha, reconocimiento de voz y sin tarjetas), **Verbos irregulares** (93, con pasado y participio), **Phrasal verbs** (207, de A1 a C1, con buscador y la posición del pronombre: turn it off / look after it; los 48 primeros en `data/en/extras.js` y el resto en `data/en/phrasal.js`), **Falsos amigos** (88, de A1 a C1) y **Small talk** (20 question tags y 15 situaciones de charla británica: elegir la respuesta natural o decirla en voz alta). Las cuatro últimas tienen lista filtrable por nivel y práctica que añade tarjetas al repaso (`en:x:…`). Datos en `data/en/extras.js`.
- **Simulacro A1 (formato tipo A2 Key)**: Reading & Use of English (avisos, textos, hueco con opciones y hueco abierto), Listening (diálogos cortos y frases) y, con clave de API, Writing (mensaje de 25+ palabras con tres puntos, corregido por la IA con nota sobre 10; menos de 25 palabras, máximo 5). 60 minutos (+15 con Writing), nota orientativa en porcentaje: cada parte pesa lo mismo, apto desde el 70 % y 50 % mínimo por parte. No equivale a una nota oficial de Cambridge. Banco en `data/en/exam-a1.js`; los huecos salen de frases del temario.
- **20 unidades A2** (u21–u40, `data/en/units-a2-*.js`, con los atajos de `data/en/helpers.js`): ~550 palabras nuevas, 60 puntos de gramática (comparativos y superlativos, pasado continuo, presente perfecto, will, condicionales, obligación, used to, pasiva, relativas, preguntas indirectas…) y 180 frases.
- **Simulacro A2 Key**: las 5 partes de Reading (30 preguntas) y las 5 de Listening (25), más las dos tareas de Writing (mensaje e historia) con clave de API. 70 minutos (+20 con Writing). Banco original en `data/en/exam-a2.js`.
- **25 unidades B1** (u41–u65, `data/en/units-b1-*.js`): 675 palabras nuevas, 75 puntos de gramática (pluscuamperfecto, presente perfecto continuo, segundo y tercer condicional, wish, estilo indirecto, pasiva avanzada, have something done, deducciones, question tags, relativas con whose y entre comas, futuro continuo y perfecto…) y 225 frases.
- **Simulacro B1 Preliminary**: las 6 partes de Reading (32 preguntas) y las 4 de Listening (25), más las dos tareas de Writing (correo y artículo o historia, unas 100 palabras cada una) con clave de API. 75 minutos (+45 con Writing). Banco original en `data/en/exam-b1.js`.
- **25 unidades B2** (u66–u90, `data/en/units-b2-*.js`): 675 palabras nuevas, 75 puntos de gramática (condicionales mixtos, it’s time y I’d rather + pasado, is said to, pasivas con modales, frases hendidas, inversión, participios, relativas con of which, causativas, formación de palabras, conectores y estructura del essay…) y 225 frases.
- **Simulacro B2 First**: las 7 partes de Reading & Use of English (52 preguntas, con formación de palabras y transformaciones) y las 4 de Listening (30), más las dos tareas de Writing (essay y otro texto, 140-190 palabras) con clave de API. 115 minutos (+80 con Writing), apto desde el 60 % y 40 % mínimo por parte. Cada pregunta vale un punto (en Cambridge las transformaciones valen dos) y los textos son algo más cortos que los reales. Banco original en `data/en/exam-b2.js`.
- **25 unidades C1** (u91–u115, `data/en/units-c1-*.js`): 675 palabras nuevas, 75 puntos de gramática (subjuntivo, inversiones con only, so y lugar, were to, be to, gerundio con sujeto propio, whereby, albeit, participios avanzados, lógica de las partículas, registro, eufemismos, litotes, puntuación…) y 225 frases.
- **Simulacro C1 Advanced**: las 8 partes de Reading & Use of English (56 preguntas, con comparación de opiniones y párrafos que faltan) y las 4 de Listening (30), más las dos tareas de Writing (220-260 palabras) con clave de API. 130 minutos (+90 con Writing), apto desde el 60 % y 40 % mínimo por parte. Cada pregunta vale un punto y los textos son algo más cortos que los reales. Banco original en `data/en/exam-c1.js`.
- **Voces por personaje**: los diálogos de las lecciones y los audios de los simulacros (inglés y JLPT) usan una voz distinta para cada personaje, respetando hombre/mujer cuando el guion lo indica (F/M, W/M) y el nombre de la voz lo permite; si el sistema solo tiene una voz, cambia el tono.
- La **IA** usa perfiles por idioma: role-play en situaciones británicas (pub, café, hotel…), redacción corregida «como lo diría un británico» y ejercicios nuevos del nivel de cada unidad.

### Francés (A1)

- **Francés de Francia** (voz fr-FR; en Windows: Agregar voces → Français (France)), con notas sobre Bélgica y Suiza. Textos de interfaz por idioma en `js/langs.js`; reglas del francés (opciones falsas, artículos, números, comparación de voz) en `js/french.js`.
- **20 unidades A1** (u1–u20, `data/fr/units-a1-*.js`, con el formato de texto de `data/fr/helpers.js`): 541 palabras con AFI y género, 60 puntos de gramática, 20 diálogos y 180 frases. Al escribir se aceptan respuestas sin acentos (se avisa) y sin artículo; un artículo equivocado cuenta como fallo.
- **Secciones propias** (`js/views/french.js`, datos en `data/fr/extras.js`, tarjetas `fr:x:…`): Pronunciación (pares mínimos, r, finales mudas, liaison, números del 60 al 99 y dictados), Conjugación (40 verbos), ¿Le o la? (70 nombres), Falsos amigos (36) y Cortesía (tu/vous y qué responder).
- **Simulacro DELF A1** (`js/views/exam-fr.js`, sobre el motor `runExam` de `exam-en.js`; banco en `data/fr/exam-a1.js`): 17 preguntas de oral y 19 de escrito, más la producción escrita con clave de API. 50 minutos (+30), apto con 50 de 100 y un 20 % mínimo por parte. No incluye la entrevista oral.

## Prueba de nivel

`#/nivel` (Inicio, Curso y Exámenes), en japonés e inglés, de A1 a C1, y en francés, de momento A1 (llega hasta el último nivel con banco en `data/fr/placement.js`). Es adaptativa: localiza el nivel con preguntas rápidas, hace una prueba completa (vocabulario, kanji, gramática, lectura y audición; un nivel se supera con el 70 %) y busca la unidad por la que empezar. Se puede dejar a medias. El resultado se guarda en `state.placement` y solo cambia la lección que propone Inicio. Código en `js/views/placement.js`; bancos en `data/en/placement.js` (inglés A1–C1) y, para japonés, los de los simulacros más `data/ja/placement.js`.

## Estructura

- `data/` — contenido (temario, kana, exámenes). Para añadir niveles o idiomas se edita `data/courses.js`.
- `js/` — motor (SRS, progreso, ejercicios, IA) y `js/views/` las pantallas.
- El progreso se guarda en el navegador; se puede exportar/importar desde Ajustes.

## Créditos

- Trazos de kanji (`data/ja/kanji-strokes.js` para N5 y `data/ja/kanji-strokes-n4.js` para N4 y `data/ja/kanji-strokes-n3.js` para N3 y `data/ja/kanji-strokes-n2.js` para N2 y `data/ja/kanji-strokes-n1.js` para N1): [KanjiVG](https://kanjivg.tagaini.net) © Ulrich Apel y colaboradores, licencia [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). Esos archivos son una adaptación (solo los paths de cada trazo) y se distribuyen bajo la misma licencia.
