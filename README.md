# Pocket

Česká aplikace pro studium na gymnáziu. Funguje bez internetu jako aplikace pro Android i jako web, který si přidáš na plochu.

- **Fyzika:** Molekulová fyzika (4 kapitoly, 16 příkladů), Struktura a vlastnosti kapalin (4 kapitoly, 14 příkladů).
- **Chemie:** Atom, vazba a názvosloví (4 kapitoly, 13 příkladů), Chemické výpočty (3 kapitoly, 12 příkladů), Průběh chemických reakcí (4 kapitoly, 13 příkladů).

## Instalace

- **Android (8.0 a novější):** zkopíruj `Pocket.apk` do telefonu, otevři ho a povol instalaci z tohoto zdroje. Aplikace nežádá žádná oprávnění a nic neposílá na internet.
- **iPhone, počítač:** otevři [web](https://vitsantrucek.github.io/Skola-study-app/) a zvol *Sdílet → Přidat na plochu*, v Chromu *Instalovat aplikaci*. Po prvním načtení funguje i bez internetu.

Aplikace a web mají každý svůj vlastní postup. Mezi sebou se nepřenáší.

## Sestavení APK

Potřebuješ JDK 17 nebo novější a Android SDK 36 (nejjednodušší je otevřít složku `android` v Android Studiu).

```bash
cd android
./gradlew assembleRelease   # výsledek: app/build/outputs/apk/release/app-release.apk
```

Web se do APK kopíruje při sestavení, takže se vše upravuje jen jednou v kořenové složce. Před vydáním nové verze zvyš `versionCode` v `android/app/build.gradle`.

**Podpisový klíč:** soubory `pocket.jks` a `keystore.properties` patří do složky `android`, ale nikdy do Gitu. Zálohuj si je. Aktualizace se nainstaluje přes starou verzi jen se stejným klíčem, jinak je nutné aplikaci odinstalovat a postup se smaže. Bez klíče se APK podepíše ladicím klíčem tvého počítače.

## Spuštění webu

V kořenové složce projektu spusť

```bash
python3 -m http.server 3000 --bind 127.0.0.1
```

Otevři [localhost:3000](http://localhost:3000/). Není potřeba sestavení ani instalace balíčků. S vypnutým Firebase se všechny soubory včetně písem a vzorců načítají z místního serveru.

## Jak se učit

- **Domů** ukazuje předměty a jejich témata. Tlačítko Pokračovat tě vrátí k rozpracované kapitole.
- **Kapitoly** ukazují obsah a výsledky zvoleného tématu. Kartičku se vzorcem otočíš kliknutím.
- **Výklad** propojuje pojmy, analogie, vzorce a příklady. Ve čtvrté kapitole molekulové fyziky můžeš měnit objem nebo teplotu a sledovat graf děje v ideálním plynu.
- **Procvičování** nabízí všechny příklady, jednotlivé kapitoly i opakování chybných příkladů. Každý příklad má samostatnou nápovědu a řešení. Zadej číslo v uvedené jednotce. Funguje například `12,5`, `101 325`, `3.35e22`, `3,35·10^22`, `3,35.10^22` nebo `3,35 × 10²²`. Uvedenou jednotku můžeš za číslo připsat. Tolerance je ±2 %, přísnější je tam, kde by jinak prošel i chybný výsledek. Neplatný zápis se nepočítá jako pokus.
- **Vzorce** obsahují vysvětlivky a odkazy na odpovídající části výkladu.
- **Hledání** otevři lupou nebo přes Ctrl+K (na Macu ⌘K). Prohledává všechny předměty a funguje i bez diakritiky. Enter otevře první výsledek a Esc hledání zavře.

## Data a soukromí

Bez přihlášení se poslední výsledek každého příkladu ukládá do `localStorage` pod původním klíčem `skola-progress`. Použij stejný prohlížeč, adresu i port jako dřív, pokud chceš navázat na místní postup. Například data z portu 8000 nejsou dostupná na portu 3000. Světlý nebo tmavý vzhled se ukládá zvlášť. Rozepsané odpovědi a poslední kapitola se ukládají také, takže zůstanou i po zavření aplikace.

Při zapnutém Firebase se výsledky přihlášeného uživatele ukládají do jeho dokumentu ve Firestore. Místní výsledky se při přihlášení automaticky nepřenesou. Po odhlášení se znovu zobrazí místní postup.

## Testy

```bash
node test.mjs
```

Použij Node.js 22.7 nebo novější. Testy ověří zápis čísel, hranice tolerance, jedinečnost ID výsledky příkladů vypočtené ze zadání, zápis všech vzorců a úplnost seznamu souborů pro režim bez internetu.

## Přidání učiva

1. Pro nové téma přidej objekt do `topics` v `content/fyzika.js` nebo `content/chemie.js`. Další předmět ulož do vlastního souboru, přidej ho do `SUBJECTS` v `app.js` a do `FILES` v `sw.js`.
2. Text kapitol a příklady se vkládají jako důvěryhodné HTML. Používej jen obsah zkontrolovaný v repozitáři. Zápis vzorců pro KaTeX je `$...$` v textu nebo `$$...$$` na samostatném řádku.
3. Z bloku `<div class="box formula" data-name="Název vzorce">` s rovnicí mezi `$$` a vysvětlivkami se vytvoří položka přehledu i kartička. Volitelným polem `featuredFormula` lze vybrat výchozí kartičku.
4. Každý příklad má stálé a jedinečné `id`, zadání `text`, jednotku `unit`, číselný výsledek `answer`, nápovědu `hint` a postup `solution`. Volitelné `tolerance` (např. `0.003`) zpřísní kontrolu. Změna ID by přerušila návaznost uložených výsledků.

## Použité knihovny a písma

Ve složce `assets/katex` je KaTeX 0.16.47 s automatickým převodem vzorců a písmy WOFF2 (licence MIT). Ve složce `assets/fonts` jsou písma Manrope a Source Serif 4 z Fontsource 5.3.2 (SIL Open Font License). Licenční texty jsou uloženy u příslušných souborů.

## Nastavení Firebase (přihlášení + synchronizace), jednorázově

Platí jen pro web. Aplikace pro Android je záměrně bez přístupu k internetu, takže se v ní přihlásit nedá.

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

Repozitář musí být veřejný (zdarma). **Settings → Pages → Source: Deploy from a branch → `main` / `(root)`**. Aplikace pak běží na https://vitsantrucek.github.io/Skola-study-app/. Když změníš něco ve složce `assets`, zvyš číslo `CACHE` v `sw.js`.
