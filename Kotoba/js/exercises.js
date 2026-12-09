// Generadores de ejercicios y su interfaz. Cada ejercicio es un objeto con:
//   { kind, cardId?, graded, render(el, done) }   → done({ correct, answer })
import { ruby, rubyHtml, plain, reading, esc, shuffle, sample, pick, normJa, normEs, toHiragana, attachKanaInput, uniqBy } from './util.js';
import { allVocab, allSentences, INDEX } from '../data/courses.js';
import { speak } from './tts.js';
import { state } from './store.js';
import { canListen, roughTokens, PASS } from './speech.js';
import { mountSpeakPanel } from './speak-ui.js';

const PARTICLES = ['は', 'が', 'を', 'に', 'で', 'へ', 'と', 'の', 'も', 'か', 'から', 'まで', 'より', 'ね', 'よ'];

export const sayBtn = (text, label = '🔊') => `<button class="icon-btn" type="button" data-say="${esc(text)}" aria-label="Escuchar">${label}</button>`;

// ---------- Distractores ----------
function vocabDistractors(v, n = 3) {
  const pool = allVocab(v.id.split(':')[0]).filter(x => x.id !== v.id && normEs(x.es) !== normEs(v.es) && plain(x.w) !== plain(v.w));
  const same = pool.filter(x => x.t === v.t && x.unit === v.unit);
  const sameType = pool.filter(x => x.t === v.t);
  return uniqBy([...sample(same, n), ...sample(sameType, n), ...sample(pool, n)], x => x.es).slice(0, n);
}

const DAKU = { か:'が',き:'ぎ',く:'ぐ',け:'げ',こ:'ご',さ:'ざ',し:'じ',す:'ず',せ:'ぜ',そ:'ぞ',た:'だ',ち:'ぢ',つ:'づ',て:'で',と:'ど',は:'ば',ひ:'び',ふ:'ぶ',へ:'べ',ほ:'ぼ' };
const UNDAKU = Object.fromEntries(Object.entries(DAKU).map(([a, b]) => [b, a]));
/** Lecturas “trampa” parecidas (como en el JLPT): dakuten, っ, vocales largas, ゃゅょ. */
export function readingVariants(r) {
  const out = new Set();
  const chars = [...r];
  chars.forEach((c, i) => {
    const swap = DAKU[c] || UNDAKU[c];
    if (swap) { const a = [...chars]; a[i] = swap; out.add(a.join('')); }
    if (c === 'っ') { const a = [...chars]; a.splice(i, 1); out.add(a.join('')); }
    if (c === 'う' && i > 0) { const a = [...chars]; a.splice(i, 1); out.add(a.join('')); }
    if ('ゃゅょ'.includes(c)) { const a = [...chars]; a[i] = { ゃ:'や', ゅ:'ゆ', ょ:'よ' }[c]; out.add(a.join('')); }
    if (/[こそとのほもよろごぞどぼぽ]/.test(c) && chars[i + 1] !== 'う' && i < chars.length - 1) { const a = [...chars]; a.splice(i + 1, 0, 'う'); out.add(a.join('')); }
    if (i > 0 && i < chars.length - 1 && /[かきくけこさしすせそたちてとぱぴぷぺぽ]/.test(c) && chars[i - 1] !== 'っ') { const a = [...chars]; a.splice(i, 0, 'っ'); out.add(a.join('')); }
  });
  out.delete(r);
  return shuffle([...out]);
}

// ---------- Interfaz común ----------
function mcRender({ prompt, main, options, correctIndex, jpOptions = false, onShow }) {
  return (el, done) => {
    el.innerHTML = `
      <div class="prompt">${prompt}</div>
      ${main || ''}
      <div class="choices">${options.map((o, i) => `<button class="choice ${jpOptions ? 'jp' : ''}" data-i="${i}">${o}</button>`).join('')}</div>`;
    onShow && onShow(el);
    el.querySelectorAll('.choice').forEach(b => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      el.querySelectorAll('.choice').forEach(x => x.disabled = true);
      b.classList.add(i === correctIndex ? 'correct' : 'wrong');
      el.querySelector(`.choice[data-i="${correctIndex}"]`).classList.add('correct');
      done({ correct: i === correctIndex });
    }));
  };
}

function mc(correct, wrongs, fmt = x => x) {
  const opts = shuffle([correct, ...wrongs]);
  return { options: opts.map(fmt), correctIndex: opts.indexOf(correct) };
}

// ---------- Vocabulario ----------
export function vocabIntro(v) {
  return {
    kind: 'intro', graded: false,
    render(el, done) {
      el.innerHTML = `
        <div class="prompt">Palabra nueva</div>
        <div class="card soft" style="text-align:center">
          <div class="jp-big">${ruby(v.w)}</div>
          <div style="font-size:1.2rem;font-weight:700">${esc(v.es)}</div>
          ${v.note ? `<p class="small muted">${esc(v.note)}</p>` : ''}
          <div style="margin-top:10px">${sayBtn(v.w)}</div>
        </div>`;
      speak(v.w);
      done({ correct: true, info: true });
    },
  };
}

export function vocabJp2Es(v) {
  const { options, correctIndex } = mc(v, vocabDistractors(v), x => esc(x.es));
  return {
    kind: 'vocab-jp2es', cardId: v.id, graded: true, answer: `${ruby(v.w)} = ${esc(v.es)}`, say: v.w,
    render: mcRender({ prompt: '¿Qué significa?', main: `<div class="row"><div class="jp-big">${ruby(v.w)}</div>${sayBtn(v.w)}</div>`, options, correctIndex, onShow: () => speak(v.w) }),
  };
}

export function vocabEs2Jp(v) {
  const { options, correctIndex } = mc(v, vocabDistractors(v), x => ruby(x.w));
  return {
    kind: 'vocab-es2jp', cardId: v.id, graded: true, answer: `${esc(v.es)} = ${ruby(v.w)}`, say: v.w,
    render: mcRender({ prompt: '¿Cómo se dice en japonés?', main: `<div class="jp-big" style="font-family:inherit;font-size:1.6rem">${esc(v.es)}</div>`, options, correctIndex, jpOptions: true }),
  };
}

export function vocabListen(v) {
  const { options, correctIndex } = mc(v, vocabDistractors(v), x => esc(x.es));
  return {
    kind: 'vocab-listen', cardId: v.id, graded: true, answer: `${ruby(v.w)} = ${esc(v.es)}`, say: v.w,
    render: mcRender({ prompt: 'Escucha y elige el significado', main: `<div class="row" style="margin:16px 0">${sayBtn(v.w, '🔊')}<span class="muted">Pulsa para volver a oír</span></div>`, options, correctIndex, onShow: () => speak(v.w) }),
  };
}

export function vocabType(v) {
  const target = reading(v.w);
  return {
    kind: 'vocab-type', cardId: v.id, graded: true, answer: `${ruby(v.w)} (${esc(target)}) = ${esc(v.es)}`, say: v.w,
    render(el, done) {
      el.innerHTML = `
        <div class="prompt">Escribe en japonés (puedes teclear en romaji: <i>taberu</i> → たべる)</div>
        <div class="jp-big" style="font-family:inherit;font-size:1.5rem">${esc(v.es)}</div>
        <form class="row"><input class="text jp-input" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="ひらがな…"><button class="btn primary">Comprobar</button></form>`;
      const input = el.querySelector('input');
      attachKanaInput(input);
      input.focus();
      el.querySelector('form').addEventListener('submit', e => {
        e.preventDefault();
        input.value = input.value.trim();
        const ok = normJa(toHiragana(input.value)) === normJa(toHiragana(target)) || normJa(input.value) === normJa(plain(v.w));
        input.disabled = true;
        el.querySelector('button').disabled = true;
        done({ correct: ok });
      });
    },
  };
}

/** Escoge un tipo de ejercicio para repasar una palabra (variado). */
export function vocabExercise(v, forceKind) {
  const kinds = ['jp2es', 'es2jp', 'listen'];
  if (reading(v.w).length <= 7 && v.t !== 'exp') kinds.push('type');
  const k = forceKind || pick(kinds);
  return { jp2es: vocabJp2Es, es2jp: vocabEs2Jp, listen: vocabListen, type: vocabType }[k](v);
}

// ---------- Frases ----------
export function sentenceOrder(s) {
  const tiles = shuffle(s.tokens.map((t, i) => ({ t: t.t, i })));
  return {
    kind: 'sent-order', cardId: s.id, graded: true, answer: `${ruby(s.full)}<br><span class="small">${esc(s.es)}</span>`, say: s.full,
    render(el, done) {
      el.innerHTML = `
        <div class="prompt">Ordena la frase</div>
        <div style="font-size:1.25rem;font-weight:600;margin-bottom:12px">${esc(s.es)}</div>
        <div class="answer-line"></div>
        <div class="bank">${tiles.map((x, k) => `<button class="tile" data-k="${k}">${ruby(x.t)}</button>`).join('')}</div>
        <div class="row" style="margin-top:12px"><button class="btn primary check" disabled>Comprobar</button><button class="btn small clear">Borrar</button></div>`;
      const line = el.querySelector('.answer-line');
      const chosen = [];
      const refresh = () => { el.querySelector('.check').disabled = chosen.length !== tiles.length; };
      el.querySelectorAll('.bank .tile').forEach(b => b.addEventListener('click', () => {
        const k = +b.dataset.k;
        chosen.push(k); b.classList.add('used');
        const t = document.createElement('button');
        t.className = 'tile'; t.innerHTML = ruby(tiles[k].t);
        t.addEventListener('click', () => { chosen.splice(chosen.indexOf(k), 1); t.remove(); b.classList.remove('used'); refresh(); });
        line.appendChild(t); refresh();
      }));
      el.querySelector('.clear').addEventListener('click', () => { chosen.length = 0; line.innerHTML = ''; el.querySelectorAll('.bank .tile').forEach(b => b.classList.remove('used')); refresh(); });
      el.querySelector('.check').addEventListener('click', () => {
        const ans = chosen.map(k => tiles[k].t).join('');
        el.querySelectorAll('button').forEach(b => b.disabled = true);
        done({ correct: normJa(ans) === normJa(s.full) });
      });
    },
  };
}

export function sentenceParticle(s) {
  const idxs = s.tokens.map((t, i) => t.p ? i : -1).filter(i => i >= 0);
  if (!idxs.length) return sentenceOrder(s);
  const bi = pick(idxs);
  const correct = s.tokens[bi].t;
  const wrongs = sample(PARTICLES.filter(p => p !== correct), 3);
  const { options, correctIndex } = mc(correct, wrongs);
  const shown = s.tokens.map((t, i) => i === bi ? '<span class="badge" style="font-size:1.1rem">（　）</span>' : ruby(t.t)).join('');
  return {
    kind: 'sent-particle', cardId: s.id, graded: true, answer: `${ruby(s.full)}<br><span class="small">${esc(s.es)}</span>`, say: s.full,
    render: mcRender({ prompt: 'Elige la partícula correcta', main: `<div class="jp-big" style="font-size:1.6rem">${shown}</div><p class="muted">${esc(s.es)}</p>`, options, correctIndex, jpOptions: true }),
  };
}

export function sentenceListen(s) {
  const others = sample(allSentences(s.id.split(':')[0]).filter(x => x.id !== s.id && x.es !== s.es), 3);
  const { options, correctIndex } = mc(s, others, x => esc(x.es));
  return {
    kind: 'sent-listen', cardId: s.id, graded: true, answer: `${ruby(s.full)}<br><span class="small">${esc(s.es)}</span>`, say: s.full,
    render: mcRender({ prompt: 'Escucha: ¿qué significa?', main: `<div class="row" style="margin:16px 0">${sayBtn(s.full)}<button class="btn small" type="button" data-say="${esc(s.full)}" data-rate="0.7">🐢 Lento</button></div>`, options, correctIndex, onShow: () => speak(s.full) }),
  };
}

export function sentenceRead(s) {
  const others = sample(allSentences(s.id.split(':')[0]).filter(x => x.id !== s.id && x.es !== s.es), 3);
  const { options, correctIndex } = mc(s, others, x => esc(x.es));
  return {
    kind: 'sent-read', cardId: s.id, graded: true, answer: `${ruby(s.full)}<br><span class="small">${esc(s.es)}</span>`, say: s.full,
    render: mcRender({ prompt: '¿Qué significa esta frase?', main: `<div class="row"><div class="jp-big" style="font-size:1.6rem">${ruby(s.full)}</div>${sayBtn(s.full)}</div>`, options, correctIndex }),
  };
}

// ---------- Hablar (escucha y repite) ----------
const NO_SPEAK_KEY = 'kotoba:noSpeakUntil';
/** ¿Se pueden poner ejercicios de hablar ahora? (ajuste activo, navegador compatible y sin pausa “no puedo hablar”). */
export function speakingOn() {
  return !!state.settings.speakExercises && canListen() && Date.now() > +(sessionStorage.getItem(NO_SPEAK_KEY) || 0);
}

/** Repetir una frase en voz alta. Bien si se reconoce ≥ 80 %; tras 3 intentos fallidos cuenta como fallo. */
export function speakExercise({ tokens, full, es, cardId, fallback }) {
  return {
    kind: 'speak', cardId, graded: true, answer: `${ruby(full)}${es ? `<br><span class="small">${esc(es)}</span>` : ''}`, say: full,
    render(el, done) {
      if (!speakingOn()) return fallback(el, done);
      el.innerHTML = `<div class="prompt">Escucha y repite en voz alta</div><div data-panel></div>
        <div class="row" style="margin-top:10px"><button class="btn small" type="button" data-nospeak>🔇 Ahora no puedo hablar</button><span class="small muted" data-tries></span></div>`;
      let finished = false;
      const panel = mountSpeakPanel(el.querySelector('[data-panel]'), {
        tokens, full, es,
        onResult({ score, attempt }) {
          if (finished) return;
          if (score >= PASS) { finished = true; lock(); done({ correct: true }); }
          else if (attempt >= 3) { finished = true; lock(); done({ correct: false, explain: 'Escúchala otra vez con 🐢 y repítela por partes.' }); }
          else el.querySelector('[data-tries]').textContent = `Intento ${attempt}/3`;
        },
      });
      // Se bloquea todo menos «Mi voz» / «Modelo → yo», para poder compararse después de corregir.
      const lock = () => { panel.destroy(); el.querySelectorAll('button:not([data-keep])').forEach(b => b.disabled = true); };
      el.querySelector('[data-nospeak]').addEventListener('click', () => {
        sessionStorage.setItem(NO_SPEAK_KEY, String(Date.now() + 15 * 60 * 1000));
        panel.destroy();
        fallback(el, done);
      });
    },
  };
}

export function sentenceSpeak(s) {
  return speakExercise({ tokens: s.tokens.map(t => t.t), full: s.full, es: s.es, cardId: s.id, fallback: (el, done) => sentenceRead(s).render(el, done) });
}

/** Repetir una línea de diálogo (sin tarjeta SRS). */
export function dialogueSpeak(d) {
  const line = pick(d.lines.filter(l => plain(l[1]).length >= 4));
  const others = sample(d.lines.filter(l => l !== line && l[2] !== line[2]), 3);
  const { options, correctIndex } = mc(line, others, x => esc(x[2]));
  const fallback = mcRender({ prompt: `Escucha a ${esc(line[0])}: ¿qué dice?`, main: `<div class="row" style="margin:16px 0">${sayBtn(line[1])}</div>`, options, correctIndex, onShow: () => speak(line[1]) });
  return speakExercise({ tokens: roughTokens(line[1]), full: line[1], es: line[2], fallback });
}

export function sentenceExercise(s, forceKind) {
  const kinds = ['order', 'order', 'particle', 'listen', 'read'];
  if (speakingOn()) kinds.push('speak');
  const k = forceKind || pick(kinds);
  return { order: sentenceOrder, particle: sentenceParticle, listen: sentenceListen, read: sentenceRead, speak: sentenceSpeak }[k](s);
}

// ---------- Ejemplos de gramática (sin id de tarjeta) ----------
export function exampleExercise(ex, siblings) {
  if (ex.jp.includes('→')) {
    const [from, to] = ex.jp.split('→').map(x => x.trim());
    const wrong = siblings.filter(x => x.jp.includes('→') && x !== ex).map(x => x.jp.split('→')[1].trim());
    const fake = readingVariants(reading(to)).slice(0, 2);
    const { options, correctIndex } = mc(to, uniqBy([...wrong, ...fake], x => reading(x)).filter(x => reading(x) !== reading(to)).slice(0, 3), x => ruby(x));
    return { kind: 'conj', graded: true, answer: `${ruby(from)} → ${ruby(to)}`, say: to,
      render: mcRender({ prompt: `Conjuga: ${esc(ex.es)}`, main: `<div class="jp-big">${ruby(from)} → ？</div>`, options, correctIndex, jpOptions: true }) };
  }
  const others = siblings.filter(x => x !== ex && !x.jp.includes('→'));
  const pool = others.length >= 3 ? others : [...others, ...sample(allSentences('ja'), 4).map(s => ({ jp: s.full, es: s.es }))];
  const { options, correctIndex } = mc(ex, sample(pool.filter(x => x.es !== ex.es), 3), x => esc(x.es));
  return { kind: 'example', graded: true, answer: `${ruby(ex.jp)}<br><span class="small">${esc(ex.es)}</span>`, say: ex.jp,
    render: mcRender({ prompt: '¿Qué significa?', main: `<div class="row"><div class="jp-big" style="font-size:1.5rem">${ruby(ex.jp)}</div>${sayBtn(ex.jp)}</div>`, options, correctIndex }) };
}

export function grammarIntro(g) {
  return {
    kind: 'intro', graded: false,
    render(el, done) {
      el.innerHTML = grammarHtml(g);
      done({ correct: true, info: true });
    },
  };
}
export function grammarHtml(g) {
  return `
    <div class="prompt">Gramática</div>
    <h2 style="margin-top:0">${ruby(g.title)}</h2>
    <div class="grammar-pattern">${ruby(g.pattern)}</div>
    <div>${rubyHtml(g.explain)}</div>
    <div class="card soft">
      ${g.examples.map(e => `<div class="example">${sayBtn(e.jp.split('→').pop())}<div><div class="jp">${ruby(e.jp)}</div><div class="small muted">${esc(e.es)}</div></div></div>`).join('')}
    </div>
    ${g.real ? `<div class="note real">${rubyHtml(g.real)}</div>` : ''}`;
}

export function dialogueHtml(d) {
  return `
    <h2 style="margin-top:0">${esc(d.title)}</h2>
    <p class="muted">${esc(d.scene)}</p>
    <div class="row" style="margin-bottom:8px"><button class="btn small" data-play-dialogue>▶️ Escuchar diálogo</button></div>
    <div class="dialogue">
      ${d.lines.map(([who, jp, es]) => `<div class="line"><div class="who">${esc(who)}</div><div class="bubble"><div class="jp">${ruby(jp)}</div><div class="es">${esc(es)}</div></div>${sayBtn(jp)}</div>`).join('')}
    </div>
    ${d.real ? `<div class="note real">${rubyHtml(d.real)}</div>` : ''}`;
}

export function dialogueIntro(d) {
  return {
    kind: 'intro', graded: false,
    render(el, done) { el.innerHTML = `<div class="prompt">Diálogo</div>` + dialogueHtml(d); done({ correct: true, info: true }); },
  };
}

/** Pregunta de comprensión sobre una línea del diálogo. */
export function dialogueLineExercise(d) {
  const lines = d.lines.filter(l => l[1].length > 6);
  const line = pick(lines);
  const others = sample(d.lines.filter(l => l !== line), 3);
  const { options, correctIndex } = mc(line, others, x => esc(x[2]));
  return { kind: 'dlg-line', graded: true, answer: `${ruby(line[1])}<br><span class="small">${esc(line[2])}</span>`, say: line[1],
    render: mcRender({ prompt: `Escucha a ${esc(line[0])}: ¿qué dice?`, main: `<div class="row" style="margin:16px 0">${sayBtn(line[1])}</div>`, options, correctIndex, onShow: () => speak(line[1]) }) };
}

// ---------- Kana ----------
export function kanaRead(kana, all, script) {
  const wrongs = sample(all.filter(x => x.r !== kana.r), 3).map(x => x.r);
  const { options, correctIndex } = mc(kana.r, wrongs);
  return { kind: 'kana-read', cardId: `ja:k:${script}:${kana.k}`, graded: true, answer: `${kana.k} = ${kana.r}`, say: kana.k,
    render: mcRender({ prompt: '¿Cómo se lee?', main: `<div class="jp-huge">${kana.k}</div>`, options, correctIndex }) };
}
export function kanaPick(kana, all, script) {
  const wrongs = sample(all.filter(x => x.r !== kana.r), 3).map(x => x.k);
  const { options, correctIndex } = mc(kana.k, wrongs);
  return { kind: 'kana-pick', cardId: `ja:k:${script}:${kana.k}`, graded: true, answer: `${kana.r} = ${kana.k}`, say: kana.k,
    render: mcRender({ prompt: `Escucha y elige: «${esc(kana.r)}»`, main: `<div style="margin:12px 0">${sayBtn(kana.k)}</div>`, options, correctIndex, jpOptions: true, onShow: () => speak(kana.k) }) };
}
export function kanaExercise(kana, all, script) {
  return Math.random() < 0.5 ? kanaRead(kana, all, script) : kanaPick(kana, all, script);
}

/** Crea el ejercicio adecuado para una tarjeta del SRS. */
export function exerciseForCard(card, kanaLookup, kanjiLookup) {
  const [lang, type] = card.id.split(':');
  if (type === 'v') { const v = INDEX.vocab[card.id]; return v && vocabExercise(v); }
  if (type === 's') { const s = INDEX.sentences[card.id]; return s && sentenceExercise(s); }
  if (type === 'k' && kanaLookup) return kanaLookup(card.id);
  if (type === 'j' && kanjiLookup) return kanjiLookup(card.id);
  return null;
}
