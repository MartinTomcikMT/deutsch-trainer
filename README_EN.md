# Deutsch Trainer 2.2.1 — English interface update

**Release type:** maintenance update for 2.2. It retains all lessons, the spaced repetition engine, Duolingo-style lessons, daily goals, achievements and the local database.

## What's new

All six main pages now have English interface text: Dashboard, My Vocabulary, Duolingo Mode, Custom Practice, Statistics and Import & Backups. The update also covers advanced practice filters, lesson selection, exercise instructions, progress counters, results, badges, achievements, help text, confirmation dialogs, validation and error messages. It provides an English ChatGPT import prompt, accessible form labels, an English browser title and an English PWA manifest description.

**Important distinction:** translating the interface does not translate every vocabulary entry. The current English content includes **407 unique expressions**, covering the **150 priority entries for each of Lessons 1–3**. English translations for Lessons 4–8 and the extended vocabulary are still incomplete.

## Update from 2.2

1. Finish any unfinished practice round.
2. Open **Import & Backups** and download a **complete JSON backup**.
3. Replace the application files in your GitHub Pages repository with the files in the release ZIP, including `index.html`, `i18n.js`, `app.js`, `extras.js`, `duo-game.js` and `sw.js`.
4. Open `https://martintomcikmt.github.io/deutsch-trainer/?v=2.2.1`. Verify the displayed version is `v2.2.1`.
5. Select **Interface: English**, and optionally **Translations: EN** for English-based German learning.
6. If English Lessons 1–3 were already imported in 2.2, **do not reimport the JSON pack**. Your saved vocabulary and progress are retained.

Do **not** clear site data, IndexedDB or the browser profile. Cloud accounts and cross-device sync are planned for 3.0, not this release.

## Starting without existing data

Import `A2plus-kompletny-slovnik-1-8-v2.json` to add the full 2,500-entry library, including the available English meanings. If you already have the original Slovak library, use the built-in **Import English Lessons 1–3** action instead; it fills missing fields without resetting study history.

See `USER_GUIDE_EN.md` for a complete page-by-page English user guide. Developer localization checks are in `tools/check-localization.cjs`.

## Validation

JavaScript syntax and a set of interface-label and dynamic-message translation checks were run. Browser interaction testing was unavailable in the execution environment, so all runtime states have not yet been verified in a real browser.
