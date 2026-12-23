import { gasGraph, initGasGraph } from './gas.js';
import { checkAnswer } from './check.js';
import { progress, signedIn, recordAnswer, initProgress, savedValue, saveValue } from './progress.js';
import { icon, diagram } from './icons.js';
import fyzika from './content/fyzika.js';
import chemie from './content/chemie.js';

const SUBJECTS = [fyzika, chemie];
const app = document.getElementById('app');
const nav = document.getElementById('nav');
const theme = document.getElementById('theme');
const dialog = document.querySelector('dialog');
const query = dialog.querySelector('input');
const results = document.getElementById('results');
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const pad = i => String(i).padStart(2, '0');
const count = (n, one, few, many) => `${n} ${n === 1 ? one : n >= 2 && n <= 4 ? few : many}`;
const exercises = n => count(n, 'příklad', 'příklady', 'příkladů');
const solved = list => list.filter(p => progress[p.id] === 'ok').length;
const failed = list => list.filter(p => progress[p.id] === 'fail').length;

// Readable text of notes with formulas: $\mathrm{H_2SO_4}$ becomes H2SO4.
const plain = s => s.replace(/\\cdot/g, '·').replace(/\}\s*\{/g, '/').replace(/\\[a-z]+/gi, '').replace(/[${}\\_^]/g, '').replace(/\s+/g, ' ').trim();

function math(root) {
  window.renderMathInElement?.(root, {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    throwOnError: false,
  });
}

function prepare(subject, topic) {
  const formulas = [];
  const problems = [];
  const sections = topic.sections.map((s, i) => {
    // Only trusted, local curriculum HTML goes into these templates.
    const template = document.createElement('template');
    template.innerHTML = s.body;
    const blocks = Array.from(template.content.children, (block, j) => {
      block.id = 'block-' + j;
      if (block.matches('.formula')) {
        const expressions = [...block.textContent.matchAll(/\$\$([\s\S]*?)\$\$/g)].map(match => match[1]);
        formulas.push({ title: block.dataset.name || s.title, chapter: i + 1,
          block: j, expression: expressions.join('\\qquad '), html: block.outerHTML });
      }
      return plain(block.textContent);
    });
    const items = s.problems.map((p, index) => ({ ...p, chapter: i + 1, number: problems.length + index + 1 }));
    problems.push(...items);
    return { ...s, number: i + 1, body: template.innerHTML, blocks, problems: items };
  });
  const cards = formulas.slice();
  const featured = cards.findIndex(f => f.expression === topic.featuredFormula);
  if (featured > 0) cards.unshift(...cards.splice(featured, 1));
  return { ...topic, subject, sections, problems, formulas, cards, base: `#/${subject.id}/${topic.id}` };
}

const topics = SUBJECTS.flatMap(s => s.topics.map(t => prepare(s, t)));
let topic;
let route;
let chapter;
let flashIndex = 0;

function readRoute() {
  const [subjectId, topicId, page, item] = location.hash.replace(/^#\/?/, '').split('/');
  const found = topics.find(t => t.id === topicId && t.subject.id === subjectId);
  // Home keeps the last topic, so the other tabs lead back to what was being studied.
  const next = found || topic || topics.find(t => t.base === savedValue('topic')) || topics[0];
  if (topic !== next) flashIndex = 0;
  topic = next;
  if (found) saveValue('topic', topic.base);
  chapter = topic.sections.find(s => s.number === Number(item));
  route = found ? page || 'prehled' : 'domu';
  if (route === 'kapitola' && !chapter) route = 'prehled';
  return item;
}

function navigation() {
  const practice = ['priklady', 'chybne', 'priklad'].includes(route);
  const items = [
    ['#/', 'home', 'Domů', route === 'domu'],
    [topic.base, 'book', 'Kapitoly', !practice && !['vzorce', 'domu'].includes(route)],
    [topic.base + '/priklady', 'pen', 'Procvičování', practice],
    [topic.base + '/vzorce', 'sigma', 'Vzorce', route === 'vzorce'],
  ];
  nav.innerHTML = items.map(([url, image, label, current]) =>
    `<a href="${url}" ${current ? 'aria-current="page"' : ''}>${icon(image)}${label}</a>`).join('');
}

function chapterLink(s) {
  const done = solved(s.problems);
  return `<a class="chapter panel" href="${topic.base}/kapitola/${s.number}">
    ${diagram(s.diagram)}
    <span class="chapter-title"><small>Kapitola ${pad(s.number)}</small><strong>${esc(s.title)}</strong></span>
    <span class="fraction ${done === s.problems.length ? 'complete' : ''}" aria-label="Vyřešeno ${done} z ${s.problems.length}">
      ${done === s.problems.length ? icon('check') : icon('pen')} ${done}/${s.problems.length}
    </span>
    ${icon('right')}
  </a>`;
}

function stats() {
  const { problems, base } = topic;
  const ok = solved(problems);
  const bad = failed(problems);
  const percent = problems.length ? Math.round(100 * ok / problems.length) : 0;
  return `<section class="stats panel">
    <h2>Tvůj pokrok</h2>
    <div class="overview">
      <div class="ring" style="--percent:${percent}%" aria-label="Vyřešeno ${percent} %"><strong>${percent}<span>%</span></strong></div>
      <dl>
        <dt class="success">Vyřešeno</dt><dd>${ok}</dd>
        <dt class="error">Chybně</dt><dd>${bad}</dd>
        <dt>Nevyzkoušeno</dt><dd>${problems.length - ok - bad}</dd>
      </dl>
    </div>
    ${bad ? `<a class="retry" href="${base}/chybne">${icon('rotate')}Zopakovat chybné (${bad})${icon('right')}</a>` : ''}
    <div class="storage">${icon('device')}${signedIn ? 'Postup v účtu Google' : 'Postup se ukládá v tomto zařízení'}</div>
  </section>`;
}

function flashcard() {
  const cards = topic.cards;
  const f = cards[flashIndex];
  return `<section class="flash panel">
    <div class="flash-head">${icon('cards')} Kartičky se vzorci
      <button class="icon" data-step="-1" aria-label="Předchozí kartička">${icon('left')}</button>
      <button class="icon" data-step="1" aria-label="Další kartička">${icon('right')}</button>
    </div>
    <button class="flip" aria-pressed="false">
      <span class="front${f.expression.includes('\\qquad') ? ' pair' : ''}">$$${f.expression}$$</span>
      <span class="back" hidden>${esc(f.title)}</span>
      <span class="flash-foot">${icon('rotate')} Otočit <span>${flashIndex + 1} / ${cards.length}</span></span>
    </button>
  </section>`;
}

// Where to go next in a topic, and how to call it.
function resume(t) {
  const lastNumber = Number(savedValue(t.base));
  const recent = t.sections.find(s => s.number === lastNumber);
  const unfinished = t.sections.filter(s => solved(s.problems) < s.problems.length);
  const last = unfinished.find(s => s === recent)
    || unfinished.find(s => s.problems.some(p => progress[p.id]))
    || unfinished[0] || t.sections[0];
  const started = recent || t.problems.some(p => progress[p.id]);
  return { last, url: `${t.base}/kapitola/${last.number}`,
    label: !unfinished.length ? 'Zopakovat učivo' : started ? 'Pokračovat' : 'Začít studovat' };
}

function topicLink(t) {
  const done = solved(t.problems);
  const total = t.problems.length;
  return `<a class="chapter panel" href="${t.base}">
    ${diagram(t.sections[0].diagram)}
    <span class="chapter-title"><strong>${esc(t.name)}</strong>
      <span class="counts">${count(t.sections.length, 'kapitola', 'kapitoly', 'kapitol')} · ${exercises(total)}</span>
      <span class="progress" style="--percent:${100 * done / total}%"></span></span>
    <span class="fraction ${done === total ? 'complete' : ''}" aria-label="Vyřešeno ${done} z ${total}">${done}/${total}</span>
    ${icon('right')}
  </a>`;
}

function home() {
  const all = topics.flatMap(t => t.problems);
  const { last, url, label } = resume(topic);
  return `<section class="hero">
    <div class="wrap">
      <div class="eyebrow">${icon(topic.subject.icon)}${esc(topic.name)}</div>
      <h1>${esc(last.title)}</h1>
      <div class="metadata"><span>${icon('check')}Vyřešeno ${solved(all)} z ${exercises(all.length)}</span></div>
      <div class="actions">
        <a class="button" href="${url}">${label} ${icon('arrow')}</a>
        <a class="button secondary" href="${topic.base}/priklady/${last.number}">${icon('pen')}Procvičovat</a>
      </div>
    </div>
  </section>
  <div class="wrap subjects">
    ${SUBJECTS.map(s => `<section class="chapters"><h2>${icon(s.icon)}${esc(s.name)}</h2>
      ${topics.filter(t => t.subject === s).map(topicLink).join('')}</section>`).join('')}
  </div>`;
}

function overview() {
  const { sections, base, problems, formulas } = topic;
  const { url, label } = resume(topic);
  return `<section class="wrap topic-head">
    <div class="eyebrow">${icon(topic.subject.icon)}${esc(topic.subject.name)}<i></i>${esc(topic.year)}</div>
    <h1>${esc(topic.name)}</h1>
    <div class="metadata">
      <span>${icon('book')}${count(sections.length, 'kapitola', 'kapitoly', 'kapitol')}</span>
      <span>${icon('pen')}${exercises(problems.length)}</span>
      <span>${icon('sigma')}${count(formulas.length, 'vzorec', 'vzorce', 'vzorců')}</span>
    </div>
    <div class="actions">
      <a class="button" href="${url}">${label} ${icon('arrow')}</a>
      <a class="button secondary" href="${base}/priklady">${icon('pen')}Procvičovat</a>
    </div>
  </section>
  <div class="wrap dashboard">
    <section class="chapters"><h2>Kapitoly</h2>${sections.map(chapterLink).join('')}</section>
    <aside>${stats()}${formulas.length ? flashcard() : ''}</aside>
  </div>`;
}

function crumb() {
  return `<a href="${topic.base}" class="crumb">${icon('left')}${esc(topic.name)}</a>`;
}

function contents(page) {
  return `<nav class="panel contents ${page}" aria-label="Kapitoly">
    <h2>Kapitoly</h2>
    ${topic.sections.map(s => `<a href="${topic.base}/${page}/${s.number}" ${s === chapter ? 'aria-current="page"' : ''}>
      <span>${pad(s.number)}</span>${esc(s.title)}</a>`).join('')}
    ${page === 'vzorce' ? `<a href="${topic.base}/vzorce" ${!chapter ? 'aria-current="page"' : ''}>${icon('sigma')}Všechny vzorce</a>` : ''}
  </nav>`;
}

function lesson() {
  const { base } = topic;
  saveValue(base, chapter.number);
  const next = topic.sections[chapter.number];
  return `<div class="wrap reading">
    ${contents('kapitola')}
    <article class="notes">
      ${crumb()}
      <div class="eyebrow">Kapitola ${pad(chapter.number)} / ${pad(topic.sections.length)}</div>
      <h1>${esc(chapter.title)}</h1>
      <div class="actions">
        <a href="${base}/priklady/${chapter.number}">${icon('pen')}Procvičit kapitolu</a>
        <a href="${base}/vzorce/${chapter.number}">${icon('sigma')}Vzorce</a>
      </div>
      ${chapter.body}
      <div class="actions end">
        <a class="button" href="${base}/priklady/${chapter.number}">${icon('pen')}Procvičit kapitolu</a>
        <a href="${next ? base + '/kapitola/' + next.number : base}">${next ? 'Další kapitola' : 'Zpět na přehled'}${icon('arrow')}</a>
      </div>
    </article>
  </div>`;
}

function reference(item) {
  const selected = topic.formulas.find((f, i) => item === 'f' + i);
  const list = selected ? [selected] : topic.formulas.filter(f => !chapter || f.chapter === chapter.number);
  return `<div class="wrap reading">
    ${contents('vzorce')}
    <article class="notes">
      ${crumb()}<h1>Přehled vzorců</h1>
      ${list.map(f =>
        `<section><h2>${esc(f.title)}</h2>${f.html}
          <a class="text-link" href="${topic.base}/kapitola/${f.chapter}/${f.block}">${icon('book')}Výklad v kapitole ${f.chapter}</a></section>`).join('')}
    </article>
  </div>`;
}

function problem(p) {
  const previous = ['ok', 'fail'].includes(progress[p.id]) ? progress[p.id] : '';
  const sci = Math.abs(Math.log10(Math.abs(p.answer))) >= 4;
  const help = sci ? 'např. 1,5e20' : 'např. 12,5';
  // iOS decimal keypad has no minus, "e" or "^", so those answers need the full keyboard.
  const mode = sci || p.answer < 0 ? 'text' : 'decimal';
  return `<article class="problem panel" data-id="${p.id}" data-state="${previous || ''}">
    <div class="problem-head"><h2>Příklad ${pad(p.number)}</h2>
      <a href="${topic.base}/kapitola/${p.chapter}">${icon('book')}Kapitola ${p.chapter}</a>
    </div>
    <p>${p.text}</p>
    <form>
      <label><input name="answer" value="${esc(savedValue(p.id))}" autocomplete="off" spellcheck="false" inputmode="${mode}"
        placeholder="${help}" aria-label="Odpověď na příklad ${p.number} ${esc(p.unit)}" aria-describedby="result-${p.id}">${esc(p.unit)}</label>
      <button class="button">Zkontrolovat</button>
    </form>
    <p id="result-${p.id}" class="result" role="status">${previous === 'ok' ? 'Vyřešeno ✓' : previous === 'fail' ? 'Minule chybně' : ''}</p>
    <div class="help">
      ${p.hint ? `<details><summary>Nápověda</summary><p>${p.hint}</p></details>` : ''}
      <details><summary>Řešení</summary><p>${p.solution}</p></details>
    </div>
  </article>`;
}

function filterBar() {
  const { base, problems, sections } = topic;
  const active = route === 'chybne';
  return `<span class="score">Vyřešeno ${solved(problems)} z ${problems.length}</span>
    <div class="filters">
      <a href="${base}/priklady" ${route === 'priklady' && !chapter ? 'aria-current="page"' : ''}>Vše (${problems.length})</a>
      <a href="${base}/chybne" ${active ? 'aria-current="page"' : ''}>Chybné (${failed(problems)})</a>
      <select id="chapter" aria-label="Procvičit podle kapitoly">
        <option value="${base}/priklady">Podle kapitoly</option>
        ${sections.map(s => `<option value="${base}/priklady/${s.number}" ${chapter === s ? 'selected' : ''}>Kapitola ${s.number} – ${esc(s.title)}</option>`).join('')}
      </select>
    </div>`;
}

function practice(item) {
  const { base, problems } = topic;
  let list = problems;
  if (route === 'chybne') list = problems.filter(p => progress[p.id] === 'fail');
  else if (route === 'priklad') list = problems.filter(p => p.id === item);
  else if (chapter) list = chapter.problems;
  return `<div class="wrap practice">
    ${crumb()}<h1>Procvičování</h1>
    <div class="filter-bar">${filterBar()}</div>
    <div class="instructions">Piš jen číslo, např. 1,5 nebo 3,2e22 (většinou ±2&nbsp;%).</div>
    ${list.length ? list.map(problem).join('') :
      `<p class="panel empty">${route === 'chybne' ? 'Žádné chybné příklady.' : 'Příklad nebyl nalezen.'} <a href="${base}/priklady">Zobrazit všechny příklady</a></p>`}
    ${chapter ? `<div class="actions end"><a href="${base}/kapitola/${chapter.number}">${icon('book')}Zpět k výkladu</a>
      ${topic.sections[chapter.number] ? `<a href="${base}/kapitola/${chapter.number + 1}">Další kapitola ${icon('arrow')}</a>` : crumb()}</div>` : ''}
  </div>`;
}

// The next unsolved exercise below this one, or the first one left above it.
function nextProblem(card) {
  const open = [...app.querySelectorAll('.problem:not([data-state="ok"])')];
  return open.find(other => card.compareDocumentPosition(other) & Node.DOCUMENT_POSITION_FOLLOWING) || open[0];
}

app.addEventListener('input', e => {
  if (e.target.name !== 'answer') return;
  const card = e.target.closest('.problem');
  saveValue(card.dataset.id, e.target.value);
  card.querySelector('.result').textContent = '';
  e.target.removeAttribute('aria-invalid');
});

app.addEventListener('submit', e => {
  e.preventDefault();
  const card = e.target.closest('.problem');
  const p = topic.problems.find(x => x.id === card.dataset.id);
  const input = e.target.elements.answer;
  const ok = checkAnswer(input.value, p.answer, p.tolerance, p.unit);
  const result = card.querySelector('.result');
  input.setAttribute('aria-invalid', String(!ok));
  if (ok === null) {
    result.textContent = 'Zadej číslo bez jednotky, třeba 12,5 nebo 1,2e3.';
    input.focus();
    return;
  }
  window.PocketAndroid?.answered(ok); // haptic feedback in the Android app
  const state = ok ? 'ok' : 'fail';
  saveValue(topic.base, p.chapter);
  recordAnswer(p.id, state);
  if (ok) {
    saveValue(p.id, '');
    input.blur(); // closes the on-screen keyboard so the result is visible
  }
  card.dataset.state = progress[p.id];
  result.textContent = ok ? 'Správně! ✓' : 'To nesedí. Zkus to znovu nebo použij nápovědu.';
  // Keep the checked exercise and its explanation visible even in the retry list.
  document.querySelector('.filter-bar').innerHTML = filterBar();
  if (route === 'chybne' && !failed(topic.problems)) {
    result.innerHTML = `Všechny chyby opraveny! ✓ <a href="${topic.base}">Zpět na přehled</a>`;
  } else if (ok && nextProblem(card)) {
    result.insertAdjacentHTML('beforeend', ` <button type="button" class="next">Další příklad ${icon('arrow')}</button>`);
  }
});

app.addEventListener('change', e => {
  if (e.target.matches('#chapter')) location.hash = e.target.value;
});

app.addEventListener('click', e => {
  const step = e.target.closest('[data-step]');
  const flip = e.target.closest('.flip');
  if (e.target.closest('.next')) nextProblem(e.target.closest('.problem'))?.scrollIntoView({ block: 'start' });
  if (step) {
    const n = topic.cards.length;
    flashIndex = (flashIndex + Number(step.dataset.step) + n) % n;
    step.closest('.flash').outerHTML = flashcard();
    math(app.querySelector('.flash'));
    app.querySelector(`[data-step="${step.dataset.step}"]`).focus({ preventScroll: true });
  }
  if (flip) {
    const back = flip.getAttribute('aria-pressed') === 'false';
    flip.setAttribute('aria-pressed', String(back));
    flip.querySelector('.front').hidden = back;
    flip.querySelector('.back').hidden = !back;
  }
});

// Back and forward return to the same scroll position; a new page starts at the top.
const scrolls = new Map();
let entry;
window.addEventListener('scroll', () => scrolls.set(entry, scrollY), { passive: true });

// Swipe through the flashcards.
let swipeX;
app.addEventListener('touchstart', e => { swipeX = e.target.closest('.flip') ? e.touches[0].clientX : undefined; }, { passive: true });
app.addEventListener('touchend', e => {
  const moved = e.changedTouches[0].clientX - swipeX;
  if (Math.abs(moved) < 50 || Number.isNaN(moved)) return;
  e.preventDefault(); // a swipe is not a tap, so do not flip the card
  app.querySelector(`[data-step="${moved < 0 ? 1 : -1}"]`)?.click();
});

function render(navigate = false) {
  const item = readRoute();
  navigation();
  switch (route) {
    case 'kapitola': app.innerHTML = lesson(); break;
    case 'vzorce': app.innerHTML = reference(item); break;
    case 'priklady':
    case 'chybne':
    case 'priklad': app.innerHTML = practice(item); break;
    case 'domu': app.innerHTML = home(); break;
    default: app.innerHTML = overview();
  }
  const graph = app.querySelector('[data-gas-graph]');
  if (graph) {
    graph.innerHTML = gasGraph();
    initGasGraph(graph);
  }
  math(app);
  // On phones the formula filter is a sideways strip; show the selected chapter.
  const strip = app.querySelector('.contents.vzorce');
  if (strip) strip.scrollLeft = strip.querySelector('[aria-current]').offsetLeft - strip.offsetLeft - 20;
  document.title = route === 'domu' ? 'Pocket' : app.querySelector('h1').textContent + ' · Pocket';
  entry = history.state?.entry;
  if (!entry) history.replaceState({ entry: entry = Date.now() }, '');
  if (navigate) {
    app.focus({ preventScroll: true });
    window.scrollTo(0, scrolls.get(entry) ?? 0);
  }
  if (route === 'kapitola' && !scrolls.has(entry)) {
    const block = location.hash.split('/')[5];
    document.getElementById('block-' + block)?.scrollIntoView();
  }
}

function updateTheme() {
  const light = document.documentElement.dataset.theme === 'light';
  theme.innerHTML = icon(light ? 'moon' : 'sun');
  theme.title = light ? 'Tmavý režim' : 'Světlý režim';
  theme.setAttribute('aria-label', theme.title);
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(document.body).backgroundColor;
  window.PocketAndroid?.setLight(light); // system bars in the Android app
}
theme.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('skola-theme', root.dataset.theme); } catch {}
  updateTheme();
};

const normalize = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
// Built on the first search: chapters, formulas, problems, then notes, so a direct match ranks above a passing mention.
let searchIndex;
function buildIndex() {
  const entry = (t, url, kind, title, text = '') => ({ url: `${t.base}/${url}`, kind: `${kind} · ${t.name}`, title,
    text: normalize(plain(`${kind} ${title} ${text}`)) });
  return [
    ...topics.flatMap(t => t.sections.map(s => ({ ...entry(t, `kapitola/${s.number}`, 'Kapitola ' + s.number, esc(s.title)), chapter: true }))),
    ...topics.flatMap(t => t.formulas.map((f, i) => entry(t, 'vzorce/f' + i, 'Vzorec', esc(f.title), f.expression))),
    ...topics.flatMap(t => t.problems.map(p => entry(t, 'priklad/' + p.id, 'Příklad ' + p.number, p.text))),
    ...topics.flatMap(t => t.sections.flatMap(s => s.blocks.map((block, i) => ({
      url: `${t.base}/kapitola/${s.number}/${i}`, kind: `Výklad · ${t.name}`, title: esc(s.title), block, text: normalize(block) })))),
  ];
}
function search() {
  const term = normalize(query.value);
  searchIndex ??= buildIndex();
  const seen = new Set(); // one result per chapter
  const found = searchIndex.filter(e => {
    if (term ? !e.text.includes(term) : !e.chapter) return false;
    const page = e.chapter || e.block !== undefined ? e.url.split('/').slice(0, 5).join('/') : e.url;
    return !seen.has(page) && seen.add(page);
  }).slice(0, 30);
  results.innerHTML = found.map(({ url, kind, title, block, text }) => {
    const at = text.indexOf(term);
    const excerpt = block === undefined ? '' :
      `<span class="excerpt">…${esc(block.slice(Math.max(0, at - 32), at + term.length + 45))}…</span>`;
    return `<a href="${url}"><small>${esc(kind)}</small>${title}${excerpt}</a>`;
  }).join('') || '<p>Nic nenalezeno. Zkus jiné slovo.</p>';
  results.scrollTop = 0;
  math(results);
}

const openSearch = document.getElementById('search');
openSearch.innerHTML = icon('search');
openSearch.onclick = () => {
  query.value = '';
  search();
  dialog.showModal();
  query.focus();
};
const closeSearch = dialog.querySelector('button');
closeSearch.innerHTML = icon('close');
closeSearch.onclick = () => dialog.close();
query.oninput = search;
dialog.querySelector('form').onsubmit = e => {
  e.preventDefault();
  results.querySelector('a')?.click();
};
dialog.onclick = e => {
  if (e.target === dialog || e.target.closest('a')) dialog.close();
};
document.addEventListener('keydown', e => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (dialog.open) query.select();
    else openSearch.click();
  }
});
document.querySelector('.skip').onclick = e => {
  e.preventDefault();
  app.focus();
};
window.addEventListener('hashchange', () => {
  dialog.close();
  render(true);
});
initProgress(render);
updateTheme();
render();
// The Android app already has every file on the device.
if (!window.PocketAndroid) navigator.serviceWorker?.register('sw.js').catch(() => {});
