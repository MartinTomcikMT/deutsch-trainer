# Deutsch Trainer — User Guide (English interface)

## 1. Interface language and translation language

The **Interface** selector chooses the language of menus, buttons, help, results and dialogs. The **Translations** selector chooses the language from which you learn German: `SK` (Slovak) or `EN` (English). These are separate preferences. Your app remembers both on your device. Switching translation languages may restart an unfinished practice round, so finish the round first.

The Slovak and English learning paths track lesson progress separately. Neither requires a Google account in this version. All study history remains stored in the browser's IndexedDB database.

## 2. Dashboard

The Dashboard shows total vocabulary entries, words due for review, accuracy, today's answers, new words and learning streaks. It also shows daily missions and shortcuts to Duolingo Mode, Custom Practice and Import & Backups.

## 3. My Vocabulary

Use the search field and filters to browse entries by lesson, type, topic and level. Each entry can contain German and Slovak meanings, an English meaning, grammar forms, examples and tags. Missing English translations are labelled rather than made up. You can add or edit entries using the form. When adding entries, the current data format still requires German (`de`) and Slovak (`sk`) fields for compatibility; the optional English field is `en`. The English ChatGPT import prompt can generate the compatible data for you.

## 4. Duolingo Mode

Select a lesson and proceed through levels. Each normal round has 15 tasks and requires at least 12 correct answers to advance. Tasks include translations, matching pairs, sentence building, word completion and grammar. New words are previewed before being tested. Mastered words and previously missed ones return in later rounds.

Each lesson's final exam contains 50 questions. You need at least 40 correct, including at least 6 grammar answers, to unlock the next lesson. An English-based lesson only becomes available when all 150 priority entries in that lesson have English meanings. All eight lessons now meet this data requirement after importing the English Lessons 1–8 pack.

## 5. Custom Practice

Choose any imported lesson, a vocabulary category, a question format and the number of questions. You can optionally include grammar, filter by textbook section, practise missed words or train all selected entries. This mode does not require unlocking levels.

## 6. Statistics and Achievements

Review your accuracy, new and mastered vocabulary, due items, daily activity, longest streak and daily challenges. The vocabulary achievement milestones progress through 100, 250, 500, 1,000, 1,500, 2,000 (Gold) and 2,500 (Diamond) genuinely mastered expressions. Mastery requires successful typed translation in both directions on more than one day; tapping a multiple-choice answer alone is insufficient.

## 7. Import & Backups

Use this page to import a JSON vocabulary file, preview its contents, export a full backup, or reset progress and data. For existing users, select **Import English Lessons 1–5** to add the current English translations to the already imported Slovak library.

A **progress-only reset** keeps your vocabulary but clears learning history and level progress. **Delete all data** clears the full local library and progress. Both require confirmation. Before either action, download a complete backup and save it outside the browser.

## 8. Updating and troubleshooting

Finish a practice round, export a complete backup and upload the new release files. Then reload the app and check its version. If you see outdated labels, use **Refresh app** or your browser's hard refresh. Do not clear the site's storage to solve a language mismatch; it can erase your local progress.

## 9. Current limitations and future plans

The interface is available in Slovak and English. English priority vocabulary is now complete for all eight lessons (1,050 unique entries); extended vocabulary is still being translated. Cloud accounts, email-based and social sign-in will arrive in 3.0. Course switching and more language options are planned afterwards. Uploaded PDF-to-course generation is a later planned feature and is not included in 2.5.


## Learning path in version 2.5

Newly started lessons introduce individual word meanings first (four introductory levels), then gradually introduce phrases. Grammar forms are taught after a word has been practised correctly, with a short explanation. Harder sentence-building tasks only use phrases whose meanings have already been reinforced. The new **Separate learning skills** panel shows distinct items answered correctly at least once in vocabulary, grammar and sentence tasks. These counts do not claim long-term mastery.

If you started a lesson before 2.5, the original completed levels and saved word order are preserved by default. In the Duolingo lesson screen, choose **Use staged learning for remaining levels** to change the order of *unfinished* levels only, while retaining your completed levels and answer history. Create a full backup first.

Learning grammar across all pronouns and generating new sentence variations are planned for 2.6, not yet available.
