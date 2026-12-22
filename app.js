import { gasGraph, initGasGraph } from './gas.js';
import { checkAnswer } from './check.js';
import { progress, signedIn, recordAnswer, initProgress, sessionValue, saveSessionValue } from './progress.js';
import { icon, diagram } from './icons.js';
import fyzika from './content/fyzika.js';

const SUBJECTS = [fyzika];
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
      return block.textContent.replace(/\s+/g, ' ').trim();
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
  const next = topics.find(t => t.id === topicId && t.subject.id === subjectId) || topics[0];
  if (topic !== next) flashIndex = 0;
  topic = next;
  chapter = topic.sections.find(s => s.number === Number(item));
  route = page || 'prehled';
  if (route === 'kapitola' && !chapter) route = 'prehled';
  return item;
}

function navigation() {
  const practice = ['priklady', 'chybne', 'priklad'].includes(route);
  const items = [
    [topic.base, 'grid', 'Přehled', !practice && route !== 'vzorce'],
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
    <span class="fraction ${done === s.problems.length ? 'complete' : ''}" aria-label="Vyřešeno ${done} ze ${s.problems.length}">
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
    <div class="storage">${icon('device')}${signedIn ? 'Postup v účtu Google' : 'Postup se ukládá v prohlížeči'}</div>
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

function overview() {
  const { sections, base, problems, formulas } = topic;
  const lastNumber = Number(sessionValue(base));
  const recent = sections.find(s => s.number === lastNumber);
  const unfinished = sections.filter(s => solved(s.problems) < s.problems.length);
  const last = unfinished.find(s => s === recent)
    || unfinished.find(s => s.problems.some(p => progress[p.id]))
    || unfinished[0] || sections[0];
  const started = recent || problems.some(p => progress[p.id]);
  const label = solved(problems) === problems.length ? 'Zopakovat učivo' : started ? 'Pokračovat' : 'Začít studovat';
  const switcher = topics.length > 1 ? `<select aria-label="Vybrat téma" id="topics">${topics.map(t =>
    `<option value="${t.base}" ${topic === t ? 'selected' : ''}>${esc(t.subject.name)} · ${esc(t.name)}</option>`).join('')}</select>` : '';
  return `<section class="hero">
    <div class="wrap">
      <div class="eyebrow">${icon('atom')}${esc(topic.subject.name)}<i></i>${esc(topic.year)}</div>
      <h1>${esc(topic.name)}</h1>
      <div class="metadata">
        <span>${icon('book')}${count(sections.length, 'kapitola', 'kapitoly', 'kapitol')}</span>
        <span>${icon('pen')}${exercises(problems.length)}</span>
        <span>${icon('sigma')}${count(formulas.length, 'vzorec', 'vzorce', 'vzorců')}</span>
      </div>
      <div class="actions">
        <a class="button" href="${base}/kapitola/${last.number}">${label} ${icon('arrow')}</a>
        <a class="button secondary" href="${base}/priklady">${icon('pen')}Procvičovat</a>
      </div>
    </div>
  </section>
  <div class="wrap dashboard">
    <section class="chapters">${switcher}<h2>Kapitoly</h2>${sections.map(chapterLink).join('')}</section>
    <aside>${stats()}${formulas.length ? flashcard() : ''}</aside>
  </div>`;
}

function crumb() {
  return `<a href="${topic.base}" class="crumb">${icon('left')}${esc(topic.name)}</a>`;
}

function contents(page) {
  return `<nav class="panel contents" aria-label="Kapitoly">
    <h2>Kapitoly</h2>
    ${topic.sections.map(s => `<a href="${topic.base}/${page}/${s.number}" ${s === chapter ? 'aria-current="page"' : ''}>
      <span>${pad(s.number)}</span>${esc(s.title)}</a>`).join('')}
    ${page === 'vzorce' ? `<a href="${topic.base}/vzorce" ${!chapter ? 'aria-current="page"' : ''}>${icon('sigma')}Všechny vzorce</a>` : ''}
  </nav>`;
}

function lesson() {
  const { base } = topic;
  saveSessionValue(base, chapter.number);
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
      <label><input name="answer" value="${esc(sessionValue(p.id))}" autocomplete="off" spellcheck="false" inputmode="${mode}"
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
    <div class="instructions">Piš jen číslo, například 1,5 nebo 3,2e22. Tolerance je ±2 %.</div>
    ${list.length ? list.map(problem).join('') :
      `<p class="panel empty">${route === 'chybne' ? 'Žádné chybné příklady.' : 'Příklad nebyl nalezen.'} <a href="${base}/priklady">Zobrazit všechny příklady</a></p>`}
    ${chapter ? `<div class="actions end"><a href="${base}/kapitola/${chapter.number}">${icon('book')}Zpět k výkladu</a>
      ${topic.sections[chapter.number] ? `<a href="${base}/kapitola/${chapter.number + 1}">Další kapitola ${icon('arrow')}</a>` : crumb()}</div>` : ''}
  </div>`;
}

app.addEventListener('input', e => {
  if (e.target.name !== 'answer') return;
  const card = e.target.closest('.problem');
  saveSessionValue(card.dataset.id, e.target.value);
  card.querySelector('.result').textContent = '';
  e.target.removeAttribute('aria-invalid');
});

app.addEventListener('submit', e => {
  e.preventDefault();
  const card = e.target.closest('.problem');
  const p = topic.problems.find(x => x.id === card.dataset.id);
  const input = e.target.elements.answer;
  const ok = checkAnswer(input.value, p.answer);
  const result = card.querySelector('.result');
  input.setAttribute('aria-invalid', String(!ok));
  if (ok === null) {
    result.textContent = 'Zadej číslo bez jednotky, třeba 12,5 nebo 1,2e3.';
    input.focus();
    return;
  }
  const state = ok ? 'ok' : 'fail';
  saveSessionValue(topic.base, p.chapter);
  recordAnswer(p.id, state);
  if (ok) saveSessionValue(p.id, '');
  card.dataset.state = progress[p.id];
  result.textContent = ok ? 'Správně! ✓' : 'To nesedí. Zkus to znovu nebo použij nápovědu.';
  // Keep the checked exercise and its explanation visible even in the retry list.
  document.querySelector('.filter-bar').innerHTML = filterBar();
  if (route === 'chybne' && !failed(topic.problems)) {
    result.innerHTML = `Všechny chyby opraveny! ✓ <a href="${topic.base}">Zpět na přehled</a>`;
  }
});

app.addEventListener('change', e => {
  if (e.target.matches('#topics, #chapter')) location.hash = e.target.value;
});

app.addEventListener('click', e => {
  const step = e.target.closest('[data-step]');
  const flip = e.target.closest('.flip');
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

function render(navigate = false) {
  const item = readRoute();
  navigation();
  switch (route) {
    case 'kapitola': app.innerHTML = lesson(); break;
    case 'vzorce': app.innerHTML = reference(item); break;
    case 'priklady':
    case 'chybne':
    case 'priklad': app.innerHTML = practice(item); break;
    default: app.innerHTML = overview();
  }
  const graph = app.querySelector('[data-gas-graph]');
  if (graph) {
    graph.innerHTML = gasGraph();
    initGasGraph(graph);
  }
  math(app);
  document.title = app.querySelector('h1').textContent + ' · Škola';
  if (navigate) {
    app.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
  if (route === 'kapitola') {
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
}
theme.onclick = () => {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
  try { localStorage.setItem('skola-theme', root.dataset.theme); } catch {}
  updateTheme();
};

const normalize = s => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().replace(/\s+/g, ' ').trim();
function search() {
  const term = normalize(query.value);
  const { base, sections, problems, formulas } = topic;
  const links = [];
  function add(url, kind, title, text = '') {
    if (!normalize(kind + ' ' + title + ' ' + text).includes(term)) return false;
    links.push(`<a href="${url}"><small>${kind}</small>${title}</a>`);
    return true;
  }
  const remaining = sections.filter(s => !add(`${base}/kapitola/${s.number}`, 'Kapitola ' + s.number, esc(s.title)));
  if (term) {
    for (const [i, f] of formulas.entries()) add(`${base}/vzorce/f${i}`, 'Vzorec', esc(f.title), f.expression);
    for (const p of problems) add(`${base}/priklad/${p.id}`, 'Příklad ' + p.number, p.text);
    // A direct match ranks above a passing mention in the notes.
    for (const s of remaining) {
      const index = s.blocks.findIndex(text => normalize(text).includes(term));
      if (index < 0) continue;
      const text = s.blocks[index];
      const at = normalize(text).indexOf(term);
      const excerpt = text.slice(Math.max(0, at - 32), at + term.length + 45).replaceAll('$', '');
      links.push(`<a href="${base}/kapitola/${s.number}/${index}"><small>Výklad · Kapitola ${s.number}</small>
        ${esc(s.title)}<span class="excerpt">…${esc(excerpt)}…</span></a>`);
    }
  }
  results.innerHTML = links.join('') || '<p>Nic nenalezeno. Zkus jiné slovo.</p>';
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
