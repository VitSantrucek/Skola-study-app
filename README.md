# Skola-study-app

Aplikace na učení pro gymnázium. Zatím: **Fyzika → Molekulová fyzika** (výklad + početní příklady s kontrolou výsledku).

Čistý web bez buildu: `index.html`, `app.js`, `check.js` (kontrola odpovědí), obsah v `content/`.

## Spuštění lokálně

```bash
python3 -m http.server 8000
```

Pak otevři http://localhost:8000. Bez Firebase běží v offline režimu (postup jen v prohlížeči).

## Testy

```bash
node test.mjs
```

## Přidání obsahu

- Nové téma: přidej objekt do `topics` v `content/fyzika.js`.
- Nový předmět: nový soubor v `content/` se stejnou strukturou a přidat ho do `SUBJECTS` v `app.js`.
- `id` příkladu se nesmí měnit (podle něj se ukládá postup). `answer` je číslo v jednotce `unit`; tolerance 2 %.
- Vzorce: KaTeX, `$...$` v textu, `$$...$$` na samostatném řádku.

## Nastavení Firebase (přihlášení + synchronizace), jednorázově

1. https://console.firebase.google.com → **Add project** (Google Analytics není potřeba).
2. **Build → Authentication → Get started → Sign-in method → Google → Enable**.
3. **Authentication → Settings → Authorized domains → Add domain**: `vitsantrucek.github.io`.
4. **Build → Firestore Database → Create database** (production mode, region `eur3`).
5. **Firestore → Rules**: vlož obsah souboru `firestore.rules` → **Publish**.
6. **Project settings (ozubené kolo) → Your apps → Web (`</>`)** → zaregistruj aplikaci, zkopíruj `firebaseConfig` a vlož ho do `firebase-config.js`:
   ```js
   export const FIREBASE_CONFIG = { apiKey: '...', authDomain: '...', projectId: '...', appId: '...' };
   ```
   Tyto hodnoty nejsou tajné; data chrání pravidla Firestore.

## Hosting (GitHub Pages)

Repozitář musí být veřejný (zdarma). **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**. Aplikace pak běží na https://vitsantrucek.github.io/Skola-study-app/.
