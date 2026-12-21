import { checkAnswer } from './check.js';
import { FIREBASE_CONFIG } from './firebase-config.js';
import fyzika from './content/fyzika.js';

const SUBJECTS = [fyzika]; // new subject = new file in content/ + add it here
const LOCAL_KEY = 'skola-progress';
const app = document.getElementById('app');
const authEl = document.getElementById('auth');

// progress: { [problemId]: 'ok' | 'fail' }, last attempt wins
let progress = {};
let save = () => {};
let user = null;

function useLocal() {
  progress = JSON.parse(localStorage.getItem(LOCAL_KEY) || '{}');
  save = () => localStorage.setItem(LOCAL_KEY, JSON.stringify(progress));
}

const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const problemsOf = topic => topic.sections.flatMap(s => s.problems);
const solvedCount = topic => problemsOf(topic).filter(p => progress[p.id] === 'ok').length;

function render() {
  const [subjectId, topicId, filter] = location.hash.replace(/^#\/?/, '').split('/');
  const subject = SUBJECTS.find(s => s.id === subjectId);
  const topic = subject?.topics.find(t => t.id === topicId);
  app.innerHTML = topic ? topicView(subject, topic, filter === 'chybne') : homeView();
  window.renderMathInElement?.(app, {
    delimiters: [{ left: '$$', right: '$$', display: true }, { left: '$', right: '$', display: false }],
    throwOnError: false,
  });
  window.scrollTo(0, 0);
}

function homeView() {
  const notice = FIREBASE_CONFIG ? (user ? '' : '<p class="notice">Přihlas se, aby se postup ukládal a synchronizoval mezi zařízeními.</p>')
    : '<p class="notice">Offline režim: postup se ukládá jen v tomto prohlížeči.</p>';
  return notice + SUBJECTS.map(s => `<h1>${esc(s.name)}</h1>` + s.topics.map(t => `
    <a class="card topic" href="#/${s.id}/${t.id}">
      <span><b>${esc(t.name)}</b><br><span class="muted">${esc(t.year)}</span></span>
      <span class="muted">${solvedCount(t)}/${problemsOf(t).length} vyřešeno</span>
    </a>`).join('')).join('');
}

function topicView(subject, topic, onlyFailed) {
  const failed = problemsOf(topic).filter(p => progress[p.id] === 'fail').length;
  const base = `#/${subject.id}/${topic.id}`;
  const head = `
    <a href="#/">← ${esc(subject.name)}</a>
    <h1>${esc(topic.name)}</h1>
    <p class="muted">${solvedCount(topic)}/${problemsOf(topic).length} vyřešeno · ${failed} chybně</p>
    ${onlyFailed ? `<a class="button secondary" href="${base}">Zobrazit vše</a>`
      : failed ? `<a class="button" href="${base}/chybne">Zopakovat chybné (${failed})</a>` : ''}`;
  if (onlyFailed) {
    const list = problemsOf(topic).filter(p => progress[p.id] === 'fail');
    return head + (list.length ? list.map(problemView).join('') : '<p class="card">Žádné chybné příklady. 🎉</p>');
  }
  return head + topic.sections.map(s => `
    <h2>${esc(s.title)}</h2>
    <div class="card">${s.body}</div>
    ${s.problems.map(problemView).join('')}`).join('');
}

function problemView(p) {
  const st = progress[p.id] || '';
  return `
    <div class="card problem ${st}" data-id="${p.id}">
      <p>${p.text}</p>
      <form>
        <input name="a" autocomplete="off" placeholder="${Math.abs(Math.log10(Math.abs(p.answer))) >= 4 ? 'např. 3,2e22' : 'např. 12,5'}" aria-label="Odpověď">
        ${p.unit ? `<span>${esc(p.unit)}</span>` : ''}
        <button>Zkontrolovat</button>
      </form>
      <p class="result ${st}">${st === 'ok' ? 'Vyřešeno ✓' : st === 'fail' ? 'Minule chybně' : ''}</p>
      <details><summary>Řešení</summary><p>${p.solution}</p></details>
    </div>`;
}

const allProblems = () => SUBJECTS.flatMap(s => s.topics.flatMap(problemsOf));

app.addEventListener('submit', e => {
  e.preventDefault();
  const card = e.target.closest('.problem');
  const p = allProblems().find(x => x.id === card.dataset.id);
  const ok = checkAnswer(e.target.a.value, p.answer);
  const result = card.querySelector('.result');
  if (ok === null) { result.className = 'result'; result.textContent = 'Zadej číslo (desetinná čárka i tečka jsou v pořádku).'; return; }
  progress[p.id] = ok ? 'ok' : 'fail';
  save(p.id);
  card.className = `card problem ${progress[p.id]}`;
  result.className = `result ${progress[p.id]}`;
  result.textContent = ok ? 'Správně! ✓' : 'Špatně. Zkus to znovu, nebo se podívej na řešení.';
});

async function useFirebase() {
  const base = 'https://www.gstatic.com/firebasejs/10.14.1/';
  const { initializeApp } = await import(base + 'firebase-app.js');
  const { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } = await import(base + 'firebase-auth.js');
  const { getFirestore, doc, getDoc, setDoc } = await import(base + 'firebase-firestore.js');
  const fb = initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(fb);
  const db = getFirestore(fb);

  onAuthStateChanged(auth, async u => {
    user = u;
    if (u) {
      const ref = doc(db, 'users', u.uid);
      progress = (await getDoc(ref)).data()?.progress || {};
      save = id => setDoc(ref, { progress: { [id]: progress[id] } }, { merge: true })
        .catch(err => alert('Uložení se nezdařilo: ' + err.message));
      authEl.innerHTML = `<span class="muted">${esc(u.displayName || u.email)}</span> <button class="secondary">Odhlásit</button>`;
      authEl.querySelector('button').onclick = () => signOut(auth);
    } else {
      // shortcut: signed-out progress stays in this browser and is not merged into the account on sign-in.
      useLocal();
      authEl.innerHTML = '<button>Přihlásit přes Google</button>';
      authEl.querySelector('button').onclick = () => signInWithPopup(auth, new GoogleAuthProvider())
        .catch(err => alert('Přihlášení se nezdařilo: ' + err.message));
    }
    render();
  });
}

window.addEventListener('hashchange', render);
useLocal();
if (FIREBASE_CONFIG) useFirebase().catch(err => { authEl.textContent = 'Firebase se nenačetl'; console.error(err); });
render();
