# Deutsch Trainer 2.2 – anglické učivo, Lekcie 1–3

## Čo je nové

- **Anglické preklady pre všetkých 150 prioritných výrazov Lekcie 2 aj Lekcie 3** (Lekcia 1 zostáva plne pokrytá).
- Celkovo **407 unikátnych záznamov s anglickým významom** z existujúceho slovníka 2 500 záznamov. Ide o 450 priradení do prvých troch lekcií, ale slová opakované medzi lekciami nie sú vytvorené dvakrát.
- Nový súbor `A2plus-EN-priority-L1-L3.json` obsahuje prídavný import pre všetky tri lekcie. **Import nenahrádza používateľské údaje.** Doplňuje `en`, `exampleEn`, chýbajúce polia a spojenie s lekciami; existujúce ID, odpovede, odomknuté levely a štatistiky ostávajú.
- Aktualizované sú aj dva pôvodné slovníkové JSON súbory: `A2plus-kompletny-slovnik-1-8-v2.json` (2 500 výrazov; 407 s EN významom) a `A2plus-jadro-lekcie-1-8-v2.json` (1 050 unikátnych prioritných výrazov).
- Anglické učivo sa zobrazuje s pokrytím **jednotlivých lekcií 1–8**, nielen jedným číslom. Prázdne anglické preklady sa nevydávajú za pripravený kurz.
- V časti Import a zálohy je nové tlačidlo **Importovať angličtinu – Lekcie 1–3**; funguje aj v anglickom rozhraní.
- V anglickom rozhraní sú preložené aj dynamické informácie pri postupe cez Duolingo: úrovne, odomknutie, záverečné testy a základné hlásenia o učive.
- Zachované opravy verzií 2.1, 2.1.1, 2.1.2: jazyky SK/EN, otázky na Perfekt a Präteritum, zobrazenie všetkých záznamov vo slovníku, denné úlohy a achievements.

## Pokrytie anglického slovníka

| Lekcia | Prioritné anglické preklady |
| --- | ---: |
| 1 – Ausbildung und Tätigkeiten | 150 / 150 |
| 2 – Hobbys und Freizeit | **150 / 150** |
| 3 – Geld und Konsum | **150 / 150** |
| 4 – Arbeit und Beruf | iba čiastočne |
| 5 – Urlaub und Reisen | iba čiastočne |
| 6 – Tiere und Menschen | iba čiastočne |
| 7 – Wohnen und Essen | iba čiastočne |
| 8 – Politik und Technik | iba čiastočne |

**Dôležité:** 407 / 2 500 je počet unikátnych záznamov s EN významom, nie počet celkom naučených slov. Lekcie 4–8 zatiaľ **nie sú úplne preložené**. Ani preložené Lekcie 2–3 sa neodomknú skôr, než používateľ dokončí predchádzajúce lekcie vrátane záverečných testov.

## Aktualizácia z 2.1.2 bez straty progresu

1. V aktuálnej aplikácii **dokonči rozrobené kolo**.
2. Otvor **Import a zálohy → Stiahnuť kompletnú zálohu**. Ulož si záložný JSON na bezpečné miesto.
3. Rozbaľ ZIP a nahraj **všetky aplikačné súbory** do koreňa repozitára GitHub Pages (najmä `index.html`, `app.js`, `i18n.js`, `duo-game.js`, `sw.js`, `extras.js` a `styles.css`), spolu s `A2plus-EN-priority-L1-L3.json`.
4. Otvor `https://martintomcikmt.github.io/deutsch-trainer/?v=2.2` a over, že aplikácia zobrazuje **v2.2**. Pri starých súboroch použi Ctrl+Shift+R alebo tlačidlo „Obnoviť aplikáciu“.
5. **Ak máš už slovník v prehliadači:** prejdi do **Import a zálohy** a stlač **Importovať angličtinu – Lekcie 1–3**. Tým sa angličtina doplní k pôvodným položkám bez resetu; import môžeš bezpečne zopakovať. Neimportuj nanovo celý 2 500-položkový slovník len kvôli angličtine.
6. **Ak začínaš bez databázy:** naimportuj iba aktualizovaný `A2plus-kompletny-slovnik-1-8-v2.json`. Ten už obsahuje 407 anglických významov. Samostatný balík vtedy nepotrebuješ.
7. Nastav **Rozhranie / Interface: English** a **Preklady / Translations: EN**. Voľbou SK sa vrátiš k svojmu slovenskému učeniu.

**Neodstraňuj IndexedDB, údaje webovej lokality ani nepoužívaj tlačidlo Reset.** Nová verzia používa rovnakú databázu `deutsch-trainer-v1` a rovnaké identifikátory progresu; používateľské odpovede sa neukladajú do ZIP súborov.

## Obsah ZIP súboru

- Kompletná PWA aplikácia (HTML, CSS, JS, ikony, Service Worker)
- `A2plus-EN-priority-L1-L3.json` – prídavný balík pre existujúcu databázu
- `A2plus-kompletny-slovnik-1-8-v2.json` – kompletný slovník, 2 500 záznamov, 407 s EN
- `A2plus-jadro-lekcie-1-8-v2.json` – prioritný slovník, 1 050 unikátnych záznamov
- `A2plus-EN-pilot-L1.json` – starší 150-položkový balík z verzie 2.1 pre spätnú kompatibilitu (pre novú inštaláciu ho nepoužívaj)
- README a roadmapa

## Zostávajúce úlohy

Anglický slovník a rôzne alternatívne významy treba ďalej jazykovo kontrolovať pri reálnom používaní. Pokrytie Lekcií 4–8 a zvyšných výrazov nie je úplné. Cloud a Google OAuth patria až do verzie 3.0. Vlastné kurzy z PDF/JSON plánujeme v neskorších verziách.

## Verziovanie

- 2.1 – prvá SK/EN mutácia, pilot Lekcie 1
- 2.1.1 – úprava Perfekta/Präterita
- 2.1.2 – oprava dynamických textov a správne zobrazovanie nepreložených položiek
- **2.2 – rozšírenie na prioritné Lekcie 1–3**
- 2.2.1 – iba ak sa objaví menšia chyba v tejto verzii
- 2.3 – ďalšie lekcie a ďalšie anglické preklady
