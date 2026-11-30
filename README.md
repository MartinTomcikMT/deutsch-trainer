# Deutsch Trainer 2.2.1 – kompletná anglická lokalizácia rozhrania

**Typ vydania:** opravná aktualizácia verzie 2.2. Zachováva jej učivo a všetky funkcie. **Nepotrebuje novú databázu ani opakovaný import slovníka.**

## Čo sa zmenilo

- Doplnené anglické texty na všetkých šiestich hlavných stránkach: Prehľad, Môj slovník, Duolingo, Vlastný tréning, Štatistiky a Import a zálohy.
- Doplnené formuláre, rozšírené možnosti tréningu, prepínače, výber lekcií, názvy kategórií, upozornenia, výsledky levelov, záverečné skúšky, achievements, denné úlohy a záznamy o sériách učenia.
- Doplnené chybové správy, potvrdzovacie okná, titulok stránky, prístupné popisy (`aria-label`), pomocné texty a dynamicky sa meniace počítadlá.
- Opravená lokalizácia pomocných textov pri gramatike, párovaní, skladaní viet, pri importe a pri vynulovaní dát.
- Tlačidlo pre prípravu ChatGPT importu poskytne **anglický prompt**, ak je zvolené anglické rozhranie. Z dôvodu spätnej kompatibility vyžaduje formát slovníka naďalej aj pole `sk` (AI môže preklad vytvoriť).
- Pridaná kompletná anglická používateľská dokumentácia `README_EN.md` a `USER_GUIDE_EN.md`, plus vývojová kontrola prekladov `tools/check-localization.cjs`.
- Verzia, odkazy na skripty a offline cache majú rovnaké označenie `2.2.1`.

## Obsah kurzov – bez zmeny

- Slovenská databáza: 2 500 výrazov podľa súčasného balíka.
- Anglické preklady: **407 unikátnych položiek**.
- Prioritné Lekcie 1, 2 a 3: **150/150 prekladov na lekciu**.
- Prioritné Lekcie 4–8: anglické preklady zatiaľ nie sú úplné.
- EN rozhranie **neznamená automaticky** preložený celý slovník. Preklad používateľského rozhrania a preklad učiva sú samostatné veci.

## Aktualizácia z 2.2

1. Dokonči rozpracované kolo.
2. V **Import a zálohy** stiahni kompletnú zálohu JSON.
3. Nahraj celý obsah ZIP do koreňa repozitára GitHub Pages (najmä `index.html`, `i18n.js`, `app.js`, `extras.js`, `duo-game.js`, `sw.js`).
4. Otvor `https://martintomcikmt.github.io/deutsch-trainer/?v=2.2.1` a skontroluj štítok `v2.2.1`.
5. Vyber **Interface: English**. Ak chceš učiť anglické preklady, vyber aj **Translations: EN**.
6. **Neimportuj znovu JSON**, pokiaľ máš z 2.2 už importovaný anglický balík Lekcií 1–3. Nevymazávaj dáta stránky a nepoužívaj Reset.

Aplikácia používa pôvodnú IndexedDB `deutsch-trainer-v1`, bez zmeny schémy. Progres slovenského aj anglického kurzu a achievements zostávajú v lokálnej databáze.

## Testovanie a limity

Kontrolovali sme syntax JavaScriptu, obsah ZIP, verzie cache, 323 samostatných textov/atribútov statického rozhrania a testovacie scenáre dynamických textov. **Živý test v prehliadači bol v tomto prostredí zablokovaný**, preto nemožno tvrdiť, že už bol odskúšaný každý interaktívny stav na používateľskom zariadení. Pri probléme použi kompletnú zálohu a uveď presnú stránku či text.

Preklad neprepisuje používateľské záznamy, nemecké slová ani pôvodné slovenské učivo. Slovenská dokumentácia je v tomto súbore, anglické návody v `README_EN.md` a `USER_GUIDE_EN.md`.

Ďalší plán: **2.3** – ďalšie lekcie a anglické preklady. **3.0** – cloud a viac možností prihlásenia. Prepínanie kurzov vlajkou sa pripraví po cloude, v **3.1**.
