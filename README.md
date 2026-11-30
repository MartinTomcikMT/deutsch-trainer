# Deutsch Trainer 2.1.2 – aktualizácia anglického rozhrania (rozpracovaná 2.x)

**Verzia 2.1.2** zodpovedá funkčne poslednému balíku predtým označenému `2.0.0-beta.3`. Zmena názvu neznamená doplnenie celého anglického slovníka ani dokončenie celej verzie 2.x. Je to aktuálna vývojová zostava.

## Číslovanie

- **2.1** – prvá verzia s anglickým rozhraním a pilotnou Lekciou 1 (predtým Beta 1).
- **2.1.1** – oprava zadania celých tvarov Präterita a Perfekta (predtým Beta 2).
- **2.1.2** – oprava nepreložených dynamických textov, zobrazovania slovníka a pokrytia EN (predtým Beta 3).
- **2.2** – nasledujúca funkčná etapa: doplnenie anglických prekladov a jazyková kontrola. Opravy v nej budú 2.2.1, 2.2.2 atď.

## Čo funguje v 2.1.2

- Prepínanie jazyka rozhrania **SK / EN** a nezávislé nastavenie prekladov **SK / EN**.
- Pôvodný slovenský slovník s približne **2 500** položkami; slovenský priebeh učenia zostáva oddelený od anglického.
- **150 anglických významov** prioritnej Lekcie 1 cez súbor `A2plus-EN-pilot-L1.json`.
- Nemecko-anglické cvičenia Duolinga pre 30 levelov Lekcie 1, ak bol EN balík importovaný.
- Opravené gramatické zadania: pri *sich anziehen* odpoveď `zog sich an` alebo `hat sich angezogen`, nie zavádzajúce prázdne miesto pred infinitívom.
- Anglické dynamické počítadlá, denné úlohy a štatistiky; chýbajúce EN preklady sa v slovníku označujú miesto skrývania záznamov.
- IndexedDB, zálohovanie, Duolingo, achievements a ďalšie funkcie 1.9.41.

## Čo ešte chýba

- Kompletné anglické významy: **150 / 2 500**, ďalších približne **2 350** ešte treba doplniť.
- Pri prioritnom učive Lekcií 2–8 je EN pokrytie iba čiastočné; ich anglický Duolingo ostáva uzamknutý.
- Kontrola všetkých anglických významov, variantov odpovedí, viet a zvyškov slovenských textov v dynamických stavoch.
- Cloud a OAuth sú až pre verziu 3.0.

**Upozornenie:** Súbor `A2plus-kompletny-slovnik-1-8-v2.json` obsahuje 2 500 položiek, ale nie 2 500 EN prekladov. Neinštaluj ho opakovane v očakávaní úplného anglického kurzu.

## Aktualizácia z 2.0.0-beta.3 / 2.1.1

1. V aktuálnej aplikácii dokonči rozpracovaný level a urob **Import a zálohy → Stiahnuť kompletnú zálohu**.
2. Nahraj aplikačné súbory ZIP-u do koreňa repozitára na GitHube (vrátane `i18n.js`, `app.js`, `index.html`, `sw.js` a ďalších). Nenahrádzaj databázu v prehliadači.
3. Otvor `https://martintomcikmt.github.io/deutsch-trainer/?v=2.1.2` a skontroluj štítok **v2.1.2**. Pri zobrazení starej verzie použi Ctrl+Shift+R.
4. Ak si už importoval `A2plus-EN-pilot-L1.json`, **neimportuj ho znova**. Ak nie, v sekcii importu použi tlačidlo pre doplnenie 150 anglických výrazov.
5. **Nevymazávaj IndexedDB ani údaje stránky.** Záloha chráni tvoju históriu, levely a rekordy.

## Kontroly tejto zostavy

Toto vydanie mení iba označenie verzie, cache kľúče a dokumentáciu oproti poslednej testovanej zostave. Zostavenie ZIP a statické kontroly súborov sú overené; fungovanie na konkrétnej používateľskej databáze nie je možné garantovať bez testu v jeho prehliadači.
