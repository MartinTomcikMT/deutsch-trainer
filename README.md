# Deutsch Trainer 2.0.0-beta.2 – oprava gramatických otázok

## Čo sa opravilo oproti beta.1

- **Präteritum:** Namiesto nejednoznačného `er/sie/es ______ · sich anziehen` sa ako hlavný výraz zobrazuje iba infinitív `sich anziehen`. Pokyn vysvetľuje, že sa má napísať **kompletná odpoveď** `zog sich an` (bez podmetu).
- **Perfekt:** Rovnako sa jasne vyžaduje **kompletná odpoveď** `hat sich angezogen` vrátane pomocného slovesa a zvratného zámena.
- Rovnaká oprava platí pre slovenský aj anglický režim a pre Duolingo, záverečné skúšky i vlastný tréning. Vstupné pole pri týchto otázkach upozorňuje „Napíš celý slovesný tvar“.
- **Žiadna zmena hodnotenia ani databázy.** Uznávané správne odpovede, história, levely, SRS, achievements i dáta slovníka ostávajú zachované. Neopravujeme spätne zaznamenané chybné odpovede, keďže bez údajov o presnom zadanom texte nemožno bezpečne určiť, či vznikli pre nejasný pokyn.
- Na GitHube treba aktualizovať všetky aplikačné súbory vrátane `sw.js` kvôli správnej cache verzii. Pred aktualizáciou si stiahni kompletnú zálohu. **JSON znovu neimportuj.**

---

# Deutsch Trainer 2.0.0-beta.2 — English / Slovak bilingual pilot

**Status: first working beta of the 2.0 language adaptation. Not a complete, fully translated 2.0 release.**

Built on the verified 1.9.41 release. The app remains a local-first PWA for GitHub Pages; Supabase and Google sign-in are planned for 3.0.

## New in this beta

- **Interface language:** Slovak or English. Saved locally in the browser.
- **Translation language:** Slovak or English, independently of interface language.
- **English learning content:** 150 manually prepared English translations covering **the full priority set of Lesson 1** of *Begegnungen A2+*. Lesson 1 has 30 Duolingo levels and its final exam. Later English lessons are intentionally locked until their complete 150-entry sets are translated. Shared English vocabulary may already be available in Custom Practice.
- **New optional fields:** `en`, `exampleEn`, `alternativesEn`. The original `de`, `sk`, `article`, `plural`, `preterite`, `perfect`, `exampleDe`, and `exampleSk` remain supported. An existing JSON backup from version 1.9.41 is still readable.
- **Progress isolation:** Slovak lessons retain existing progress under their original keys. English lessons are stored separately (`en:lesson-1`). English recall responses go into `de_to_en` and `en_to_de` review modes. German grammar practice is shared.
- **Existing features retained:** 15-question levels, matching five pairs, missing words, sentence building, grammar (Perfekt / Präteritum / articles), final exams, daily tasks, achievements, backup, reset and spaced review.
- **One-click import:** *Import & backups → Add English Lesson 1 (150)* merges English translations into the existing dictionary, without deleting recorded Slovak progress.

## Included files

- The full PWA: `index.html`, `styles.css`, `app.js`, `spaced.js`, `duo-game.js`, `extras.js`, `i18n.js`, `sw.js`, `manifest.webmanifest`, `icons/`, `.nojekyll`.
- `A2plus-EN-pilot-L1.json` — only 150 bilingual entries of Lesson 1. Best for adding English translations to an existing Slovak dictionary. Also used by the one-click import button.
- `A2plus-kompletny-slovnik-1-8-v2.json` — all 2,500 existing entries in Slovak; 150 additionally contain English translations. Use only if creating a new dictionary.
- `A2plus-jadro-lekcie-1-8-v2.json` — 1,050 distinct priority entries; 150 additionally contain English translations.
- `ukazkove-slovicka.json` — original demo vocabulary, not needed when you import the course.

**Do not import all the JSON files one after another.** If the full Slovak dictionary is already installed, use the built-in English Lesson 1 button, or import only `A2plus-EN-pilot-L1.json`.

## Safe update from 1.9.41

1. Finish any unfinished practice session in the currently deployed application.
2. In **Import a zálohy**, download **Stiahnuť kompletnú zálohu**. Keep the JSON outside the browser.
3. Unzip the release. Replace the application files in the **root** of GitHub repository `MartinTomcikMT/deutsch-trainer`. **Also upload the new `i18n.js` and `A2plus-EN-pilot-L1.json`**. Preserve `icons/`.
4. Open `https://martintomcikmt.github.io/deutsch-trainer/?v=2.0.0-beta.2` and verify the version label.
5. In **Import a zálohy / Import & backups**, select **Add English Lesson 1 (150)**. This **merges** English data into your current entries; it does not overwrite your stored review results.
6. In the top navigation choose **Interface: English** and **Translations: EN** to test English → German and German → English; switch back to Slovak translations to keep studying in your original Slovak course.
7. **Never clear site data / IndexedDB to update.** Do not use the reset controls unless you deliberately want to start again.

## Known limitations in beta.1

- English meanings are available for **150 out of 2,500** records, covering Lesson 1; lessons 2–8 need additional expert-reviewed English translations and example sentences. Do not release this beta as a complete English A2+ course.
- Most primary navigation and controls have English UI text, but a number of detailed dynamic feedback messages, achievements and topic names still display Slovak. These are slated for subsequent 2.0 updates.
- Uploaded import JSON still requires German `de` and Slovak `sk` as the baseline. Truly language-neutral course data, arbitrary target languages and private custom courses are planned for 4.0; this release only adds optional English fields to the existing schema.
- English grammatical answers and German morphology share their grammar statistics with Slovak study, while English/Slovak translation recall and lesson unlocks are separate.
- The first English translations are manually curated for the course rather than produced by a live translation service. They are a usable **pilot**, not a complete linguistic audit of the full textbook.
- Google OAuth / Supabase will be addressed in version 3.0, not this beta.

## Test evidence

- JavaScript syntax checked on `app.js`, `i18n.js`, `spaced.js`, `duo-game.js`, `extras.js` and `sw.js`.
- Offline Chromium DOM and logic tests passed: English UI, exactly 150 / 30 levels for Lesson 1, later English lessons locked, phrase/sentence/choice game construction, recognition of English answers, separation of English versus Slovak SRS counters, merge preserving original entry identity and Slovak progress.
- **Live IndexedDB migrations, service-worker caching and full site navigation were not end-to-end tested** because this container's Chromium browser blocks navigation to localhost and file URLs. A backup and a first-person check after deployment are still required.

## Next steps to 2.0 stable

1. Translate and review priority **Lessons 2–8** to English (remaining 7 × 150 lesson assignments, accounting for shared vocabulary). Add accurate English example sentences and synonyms.
2. Localize dynamic feedback, achievements, filter tags and admin actions fully in English.
3. Add language-specific end-to-end tests, import/migration regression tests, and mobile interaction checks.
4. Audit scoring and progress separation for both learning languages in all question formats.
5. Publish stable **2.0** only when both language versions can complete all eight chapters.
