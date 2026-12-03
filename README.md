# Deutsch Trainer 2.5 – nový systém postupného učenia

**Verzia 2.5** rozširuje existujúcu aplikáciu 2.4. Všetky slovníky, offline PWA, oba prekladové smery, 15-otázkové kolá, 50-otázkové záverečné testy, denné úlohy a achievements zostávajú zachované. Nevyžaduje sa nový import slovníka ani založenie cloudu.

## Čo je nové

1. **Oddelenie jazykových schopností.** Nový modul `learning-model.js` rozlišuje `vocabulary` (význam/preklad), `grammar` (tvary/členy) a `sentence` (skladanie či dopĺňanie viet). Nové záznamy odpovedí ukladajú `skill` a `taskKind` popri pôvodnom `kind`, aby zostali kompatibilné so staršími verziami.
2. **Nové poradie pri začatí kurzu.** Prvé štyri levely každého *nového* kurzu používajú prioritne samostatné slovíčka, slovesá a podstatné mená. Frázy sa pridávajú postupne od piateho levelu; všetkých 150 pôvodných položiek v lekcii zostáva dostupných. **Nie je to nová učebnica A0** – pracujeme stále s A2+.
3. **Nové otázky majú predpoklady.** Gramatické cvičenia sa vyberajú zo slov, ktorých význam sa už aspoň raz úspešne precvičil. Skladanie/dopĺňanie viet sa sprístupní po aspoň dvoch úspešných odpovediach na význam príslušnej frázy. Tým sa neznáme vety neťahajú dopredu z celej lekcie.
4. **Stručné vysvetlenia gramatiky** pri prvom stretnutí s Perfektom, Präteritom, členmi, datívom, akuzatívom a množným číslom. Odpovede ostávajú napr. `zog sich an` či `hat sich angezogen`; všetky osoby začneme systematicky skúšať v 2.6.
5. **Nový prehľad zručností.** V Duolingu uvidíš osobitne, pri koľkých výrazoch si aspoň raz správne precvičil význam, gramatiku alebo použitie vo vete. Nie sú to výsledky plného osvojenia a nespájajú sa s achievementmi za dlhodobé zvládnutie.
6. **Bezpečný prechod starších používateľov.** Ak už máš uložený Duolingo postup, doterajšie levely a poradie výrazov zostanú **automaticky nezmenené**. Ak chceš nový systém aj vo svojej rozpracovanej lekcii, v jej prehľade klikni **„Zapnúť postupné učenie pre zostávajúce levely“**. Zmení sa len poradie budúcich levelov; dokončené zostávajú identické a tvoj progres sa nevymaže.
7. **Oddelenie slovenského a anglického progresu.** Nové zručnosti i výber úloh rešpektujú aktuálny jazyk prekladu. Staré údaje bez označenia jazyka sa vyhodnocujú ako slovenské; neprisudzujeme ich automaticky anglickému kurzu.

## Aktualizácia z 2.4 / 2.3.1

1. Dokonči aktuálne rozpracované kolo.
2. V aplikácii otvor **Import a zálohy → Stiahnuť kompletnú zálohu**. Je to dôležité aj pred voliteľným preusporiadaním levelov.
3. Nahraj obsah celého ZIP do koreňa repozitára GitHub Pages. **Nový súbor `learning-model.js` je povinný**, rovnako ako aktualizované `index.html`, `app.js`, `duo-game.js`, `i18n.js`, `styles.css`, `sw.js`.
4. Otvor `https://martintomcikmt.github.io/deutsch-trainer/?v=2.5` a over štítok `v2.5`. Ak zostane stará verzia, použi **Refresh app** alebo Ctrl+Shift+R; **nevymazávaj IndexedDB ani údaje stránky**.
5. Ak si predtým importoval anglický balík z 2.4, **JSON nemusíš importovať znova**. Ak nie, v importe zostáva jeden anglický balík pre Lekcie 1–8.

## Ako čítať ukazovatele

- **Význam slov**: počet rôznych položiek s aspoň jednou správnou odpoveďou na význam alebo preklad.
- **Gramatické tvary**: počet rôznych slovies či podstatných mien s aspoň jednou správnou gramatickou odpoveďou.
- **Použitie vo vetách**: počet rôznych fráz s aspoň jednou správnou úlohou na doplnenie či poskladanie vety.
- Na rozdiel od achievements tieto počítadlá **netvrdia, že si už slovo trvalo osvojil**. Predchádzajúce vety zo starých verzií sa spätne neoznačujú ako nová zručnosť, keď nemáme dôkaz, aký typ otázky sa zobrazil.

## Rozsah a obmedzenia

- Nemčina ↔ slovenčina: pôvodný kompletný slovník ~2 500 výrazov.
- Nemčina ↔ angličtina: **1 050** jedinečných prioritných záznamov, 150 v každej z 8 lekcií. **1 450 rozširujúcich** ešte potrebuje preklad; údaje sú totožné s 2.4.
- Automatické časovanie všetkých šiestich osôb, variabilné vety a plnohodnotná výkladová gramatika **nie sú súčasťou 2.5**; prvá adaptívna generácia týchto úloh je plánovaná na 2.6.
- Nový plán sa prejaví automaticky iba pri lekcii, ktorá ešte nemá uložené poradie výrazov. Pri existujúcom používateľovi použij spomínaný voliteľný prepínač.
- Účty, cloud, Google a e-mailové prihlasovanie zostávajú na 3.0.

## Automatické testy

Spusti `node tests/check-v25.cjs` a `node tools/check-localization.cjs`.

Testované: stavba všetkých 30 úrovní vo všetkých ôsmich lekciách pre SK a EN, 150 výrazov bez straty, úvodné levely bez nových fráz, zachovanie starého snapshotu a dokončených levelov, oddelené typy odpovedí a režimy SK/EN, vyhodnotenie pripravenosti viet a gramatiky, jednotné označenie verzie a JavaScript syntax.

**Obmedzenie testovania:** Interaktívne spustenie cez Chromium/Playwright bolo v tomto prostredí zablokované (`ERR_BLOCKED_BY_ADMINISTRATOR`). Nevyhlasujeme preto vizuálny ani migračný test na tvojej reálnej databáze za úspešne vykonaný. Pred aktualizáciou si odlož zálohu.
