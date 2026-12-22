# Škola

Česká aplikace pro studium na gymnáziu. Fyzika pro sextu: Molekulová fyzika (4 kapitoly, 16 příkladů) a Struktura a vlastnosti kapalin (povrchové napětí, kapilární tlak, kapilarita, roztažnost; 4 kapitoly, 14 příkladů).

## Spuštění

V kořenové složce projektu spusť

```bash
python3 -m http.server 3000 --bind 127.0.0.1
```

Otevři [localhost:3000](http://localhost:3000/). Není potřeba sestavení ani instalace balíčků. S vypnutým Firebase se všechny soubory včetně písem a vzorců načítají z místního serveru. Pro spuštění bez internetu musí být server dostupný na tvém počítači.

## Jak se učit

- **Přehled** ukazuje výsledky po kapitolách. Tlačítko Pokračovat tě v otevřené kartě vrátí k rozpracované kapitole. Kartičku se vzorcem otočíš kliknutím.
- **Výklad** propojuje pojmy, analogie, vzorce a příklady. Ve čtvrté kapitole můžeš měnit objem nebo teplotu a sledovat graf děje v ideálním plynu.
- **Procvičování** nabízí všechny příklady, jednotlivé kapitoly i opakování chybných příkladů. Každý příklad má samostatnou nápovědu a řešení. Zadej číslo v uvedené jednotce. Funguje například `12,5`, `101 325`, `3.35e22`, `3,35·10^22` nebo `3,35 × 10²²`. Tolerance je ±2 %. Neplatný zápis se nepočítá jako pokus.
- **Vzorce** obsahují vysvětlivky a odkazy na odpovídající části výkladu.
- **Hledání** otevři lupou nebo přes Ctrl+K (na Macu ⌘K). Funguje i bez diakritiky. Enter otevře první výsledek a Esc hledání zavře.

## Data a soukromí

Bez přihlášení se poslední výsledek každého příkladu ukládá do `localStorage` pod původním klíčem `skola-progress`. Použij stejný prohlížeč, adresu i port jako dřív, pokud chceš navázat na místní postup. Například data z portu 8000 nejsou dostupná na portu 3000. Světlý nebo tmavý vzhled se ukládá zvlášť. Rozepsané odpovědi a poslední kapitola zůstanou po obnovení stránky v téže kartě díky `sessionStorage`.

Při zapnutém Firebase se výsledky přihlášeného uživatele ukládají do jeho dokumentu ve Firestore. Místní výsledky se při přihlášení automaticky nepřenesou. Po odhlášení se znovu zobrazí místní postup.

## Testy

```bash
node test.mjs
```

Použij Node.js 22.7 nebo novější. Testy ověří zápis čísel, hranice tolerance, jedinečnost ID a výsledky příkladů vypočtené ze zadání.

## Přidání učiva

1. Pro nové téma přidej objekt do `topics` v `content/fyzika.js`. Další předmět ulož do vlastního souboru a přidej ho do `SUBJECTS` v `app.js`.
2. Text kapitol a příklady se vkládají jako důvěryhodné HTML. Používej jen obsah zkontrolovaný v repozitáři. Zápis vzorců pro KaTeX je `$...$` v textu nebo `$$...$$` na samostatném řádku.
3. Z bloku `<div class="box formula" data-name="Název vzorce">` s rovnicí mezi `$$` a vysvětlivkami se vytvoří položka přehledu i kartička. Volitelným polem `featuredFormula` lze vybrat výchozí kartičku.
4. Každý příklad má stálé a jedinečné `id`, zadání `text`, jednotku `unit`, číselný výsledek `answer`, nápovědu `hint` a postup `solution`. Změna ID by přerušila návaznost uložených výsledků.

## Použité knihovny a písma

Ve složce `assets/katex` je KaTeX 0.16.47 s automatickým převodem vzorců a písmy WOFF2 (licence MIT). Ve složce `assets/fonts` jsou písma Manrope a Source Serif 4 z Fontsource 5.3.2 (SIL Open Font License). Licenční texty jsou uloženy u příslušných souborů.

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
