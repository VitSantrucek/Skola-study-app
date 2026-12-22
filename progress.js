import { FIREBASE_CONFIG } from './firebase-config.js';

const localKey = 'skola-progress';
const notice = document.getElementById('notice');
const authEl = document.getElementById('auth');
export let progress = {};
export let signedIn = false;
let save;
let sessionPrefix;

function warn(message) {
  notice.textContent = message;
}

function useLocal() {
  signedIn = false;
  sessionPrefix = 'skola-session:';
  progress = {};
  try {
    const data = JSON.parse(localStorage.getItem(localKey));
    if (data && typeof data === 'object' && !Array.isArray(data)) progress = data;
  } catch {
    warn('Uložený postup se nepodařilo načíst.');
  }
  save = () => {
    try {
      localStorage.setItem(localKey, JSON.stringify(progress));
    } catch {
      warn('Postup nelze uložit. Změny zůstanou jen do obnovení stránky.');
    }
  };
}

export function recordAnswer(id, state) {
  if (progress[id] === 'ok') return; // solved stays solved; a later wrong attempt only gets feedback
  progress[id] = state;
  save(id);
}

export function sessionValue(id) {
  try { return sessionStorage.getItem(sessionPrefix + id) || ''; }
  catch { return ''; }
}

export function saveSessionValue(id, value) {
  try {
    if (value) sessionStorage.setItem(sessionPrefix + id, value);
    else sessionStorage.removeItem(sessionPrefix + id);
  } catch { /* Private browsing may disable storage. */ }
}

async function useFirebase(onChange) {
  const base = 'https://www.gstatic.com/firebasejs/10.14.1/';
  const { initializeApp } = await import(base + 'firebase-app.js');
  const { getAuth, GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } = await import(base + 'firebase-auth.js');
  const { getFirestore, doc, getDoc, setDoc } = await import(base + 'firebase-firestore.js');
  const fb = initializeApp(FIREBASE_CONFIG);
  const auth = getAuth(fb);
  const db = getFirestore(fb);
  let revision = 0;

  onAuthStateChanged(auth, async user => {
    const current = ++revision;
    warn('');
    authEl.replaceChildren();
    const button = document.createElement('button');
    if (user) {
      const ref = doc(db, 'users', user.uid);
      const name = document.createElement('span');
      name.textContent = user.displayName || user.email;
      authEl.append(name);
      button.textContent = 'Odhlásit';
      button.onclick = () => signOut(auth).catch(() => warn('Odhlášení se nezdařilo.'));
      authEl.append(button);
      signedIn = true;
      sessionPrefix = 'skola-session:' + user.uid + ':';
      progress = {};
      // Keep attempts made while Firestore is loading. Never merge guest or other accounts.
      save = id => setDoc(ref, { progress: { [id]: progress[id] } }, { merge: true })
        .catch(() => {
          if (current === revision) warn('Synchronizace se nezdařila. Zkontroluj připojení.');
        });
      onChange();
      try {
        const snapshot = await getDoc(ref);
        if (current !== revision) return;
        progress = { ...snapshot.data()?.progress, ...progress };
      } catch {
        if (current === revision) warn('Postup z účtu se nepodařilo načíst.');
        return;
      }
    } else {
      useLocal();
      button.textContent = 'Přihlásit přes Google';
      button.onclick = () => signInWithPopup(auth, new GoogleAuthProvider())
        .catch(() => warn('Přihlášení se nezdařilo.'));
      authEl.append(button);
    }
    onChange();
  });
}

export function initProgress(onChange) {
  useLocal();
  if (FIREBASE_CONFIG) useFirebase(onChange).catch(() =>
    warn('Přihlášení není dostupné. Postup se ukládá v tomto prohlížeči.'));
  window.addEventListener('storage', event => {
    if (!signedIn && (event.key === localKey || event.key === null)) {
      useLocal();
      onChange();
    }
  });
}
