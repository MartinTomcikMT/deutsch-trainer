# Deutsch Trainer 2.3 – anglické Lekcie 1–5 + opravy lokalizácie

**Aktualizácia z 2.2.1.** Funguje lokálne, bez cloudovej databázy a bez prihlásenia.

## Novinky
- Anglické preklady všetkých 150 prioritných záznamov Lekcií 4 a 5, popri plných prioritných Lekciách 1–3.
- Súbor `A2plus-EN-priority-L1-L5.json` obsahuje 666 rôznych prioritných výrazov; niektoré sa opakujú medzi lekciami.
- Opravy dynamických anglických hlásení pri otázkach, vyhodnoteniach, párovaní, skladaní viet, štatistikách a denných úlohách.
- Kontrolný balík obsahuje pôvodných 2500 nemecko-slovenských položiek, pričom pôvodné ID, výrazy a slovensky uložené odpovede sa nemenia.
- Zachované existujúce otázky na Perfekt a Präteritum; nové slovníkové významy nemenia gramatické tvary.

## Aktualizácia bez straty progresu
1. Dokonči rozpracovaný level, následne cez `Import a zálohy` stiahni **kompletnú zálohu**.
2. Nahraj aplikačné súbory na GitHub Pages; nemení sa názov IndexedDB ani schéma.
3. Otvor `?v=2.3`, skontroluj označenie `v2.3`, prípadne vykonaj tvrdé obnovenie stránky.
4. Otvor `Import & backups` a klikni na **Import English Lessons 1–5**. Tento import je zlúčovací, nevymazáva historické dáta ani nezdvojuje výrazy.
5. Prepni `Translations: EN` a otvor Lekcie 4 alebo 5. Na odomknutie ďalšej lekcie stále platí záverečný test predchádzajúcej.

**Pozor:** samotné nahratie súborov neimportuje nové anglické významy do existujúcej lokálnej databázy. Nevymazávaj údaje stránky, ak nechceš stratiť progres.

## Pokrytie
- Lekcia 1: 150/150
- Lekcia 2: 150/150
- Lekcia 3: 150/150
- Lekcia 4: 150/150
- Lekcia 5: 150/150
- Lekcia 6: 24/150
- Lekcia 7: 17/150
- Lekcia 8: 25/150

Počet unikátnych preložených slovníkových záznamov: 666 / 2 500. Anglické lekcie 6–8 a rozširujúci slovník treba ešte doplniť.

## Kontrola
- `node tools/check-localization.cjs`: regresné testy dostupných prekladov.
- `tests/`: ukážkové prípady.
- Interaktívne prehliadačové testovanie nebolo dostupné (prostredie blokovalo lokálne načítanie stránok), preto nie je možné garantovať každý stav rozhrania.
- Aktuálne ešte nie je pripravené prihlásenie ani cloud; tie zostávajú v roadmape na 3.0.
