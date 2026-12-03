# Deutsch Trainer 2.5 – staged learning and independent skill tracking

Version 2.5 builds on the complete bilingual priority content from 2.4 (150 German entries in each of eight lessons, 1,050 unique English translations). Your original 2,500-entry Slovak vocabulary, levels, achievements and IndexedDB progress remain intact.

## What's new

- **Vocabulary, grammar and sentences** are now recorded as separate skills. One correct sentence no longer claims that a verb is fully understood.
- For a **newly started lesson**, Levels 1–4 focus on individual expressions. Phrases are gradually introduced later. Existing completed levels and saved sequences are preserved.
- A harder sentence-building task is generated only after its phrase meaning was answered correctly at least twice. Grammar questions use words with previously successful meaning practice. Brief explanations accompany first-time grammar forms.
- A **separate skills panel** shows the distinct vocabulary, grammar and sentence items answered correctly at least once. These numbers **do not mean long-term mastery**.
- If you already started a lesson, use **Use staged learning for remaining levels** to opt into the new ordering for unfinished levels only; completed levels and answer history are untouched.

## Update safely

1. Complete your current round; export a **full backup** from Import & backups.
2. Upload all ZIP application files to your GitHub Pages repository, including the **new `learning-model.js`** and updated `index.html`, `app.js`, `duo-game.js`, `sw.js`, `i18n.js` and `styles.css`.
3. Open `?v=2.5` and verify the release badge. Do not clear browser site data.
4. You don't need to reimport the English vocabulary JSON if you already imported it in 2.4.

Full six-person conjugation exercises and new sentence generation are scheduled for version 2.6. Cloud accounts and email/Google authentication are planned for version 3.0. Automated JavaScript and question-generation checks passed. Browser testing was blocked by the test environment, so always make a backup before updating.
