// Integración con Claude (API de Anthropic) directamente desde el navegador.
// La app no tiene servidor ni paso de compilación, así que se usa la API HTTP con fetch.
// La clave se guarda solo en este dispositivo (localStorage) y nunca se exporta.
import { state } from './store.js';

const API_URL = 'https://api.anthropic.com/v1/messages';

export function aiReady() { return !!state.settings.apiKey; }

/**
 * Llamada a la API de mensajes.
 * @param {Object} p { system, messages, schema?, maxTokens?, effort? }
 * @returns texto de la respuesta, o el objeto JSON si se pasó schema
 */
export async function askClaude({ system, messages, schema, maxTokens = 4000, effort = 'low' }) {
  if (!aiReady()) throw new Error('Añade tu clave de la API de Anthropic en Ajustes para usar las funciones de IA.');
  const model = state.settings.model || 'claude-opus-5-5';
  const body = {
    model,
    max_tokens: maxTokens,
    system,
    messages,
    output_config: { effort },
  };
  if (schema) body.output_config.format = { type: 'json_schema', schema };
  const headers = {
    'content-type': 'application/json',
    'x-api-key': state.settings.apiKey,
    'anthropic-version': '2026-10-21',
    'anthropic-dangerous-direct-browser-access': 'true',
  };
  // Si el filtro de seguridad rechaza una petición, el servidor reintenta con otro modelo.
  if (/^claude-(opus-5|sonnet-5-5|fable)/.test(model)) {
    headers['anthropic-beta'] = 'server-side-fallback-2026-07-01';
    body.fallbacks = 'default';
  }

  let res;
  try {
    res = await fetch(API_URL, { method: 'POST', headers, body: JSON.stringify(body) });
  } catch (e) {
    throw new Error('No hay conexión con la API. Comprueba tu conexión a internet.');
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg = data?.error?.message || res.statusText;
    if (res.status === 401) throw new Error('La clave de la API no es válida. Revísala en Ajustes.');
    if (res.status === 429) throw new Error('Demasiadas peticiones o sin saldo. Espera un momento o revisa tu cuenta de Anthropic.');
    if (res.status === 529 || res.status >= 500) throw new Error('El servicio de Claude está saturado ahora mismo. Inténtalo de nuevo en unos segundos.');
    throw new Error(`Error de la API (${res.status}): ${msg}`);
  }
  if (data.stop_reason === 'refusal') throw new Error('Claude no ha podido responder a esta petición.');
  const text = (data.content || []).filter(b => b.type === 'text').map(b => b.text).join('');
  if (!schema) return text;
  try { return JSON.parse(text); }
  catch { throw new Error('La respuesta de la IA no tiene el formato esperado. Inténtalo otra vez.'); }
}

// ---------- Prompts ----------

const FURIGANA_RULE = 'Escribe el japonés con kanji de nivel N5 y pon la lectura de CADA kanji o grupo de kanji entre corchetes justo detrás, así: 学生[がくせい]、食[た]べます、日本語[にほんご]. No pongas corchetes después de kana.';

// Perfil del idioma que se estudia (los prompts se adaptan a japonés o inglés).
const PROFILES = {
  ja: { name: 'japonés', native: 'un japonés', teacher: 'profesor nativo de japonés', level: 'A1 (JLPT N5)', rule: FURIGANA_RULE,
    register: 'registro (です/ます frente a informal)' },
  en: { name: 'inglés', native: 'un británico', teacher: 'profesor nativo de inglés británico', level: 'A1-C1 (MCER, camino al A2 Key, B1 Preliminary, B2 First y C1 Advanced de Cambridge)',
    rule: 'Usa inglés británico natural y actual (ortografía británica: colour, centre; vocabulario británico: flat, lift, mobile). Si una palabra es distinta en inglés americano, puedes mencionarlo en la explicación. Nada de corchetes ni transcripciones.',
    register: 'registro (formal, neutro o coloquial) y diferencias británico/americano',
    phrase: 'frase inglesa', courtesy: '"Can I get…", "Cheers", "Sorry?", "Lovely"', errors: '"people is", "I have 20 years", omitir el sujeto, "the life is…"' },
  fr: { name: 'francés', native: 'un francés', teacher: 'profesor nativo de francés de Francia', level: 'A1-B1 (MCER, camino al DELF)',
    rule: 'Usa francés de Francia natural y actual, con todos sus acentos. Si algo se dice distinto en Bélgica, Suiza o Quebec, puedes mencionarlo en la explicación. Nada de corchetes ni transcripciones.',
    register: 'registro (tu o vous, formal o coloquial), género y concordancia',
    phrase: 'frase francesa', courtesy: '"Bonjour", "Je vous en prie", "Bonne journée", "Ça marche"', errors: 'olvidar el partitivo, "je suis d\'accord avec toi" frente a calcos, género distinto al español, "j\'ai allé", omitir el sujeto' },
};
const P = () => PROFILES[state.settings.lang] || PROFILES.ja;

/** Genera ejercicios nuevos sobre una unidad del temario. */
export async function generateExercises(unit, n = 8) {
  const vocab = unit.vocab.map(v => `${v.w} = ${v.es}`).join('\n');
  const grammar = unit.grammar.map(g => `- ${g.title} (${g.pattern})`).join('\n');
  const schema = {
    type: 'object', additionalProperties: false, required: ['items'],
    properties: {
      items: {
        type: 'array',
        items: {
          type: 'object', additionalProperties: false,
          required: ['type', 'question_es', 'japanese', 'options', 'answer_index', 'explanation_es'],
          properties: {
            type: { type: 'string', enum: ['translate', 'particle', 'grammar', 'situation'] },
            question_es: { type: 'string' },
            japanese: { type: 'string' },
            options: { type: 'array', items: { type: 'string' } },
            answer_index: { type: 'integer' },
            explanation_es: { type: 'string' },
          },
        },
      },
    },
  };
  const p = P();
  const system = state.settings.lang !== 'ja'
    ? `Eres un ${p.teacher} que prepara ejercicios para hispanohablantes de nivel ${unit.level || p.level} (MCER).
Crea frases naturales que ${p.native} diría de verdad en su día a día (tiendas, trabajo, amigos, transporte), no frases artificiales de libro.
${p.rule}
Cada ejercicio tiene exactamente 4 opciones y una sola correcta. Varía la posición de la respuesta correcta.
El campo "japanese" contiene la frase EN ${p.name.toUpperCase()} (el nombre del campo es histórico).
Tipos: "translate" (${p.phrase} en "japanese", opciones en español), "particle" (${p.phrase} con un hueco escrito ( ) en "japanese", opciones = preposiciones, artículos o auxiliares en ${p.name}), "grammar" (frase con ( ), opciones = formas verbales o gramaticales en ${p.name}), "situation" (describe una situación en question_es, "japanese" vacío, opciones = frases en ${p.name}, la correcta es la más natural).
Aprovecha los errores típicos de hispanohablantes (falsos amigos, ${p.errors}).
La explicación, en español, breve, dice por qué es correcta y si es formal o coloquial.`
    : `Eres un profesor nativo de japonés que prepara ejercicios para hispanohablantes de nivel A1 (JLPT N5).
Crea frases naturales que un japonés diría de verdad en su día a día (tiendas, trabajo, amigos, transporte), no frases artificiales de libro.
${FURIGANA_RULE}
Cada ejercicio tiene exactamente 4 opciones y una sola correcta. Varía la posición de la respuesta correcta.
Tipos: "translate" (frase japonesa en "japanese", opciones en español), "particle" (frase con （　） en "japanese", opciones = partículas), "grammar" (frase con （　）, opciones = formas gramaticales japonesas), "situation" (describe una situación en question_es, "japanese" vacío, opciones = frases japonesas, la correcta es la más natural).
La explicación, en español, breve, dice por qué es correcta y si es formal o coloquial.`;
  const user = `Unidad: ${unit.title}\nVocabulario:\n${vocab}\nGramática:\n${grammar}\n\nCrea ${n} ejercicios variados usando sobre todo este vocabulario y gramática (puedes usar palabras sencillas de unidades anteriores).`;
  const out = await askClaude({ system, messages: [{ role: 'user', content: user }], schema, effort: 'medium', maxTokens: 8000 });
  return (out.items || []).filter(it => Array.isArray(it.options) && it.options.length >= 2 && it.answer_index >= 0 && it.answer_index < it.options.length);
}

/**
 * Preguntas nuevas de 言い換え類義 (JLPT N5) para el simulacro.
 * examples: algunas preguntas existentes, para imitar el estilo y no repetirlas.
 * Devuelve [{ s, es, options: [correcta, falsa, falsa, falsa], ai: true }] ya validadas.
 */
const PARAPHRASE_STYLE = {
  N5: `- Vocabulario y gramática estrictamente de nivel N5. Frases cortas y naturales del día a día.
- Escribe como en el examen N5: sobre todo en hiragana, con un espacio entre palabras; katakana para préstamos. Si usas kanji, solo kanji N5 sencillos y con su lectura entre corchetes detrás: 本[ほん], 行[い]きます.
- La equivalencia debe ser inequívoca: antónimo negado (やすい = たかく ない), tiempo (おととい = ふつか まえ), relaciones (かす ↔ かりる, くれる ↔ もらう), familia (父の あに = おじさん), lugares (きっさてん → コーヒーを のむ), cantidades u horas.`,
  N4: `- Vocabulario y gramática de nivel N4 (también vale N5): くれる/もらう/あげる, pasiva, causativa, 〜そうだ, 〜ようにする, 〜ことにする, keigo básico…
- Escribe como en el examen N4: kanji N5/N4 normales, sin espacios entre palabras, y CADA kanji o grupo de kanji con su lectura entre corchetes detrás: 会議[かいぎ]は中止[ちゅうし]になりました。
- La equivalencia debe ser inequívoca: くれる ↔ もらう, activa ↔ pasiva, sinónimos (中止 = ない, 留守 = いない), antónimos negados, tiempos o cantidades.`,
  N3: `- Vocabulario y gramática de nivel N3 (también vale N4/N5): palabras como 延期, 冷静, たちまち, がっかり, 貴重, あいまい; formas como 〜わけではない, 〜ないかぎり, 〜ばかりか.
- Escribe como en el examen N3: kanji normales de uso diario, sin espacios entre palabras, y CADA kanji o grupo de kanji con su lectura entre corchetes detrás: 会議[かいぎ]は延期[えんき]になった。
- La equivalencia debe ser inequívoca: sinónimos de palabra o expresión (延期 = 後の日にする, 突然 = 急に, 黙って = 何も言わずに), antónimos negados o reformulaciones gramaticales claras. Las opciones falsas deben ser plausibles pero con un significado claramente distinto.`,
  N2: `- Vocabulario y gramática de nivel N2 (también vale N3 o inferior): palabras como 懸念, 一概に, 見通し, 手際, 渋々, 案の定; formas como 〜かねない, 〜にほかならない, 〜ずにはいられない, 〜ものの.
- Escribe como en el examen N2: estilo natural de periódico, ensayo o conversación adulta, sin espacios, y CADA kanji o grupo de kanji con su lectura entre corchetes detrás: 交渉[こうしょう]は難航[なんこう]している。
- La equivalencia debe ser inequívoca: sinónimos de palabra o expresión (渋々 = 嫌々, 案の定 = 思った通り, 手際がいい = 仕事が速くて上手だ), reformulaciones gramaticales claras (〜かねない = 〜するかもしれない). Las opciones falsas deben ser plausibles y del mismo registro, pero con un significado claramente distinto.`,
  N1: `- Vocabulario y gramática de nivel N1 (también vale N2 o inferior): palabras como 顕著, 杞憂, 目論見, 頑な, おもむろに, 一律に; formas como 〜を禁じ得ない, 〜んばかりに, 〜に即して, 〜ならでは, 〜をよそに.
- Escribe como en el examen N1: estilo culto de editorial, ensayo o informe, sin espacios, y CADA kanji o grupo de kanji con su lectura entre corchetes detrás: 景気[けいき]の先行[せんこう]きは依然[いぜん]不透明[ふとうめい]だ。
- La equivalencia debe ser inequívoca: sinónimos de palabra o expresión (おもむろに = ゆっくりと, 杞憂に終わる = 心配する必要がなかった, 一律に = すべて同じように), reformulaciones gramaticales claras (〜を禁じ得ない = どうしても〜してしまう). Las opciones falsas deben ser plausibles, cultas y del mismo registro, pero con un significado claramente distinto.`,
};

export async function generateParaphrase(n = 3, examples = [], level = 'N5') {
  const schema = {
    type: 'object', additionalProperties: false, required: ['items'],
    properties: {
      items: {
        type: 'array',
        items: {
          type: 'object', additionalProperties: false,
          required: ['sentence', 'correct', 'wrong', 'explanation_es'],
          properties: {
            sentence: { type: 'string', description: 'Frase original (la subrayada)' },
            correct: { type: 'string', description: 'Frase que significa casi lo mismo' },
            wrong: { type: 'array', items: { type: 'string' }, description: 'Exactamente 3 frases parecidas pero con distinto significado' },
            explanation_es: { type: 'string', description: 'Por qué son equivalentes, en español, una línea' },
          },
        },
      },
    },
  };
  const style = PARAPHRASE_STYLE[level] || PARAPHRASE_STYLE.N5;
  const system = `Eres un redactor de exámenes JLPT ${level}. Creas preguntas de la parte 言い換え類義: se da una frase y hay que elegir, entre 4, la que significa casi lo mismo.
Reglas:
${style}
- Las 3 frases incorrectas cambian solo un detalle de la correcta (otra palabra, el contrario, otro día…) y deben ser claramente incorrectas para un nativo.
- No repitas las preguntas de ejemplo ni sus ideas.`;
  const ex = examples.slice(0, 12).map(e => `- ${e.s} → ${e.options[0]}`).join('\n');
  const user = `Ejemplos que ya existen (no los repitas):\n${ex}\n\nCrea ${n + 2} preguntas nuevas y variadas.`;
  const out = await askClaude({ system, messages: [{ role: 'user', content: user }], schema, effort: 'medium', maxTokens: 6000 });
  const clean = s => String(s || '').trim();
  const seen = new Set(examples.map(e => clean(e.s)));
  return (out.items || [])
    .map(it => ({ s: clean(it.sentence), es: clean(it.explanation_es), options: [clean(it.correct), ...(it.wrong || []).map(clean)], ai: true }))
    .filter(it => it.s && it.options.length === 4 && it.options.every(Boolean) && new Set(it.options).size === 4
      && !it.options.includes(it.s) && !seen.has(it.s) && !/[a-zA-Z]/.test(it.s + it.options.join('')))
    .slice(0, n);
}

/** Corrige una redacción corta. */
export async function correctWriting(prompt, text) {
  const schema = {
    type: 'object', additionalProperties: false,
    required: ['score', 'corrected', 'natural', 'comments_es', 'translation_es'],
    properties: {
      score: { type: 'integer', description: 'Nota de 0 a 10' },
      corrected: { type: 'string', description: 'El texto del alumno con los errores corregidos, cambiando lo mínimo' },
      natural: { type: 'string', description: 'Cómo lo diría un nativo de forma natural' },
      comments_es: { type: 'array', items: { type: 'string' }, description: 'Cada error explicado en español' },
      translation_es: { type: 'string' },
    },
  };
  const p = P();
  const system = `Eres un ${p.teacher}, amable pero exigente, que corrige redacciones de hispanohablantes de nivel ${p.level} como en una academia.
${p.rule} (aplícalo en "corrected" y "natural").
Corrige gramática, ${state.settings.lang === 'ja' ? 'partículas' : 'preposiciones, artículos, orden de palabras, ortografía'}, vocabulario, ${p.register} y naturalidad. Si algo es correcto pero suena a libro de texto, dilo y da la versión natural.`;
  return askClaude({ system, messages: [{ role: 'user', content: `Tema: ${prompt}\n\nTexto del alumno:\n${text}` }], schema, effort: 'medium' });
}

/** Turno de conversación (role-play). history: [{role:'user'|'assistant', content}] */
export async function chatTurn(scenario, history) {
  const schema = {
    type: 'object', additionalProperties: false,
    required: ['reply', 'translation_es', 'correction_es', 'suggestions'],
    properties: {
      reply: { type: 'string' },
      translation_es: { type: 'string' },
      correction_es: { type: 'string', description: 'Corrección del último mensaje del alumno, en español. Vacío si estaba bien.' },
      suggestions: { type: 'array', items: { type: 'string' }, description: `2 posibles respuestas cortas que el alumno podría dar, en ${P().name}` },
    },
  };
  const p = P();
  const system = state.settings.lang !== 'ja'
    ? `Estás haciendo un role-play para que un hispanohablante de nivel ${p.level} practique ${p.name} real.
Escenario: ${scenario.prompt}
Habla como lo haría ${p.native} de verdad en esa situación (cortesía típica: ${p.courtesy}), pero con frases cortas y vocabulario sencillo.
Responde con 1–2 frases cada vez y haz avanzar la situación. ${p.rule}
Si el alumno escribe en español, entiéndelo y respóndele igualmente en ${p.name}.
En "correction_es" corrige con amabilidad el último mensaje del alumno si tiene errores o suena poco natural (en español, citando el ${p.name} correcto).`
    : `Estás haciendo un role-play para que un hispanohablante de nivel A1 (JLPT N5) practique japonés real.
Escenario: ${scenario.prompt}
Habla como lo haría un japonés de verdad en esa situación (si eres dependiente, usa el keigo típico de tienda; si eres un amigo, habla informal), pero con frases cortas y vocabulario sencillo.
Responde con 1–2 frases cada vez y haz avanzar la situación. ${FURIGANA_RULE}
Si el alumno escribe en español o en romaji, entiéndelo y respóndele igualmente en japonés.
En "correction_es" corrige con amabilidad el último mensaje del alumno si tiene errores o suena poco natural.`;
  const messages = history.length ? history : [{ role: 'user', content: '(Empieza tú la conversación.)' }];
  return askClaude({ system, messages, schema, effort: 'low', maxTokens: 2000 });
}

/** Pregunta libre al “profesor”. */
export async function askTeacher(question) {
  const p = P();
  const system = `Eres un profesor de ${p.name} para hispanohablantes. Responde en español, de forma clara y breve, con ejemplos naturales del ${p.name} cotidiano.
${p.rule} Señala si una expresión es formal, neutra o coloquial. No uses formato Markdown complejo: solo párrafos y listas con guiones.`;
  return askClaude({ system, messages: [{ role: 'user', content: question }], effort: 'medium' });
}

export const SCENARIOS_EN = [
  { id: 'cafe', title: 'En una cafetería de Londres', icon: '☕', prompt: 'You are a barista in a busy coffee shop in London. The student is a customer ordering a drink and something to eat (eat in or take away?).' },
  { id: 'pub', title: 'En un pub', icon: '🍺', prompt: 'You are a friendly bartender in a pub in Manchester. The student orders drinks and asks about food. Mention that in pubs you order at the bar.' },
  { id: 'intro', title: 'Presentarse en una fiesta', icon: '🎉', prompt: 'You are a British person of about 25 at a party. You meet the student for the first time and make small talk.' },
  { id: 'directions', title: 'Preguntar el camino', icon: '🗺️', prompt: 'You are a person in the street near King\'s Cross station in London. The student is lost and asks how to get somewhere.' },
  { id: 'friend', title: 'Quedar con un amigo', icon: '💬', prompt: 'You are a British friend of the student. You are texting to make plans for the weekend. Use informal English.' },
  { id: 'hotel', title: 'Check-in en un hotel', icon: '🏨', prompt: 'You are a receptionist at a hotel in Edinburgh. The student arrives to check in.' },
  { id: 'shop', title: 'Comprar ropa', icon: '👕', prompt: 'You are a shop assistant in a clothes shop on Oxford Street. The student wants to buy something and asks about sizes and prices.' },
];
export const SCENARIOS_FR = [
  { id: 'cafe', title: 'En la terraza de un café', icon: '☕', prompt: 'Tu es serveur dans un café parisien. L’élève est un client qui commande à boire et à manger. Vouvoie-le.' },
  { id: 'boulangerie', title: 'En la panadería', icon: '🥖', prompt: 'Tu es boulangère à Lyon. L’élève achète du pain et une pâtisserie. Demande « Et avec ceci ? ». Vouvoie-le.' },
  { id: 'intro', title: 'Presentarse en una fiesta', icon: '🎉', prompt: 'Tu as environ 25 ans et tu es à une soirée chez des amis. Tu rencontres l’élève pour la première fois. Vous vous tutoyez.' },
  { id: 'directions', title: 'Preguntar el camino', icon: '🗺️', prompt: 'Tu es un passant dans une rue de Bordeaux. L’élève est perdu et demande son chemin. Vouvoie-le.' },
  { id: 'friend', title: 'Quedar con un amigo', icon: '💬', prompt: 'Tu es un ami français de l’élève. Vous vous écrivez des messages pour organiser le week-end. Utilise un français familier.' },
  { id: 'hotel', title: 'Check-in en un hotel', icon: '🏨', prompt: 'Tu es réceptionniste dans un hôtel de Nice. L’élève arrive avec une réservation. Vouvoie-le.' },
  { id: 'shop', title: 'Comprar ropa', icon: '👕', prompt: 'Tu es vendeur dans un magasin de vêtements à Marseille. L’élève cherche un vêtement et demande la taille et le prix. Vouvoie-le.' },
];
export const scenarios = () => ({ en: SCENARIOS_EN, fr: SCENARIOS_FR })[state.settings.lang] || SCENARIOS;

export const SCENARIOS = [
  { id: 'konbini', title: 'En la konbini', icon: '🏪', prompt: 'Eres el dependiente de una konbini en Tokio. El alumno es un cliente que quiere comprar un bentō y una bebida.' },
  { id: 'restaurant', title: 'En un restaurante de ramen', icon: '🍜', prompt: 'Eres camarero en un restaurante de ramen. El alumno es un cliente que entra a comer.' },
  { id: 'intro', title: 'Presentarse en una fiesta', icon: '🎉', prompt: 'Eres un japonés de unos 25 años en una fiesta de intercambio de idiomas. Conoces al alumno por primera vez. Habla en registro です/ます.' },
  { id: 'directions', title: 'Preguntar el camino', icon: '🗺️', prompt: 'Eres una persona en la calle cerca de la estación de Shinjuku. El alumno se ha perdido y te pregunta cómo llegar a un sitio.' },
  { id: 'friend', title: 'Quedar con un amigo', icon: '💬', prompt: 'Eres un amigo japonés del alumno. Habláis por LINE para quedar este fin de semana. Usa registro informal (タメ口).' },
  { id: 'hotel', title: 'Check-in en un hotel', icon: '🏨', prompt: 'Eres recepcionista de un hotel en Kioto. El alumno llega para hacer el check-in.' },
];
