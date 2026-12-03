/* Deutsch Trainer 2.5 — UI language and translation language are independent. */
'use strict';
const DTI18N = (() => {
  const KEY_UI='dt-v2-interface-language',KEY_STUDY='dt-v2-study-language';
  function read(k){try{return localStorage.getItem(k)==='en'?'en':'sk';}catch{return 'sk';}}
  let ui=read(KEY_UI),study=read(KEY_STUDY);
  const translations={
    'TVÔJ ŠTUDIJNÝ PRIESTOR':'YOUR LEARNING SPACE','DNES':'TODAY','Odpovedanie':'Answer format','PREKLAD':'TRANSLATION','HOTOVO':'FINISHED','3 + bonus':'3 + bonus','VERSION 2.5 · A2+ a pokročilé učenie':'VERSION 2.5 · A2+ learning',
    'Rozhranie':'Interface', 'Preklady':'Translations','Slovenčina':'Slovak',
    'tvoja osobná nemčina':'your personal German trainer',
    'PRACOVNÝ PRIESTOR':'WORKSPACE','Prehľad':'Dashboard','Môj slovník':'My vocabulary',
    'Duolingo režim':'Duolingo mode','Vlastný tréning':'Custom practice','Štatistiky':'Statistics',
    'Import a zálohy':'Import & backups','Malý krok každý deň':'A small step every day',
    'Aj 10 minút pravidelného precvičovania posunie tvoju nemčinu ďalej.':'Even 10 minutes of practice every day will improve your German.',
    'Osobná učebnica':'My learning space','Obnoviť aplikáciu ↻':'Refresh app ↻','Lokálne úložisko':'Local storage',
    '+ Pridať záznam':'+ Add entry','Nový záznam':'New entry','Upraviť záznam':'Edit entry',
    'Súkromný lokálny režim':'Private local mode',
    'Slovíčka a pokrok sú uložené len v tomto prehliadači. Google účet a synchronizácia sú plánované na verziu 3.0.':'Vocabulary and progress are stored in this browser only. Google sign-in and sync are planned for version 3.0.',
    'Dnešné úlohy':'Today’s goals',
    'Denné úlohy':'Daily goals','🎯 Dnešné úlohy':'🎯 Today’s goals',
    'Každý deň tri splniteľné ciele, bez ručného odškrtávania':'Three achievable goals every day — tracked automatically',
    'INTELIGENTNÉ OPAKOVANIE':'SMART REVIEW','Moje denné':'My daily','Duolingo.':'Duolingo.',
    'Preklady oboma smermi, dopĺňanie fráz a návrat k slovám, ktoré ti ešte nejdú.':'Translation in both directions, sentence completion and review of difficult words.',
    'Spustiť učenie':'Start learning', 'Spustiť učenie →':'Start learning →',
    'RÝCHLY IMPORT':'QUICK START','a import.':'& import.','Vlastný tréning':'Custom practice',
    'Vyber si lekciu, slovíčka, frázy či slovesá a ľubovoľný počet otázok. Alebo pridaj nové učivo.':'Choose a lesson and vocabulary category, or add your own content.',
    'Nastaviť tréning →':'Set up practice →','Importovať nové slovíčka →':'Import vocabulary →',
    'Čo už máš v slovníku':'Your vocabulary at a glance','Prehľad tvojich študijných materiálov':'Overview of your learning materials',
    'Celý slovník →':'View all vocabulary →','Začni prvým slovíčkom':'Start with your first word',
    'Pridaj vlastný záznam alebo načítaj pripravené ukážkové dáta.':'Add your own entry or load sample data.',
    '+ Nové slovíčko':'+ New word','Načítať ukážky':'Load sample data',
    'TVÔJ OBSAH':'YOUR CONTENT','Slovíčka, frázy a slovesá s gramatikou na jednom mieste.':'Words, phrases, verbs and grammar in one place.',
    'Všetky lekcie':'All lessons','Všetky typy':'All types','Slovesá':'Verbs','Podstatné mená':'Nouns',
    'Frázy':'Phrases','Ostatné':'Other','Všetky témy':'All topics','Všetky úrovne':'All levels',
    'Hľadať po nemecky alebo slovensky...':'Search German, Slovak or English...',
    'Tip: klikni na Upraviť a doplň ďalšie tvary.':'Tip: select Edit to add grammatical forms.',
    'TVÔJ KAŽDODENNÝ TRÉNING':'YOUR DAILY LEARNING',
    'Každý level = 15 cvičení: päť nových výrazov, opakovanie problémových aj zvládnutých slov a pravidelná gramatika. Po všetkých leveloch nasleduje záverečný test z celej lekcie.':'Every level has 15 tasks: five new expressions, review of difficult and mastered vocabulary, and regular grammar. A final exam concludes each lesson.',
    'UČENIE · PRIPRAV SI DNEŠNÉ KOLO':'LEARNING · PREPARE TODAY’S ROUND',
    'Učivo, z ktorého sa mám učiť':'Choose your lesson',
    'Postup v učebnici (uzamknuté lekcie sa nedajú spustiť)':'Course progression (locked lessons are unavailable)',
    'Zapnúť postupné učenie pre zostávajúce levely':'Use staged learning for remaining levels',
    '1–10 · najprv význam slov, postupne gramatika a známe vety':'1–10 · word meanings first, then grammar and familiar sentences',
    'Tvoje úrovne v lekcii':'Your lesson levels','Postupné učenie:':'Staged learning:',
    'najprv význam slov, potom vysvetlené gramatické tvary a postupne známe frázy. Pri existujúcom progrese zostáva poradie levelov nezmenené.':'first learn word meanings, then guided grammar forms and gradually familiar phrases. Existing progress keeps its original level order.',
    'Duolingo mieša všetko:':'Duolingo mixes everything:',
    'podstatné mená, slovesá, ostatné slovíčka a frázy. Preklady, párovanie, skladanie viet, dopĺňanie slov, Perfekt, Präteritum, členy aj pády sa priebežne striedajú.':'nouns, verbs, vocabulary and phrases; translation, matching, sentence building, fill-in-the-blank and German grammar.',
    'Spustiť Duolingo tréning →':'Start Duolingo practice →',
    'Postupuj po úrovniach bez čakania dní.':'Progress through levels without waiting days.',
    'PRECVIČOVANIE PODĽA VÝBERU':'CUSTOM LEARNING',
    'Vyber ľubovoľnú lekciu bez zamykania. Typ učiva je záväzný: slovíčka = iba slovíčka, frázy = iba frázy. Gramatiku si zapni zvlášť v pokročilých možnostiach.':'Choose any lesson without unlocking. Select your vocabulary category; grammar is optional in advanced settings.',
    'NAJPRV NASTAV, POTOM SPUSŤ':'SET UP, THEN START','Čo si chceš precvičiť?':'What would you like to practise?',
    'Ktorá lekcia?':'Which lesson?','Učebnica / lekcia':'Textbook / lesson',
    'Čo chceš trénovať?':'What to practise?','Vyber jednu možnosť':'Choose one option',
    'Slovíčka':'Words','Podstatné mená + ostatné slová':'Nouns and other words',
    'Aj s členom der / die / das':'With der / die / das',
    'Iba významy; časy zvlášť':'Meanings only; tenses separately',
    'Frázy a vety':'Phrases and sentences','Užitočné spojenia a vety':'Useful phrases and sentences',
    'Ostatné slová':'Other words','Prídavné mená, príslovky...':'Adjectives, adverbs...',
    'Všetko':'Everything','Všetky typy záznamov':'All entry types',
    'Aký typ otázok?':'Question type', 'Smer prekladu / gramatika':'Translation direction / grammar',
    'Nemčina → slovenčina (odporúčané)':'German → translation language (recommended)',
    'Slovenčina → nemčina':'Translation language → German',
    'Oba smery (náhodne)':'Both directions (random)',
    'Začať môj tréning':'Start my practice',
    'Štatistiky a pokrok':'Statistics and progress',
    'História denných sérií':'Learning streak history','Posledných 7 dní':'Last 7 days',
    'Úspechy a odznaky':'Achievements and badges',
    'Čo potrebuješ ešte trénovať':'Words to review',
    'Importovať z ChatGPT':'Import from ChatGPT','Export celej databázy':'Export your database',
    'Ako fungujú aktualizácie?':'How updates work?',
    'Správa uložených údajov':'Manage saved data','Potvrdiť vymazanie':'Confirm reset',
    'Typ záznamu':'Entry type','Sloveso':'Verb','Podstatné meno':'Noun',
    'Fráza alebo veta':'Phrase or sentence','Ostatné slovíčko':'Other word',
    'Nemecky *':'German *','Slovensky *':'Slovak *','Člen':'Article',
    'Množné číslo':'Plural','Pomocné sloveso':'Auxiliary verb',
    'Úroveň':'Level','Kategórie (oddeľ čiarkou)':'Tags (comma-separated)',
    'Príklad – nemčina':'Example – German','Príklad – slovenčina':'Example – Slovak',
    'Poznámka':'Notes','Zrušiť':'Cancel','Uložiť záznam':'Save entry',
    'Nevyplnený':'Not set','Nevyplnené':'Not set',
    'Späť':'Back','Ďalšia otázka':'Next question','Skontrolovať odpoveď':'Check answer',
    'Skontrolovať vetu':'Check sentence','Vymazať výber':'Clear selection',
    'Neviem – ukáž odpoveď':'I don’t know — show answer',
    'Ďalšia otázka →':'Next question →','Upraviť':'Edit','Zmazať':'Delete',
    'Hotovo':'Complete','Teraz':'Current','Zamknuté':'Locked','Test teraz':'Final test','Zatiaľ nenahraté':'Not imported',
    'SPRÁVNY ČLEN':'CORRECT ARTICLE','MNOŽNÉ ČÍSLO':'PLURAL FORM',
    'PRÄTERITUM':'PRÄTERITUM','PERFEKT':'PERFEKT',
    'SPOJ 5 DVOJÍC':'MATCH 5 PAIRS','Nájdi päť správnych prekladov':'Match five correct translations',
    'POSKLADAJ VETU PO NEMECKY':'BUILD A GERMAN SENTENCE',
    'DOPLŇ SLOVO Z MOŽNOSTÍ':'CHOOSE THE MISSING WORD',
    'PREKLAD DO SLOVENČINY':'TRANSLATE INTO YOUR LANGUAGE',
    'PREKLAD DO NEMČINY':'TRANSLATE INTO GERMAN',
    'Vedel som':'I knew it','Nevedel som':'I didn’t know',
    'Správna odpoveď':'Correct answer','Správne!':'Correct!',
    'Dnes':'Today', 'Nové slová':'New words','Na opakovanie':'For review',
  };
  Object.assign(translations,{
  "TVÔJ ŠTUDIJNÝ PRIESTOR": "YOUR LEARNING SPACE",
  "Dnes si osvojíš niekoľko nových výrazov a zopakuješ tie, ktoré by si už mohol zabudnúť.": "Learn a few new expressions and revisit words you might be forgetting.",
  "Slovíčka a frázy": "Vocabulary and phrases",
  "Záznamov v tvojej knižnici": "Entries in your library",
  "Nové alebo pripravené na tréning": "New or due for practice",
  "Úspešnosť": "Accuracy",
  "Zo všetkých odpovedí": "Across all answers",
  "0 otázok": "0 questions",
  "z denného cieľa 15 odpovedí": "of your daily goal of 15 answers",
  "Prvýkrát precvičených slovíčok": "Words practised for the first time",
  "0 dní": "0 days",
  "Aktívna séria učenia": "Current study streak",
  "Nastaviť tréning": "Set up practice",
  "0 záznamov": "0 entries",
  "Zobraziť ďalšie záznamy ↓": "Show more entries ↓",
  "0 / 30 úrovní": "0 / 30 levels",
  "Na odomknutie ďalšej lekcie zvládni základný balík tejto lekcie.": "Finish the core content to unlock the next lesson.",
  "Každé kolo má": "Every round has",
  "15 cvičení": "15 exercises",
  ": 10 rôznorodých úloh a potom 5 opakovaní. Na ďalšiu úroveň potrebuješ": ": 10 varied tasks followed by 5 review tasks. To advance, you need",
  ". Po dokončení levelov musíš zvládnuť aj": ". After the levels, you must also pass the",
  "záverečný test (50 otázok)": "final test (50 questions)",
  ". Nové slová sa najprv ukážu s prekladom.": ". New words are shown with their meanings first.",
  "1–10 · nové slová, skladanie viet, dopĺňanie, párovanie a gramatika": "1–10 · new words, building sentences, fill-in-the-blank, matching and grammar",
  "11–15 · opakovanie chýb aj už známych slov": "11–15 · review of errors and known words",
  "Načítavam učivo…": "Loading lesson…",
  "Každá lekcia má približne 30 úrovní po päť výrazov. Po poslednej úrovni absolvuješ záverečný test, až potom sa odomkne ďalšia lekcia. Vlastný tréning zostáva bez obmedzení.": "Each lesson has about 30 levels, with five expressions per level. Pass the final test to unlock the next lesson. Custom practice has no restrictions.",
  "Kedy sa vrátia?": "When will words return?",
  "Chyby zopakuješ na konci aktuálneho kola a problematické výrazy sa vracajú aj v ďalších kolách.": "Mistakes return at the end of the current round, and difficult expressions come back in later rounds.",
  "Tréning sa spustí až po kliknutí na „Začať môj tréning“. Predvolené je nemecké slovo s členom → napísať slovenský význam.": "Practice starts after you click Start. By default, you translate a German word with its article into your selected language.",
  "Striedať oba smery prekladu": "Alternate both translation directions",
  "Präteritum (iba slovesá)": "Präteritum (verbs only)",
  "Perfekt (iba slovesá)": "Perfekt (verbs only)",
  "Hádať členy (iba podstatné mená)": "Choose articles (nouns only)",
  "Množné číslo (iba podstatné mená)": "Plural form (nouns only)",
  "Zmiešaná gramatika (voliteľne)": "Mixed grammar (optional)",
  "Ukážka:": "Example:",
  "der Beruf → [napíšeš po slovensky: povolanie]": "der Beruf → [write the meaning]",
  "Koľko otázok?": "How many questions?",
  "Počet otázok (ľubovoľné číslo)": "Number of questions (any number)",
  "Precvičiť všetky vybrané položky": "Practise all selected entries",
  "Pokročilé možnosti – gramatika, téma, časť učebnice": "Advanced options — grammar, topic and textbook section",
  "Chcem precvičovať aj gramatiku (Perfekt, Präteritum, členy, množné číslo)": "Include grammar (Perfekt, Präteritum, articles, plurals)",
  "Téma": "Topic",
  "Časť učebnice": "Textbook section",
  "Všetky časti A–D": "All sections A–D",
  "A · Témy a úlohy": "A · Topics and tasks",
  "B · Voliteľné učivo": "B · Optional content",
  "C · Gramatika a cvičenia": "C · Grammar and exercises",
  "D · Opakovanie": "D · Review",
  "Napísať odpoveď": "Type the answer",
  "Kartička – odkryť odpoveď": "Flashcard — reveal the answer",
  "Vybrať z 3 možností (pri prekladoch)": "Choose from 3 options (translation only)",
  "Výber záznamov": "Entry selection",
  "Všetky vybrané záznamy": "All selected entries",
  "Problematické slová": "Difficult words",
  "Začať môj tréning →": "Start my practice →",
  "Čím častejšie cvičíš, tým viac vieš.": "The more you practise, the more you learn.",
  "Pri každom zázname sa sledujú odpovede. Nesprávne zodpovedané slová sa vracajú skôr.": "Your answers are tracked for every entry. Incorrect answers return sooner.",
  "Filtre nemenia ani nemažú slovník. Vyberajú iba otázky do jedného tréningu.": "Filters do not change your vocabulary. They only select questions for this practice round.",
  "← Späť": "← Back",
  "Otázka 1 / 15": "Question 1 / 15",
  "✳ Duolingo · 1–10 učenie a pestré úlohy · 11–15 opakovanie chýb": "✳ Duolingo · 1–10 new and varied tasks · 11–15 reviews",
  "🌱 NOVÉ SLOVO · NAJPRV SI HO POZRI": "🌱 NEW WORD · LOOK AT IT FIRST",
  "Prečítaj si oba významy. Keď budeš pripravený, skúsiš ho preložiť bez pomôcky.": "Look at both meanings. When ready, try translating without help.",
  "Táto ukážka sa": "This preview",
  "nepočíta ako správna odpoveď": "does not count as a correct answer",
  "Už som si to pozrel – idem skúsiť →": "Got it — let me try →",
  "Tvoja odpoveď": "Your answer",
  "Veľké písmená, umlauty ani ß nie sú povinné (ß = ss).": "Capital letters, umlauts and ß are optional (ß = ss).",
  "= skontrolovať / ďalšia otázka.": "= check / next question.",
  "Skontrolovať": "Check",
  "Vyber správnu odpoveď z troch možností:": "Choose the correct answer from three options:",
  "Ak zatiaľ nevieš, vyber si možnosť a po odpovedi uvidíš správny preklad.": "Choose an option; the correct translation will be shown afterwards.",
  "Nájdi správne páry. Klikni najprv na nemecký, potom na slovenský výraz.": "Find the matching pairs. Select a German word, then its translation.",
  "Poskladaj nemeckú vetu z ponúknutých slov. Dve slová sú navyše.": "Build the German sentence from the tiles. Two words are extra.",
  "Klikni a odhaľ správnu odpoveď": "Click to reveal the correct answer",
  "✕ Nevedel som": "✕ I did not know",
  "✓ Vedel som": "✓ I knew it",
  "Výborne, tréning je za tebou!": "Well done — practice complete!",
  "Precvičiť znova": "Practise again",
  "Späť na prehľad": "Back to dashboard",
  "MOJE VÝSLEDKY": "MY RESULTS",
  "Prehľad odpovedí uložených v tomto prehliadači. Nové slovo znamená prvé precvičenie; osvojené slovo vyžaduje opakované úspechy.": "An overview of your answers stored in this browser. Mastery requires repeated correct recall across several days.",
  "Dnes otázok": "Questions today",
  "Úspešnosť —": "Accuracy —",
  "Osvojené": "Mastered",
  "Oba smery prekladu počas viacerých dní": "Both translation directions across multiple days",
  "Nové dnes": "New today",
  "Prvýkrát precvičené položky": "Entries practised for the first time",
  "Nové za 7 dní": "New in 7 days",
  "Už preberané, termín opakovania nastal": "Due for spaced review",
  "🔥 Aktuálna séria": "🔥 Current streak",
  "Počíta sa aj včerajšia aktivita, ak si dnes ešte necvičil": "Yesterday still counts if you have not practised today",
  "🏆 Osobný rekord": "🏆 Personal record",
  "Rekord sa po prerušení série nestráca": "Your record remains after breaking the streak",
  "📅 Denné výzvy": "📅 Daily challenges",
  "Tri úlohy denne; gramatika ako dobrovoľný bonus": "Three goals a day, with optional grammar bonus",
  "Načítavam tvoje rekordy…": "Loading your records…",
  "Počítajú sa automaticky z dnešných odpovedí. Splnený deň sa započítava do dlhodobých úspechov.": "Automatically calculated from today’s answers. Completed days count towards long-term achievements.",
  "Počet zodpovedaných otázok podľa dňa. Opakovaná otázka sa počíta znovu.": "Daily number of answered questions; repeated questions count again.",
  "Vyššie míľniky, zvládnutie všetkých slovies, fráz a podstatných mien, osobné rekordy a špeciálne výzvy.": "Advanced milestones, mastered verbs, phrases and nouns, records and special challenges.",
  "Najčastejšie nesprávne odpovede za všetky tréningy.": "Your most frequently missed expressions.",
  "English / Angličtina – pilot Lekcie 1": "English — Lesson 1 pilot",
  "Začni dvojjazyčný tréning importovaním 150 anglických významov. Import zachová existujúce slovenské slovíčka a výsledky.": "Start learning with 150 verified English meanings. Your existing Slovak vocabulary and progress are preserved.",
  "Add / Pridať English Lesson 1 (150)": "Add English Lesson 1 (150)",
  "PRENOS DÁT": "DATA MANAGEMENT",
  "Pridávaj slová cez ChatGPT a bezpečne si uchovaj svoju osobnú databázu.": "Add words with ChatGPT and manage your local database safely.",
  "01 · PRIPRAV ÚDAJE": "01 · PREPARE DATA",
  "Skopíruj náš pripravený prompt do ChatGPT. Výsledný JSON vlož sem alebo vyber súbor.": "Copy the prepared prompt into ChatGPT, then paste the JSON here or choose a file.",
  "◫ Skopírovať prompt pre ChatGPT": "◫ Copy ChatGPT prompt",
  "Vlož JSON z ChatGPT": "Paste ChatGPT JSON",
  "↑ Vybrať súbor .json": "↑ Choose .json file",
  "Skontrolovať import →": "Preview import →",
  "02 · ZÁLOHUJ": "02 · BACKUP",
  "Stiahni si všetky slovíčka, gramatické tvary aj históriu odpovedí. Tento súbor dokážeš kedykoľvek opäť importovať.": "Download your vocabulary, grammar forms and learning history. You can import the backup at any time.",
  "↓ Stiahnuť kompletnú zálohu JSON": "↓ Download complete JSON backup",
  "Nové položky sa pridajú. Pri existujúcich sa štandardne vyplnia len prázdne polia. Tvoje odpovede a progres sa nemažú.": "New entries are added and existing empty fields are filled. Answers and learning progress are preserved.",
  "Pozor:": "Important:",
  "Údaje sú zatiaľ len v tomto prehliadači. Pred resetom a väčšou aktualizáciou si stiahni kompletnú zálohu. Cloud a Google prihlásenie pridáme vo verzii 3.0.": "Data is stored only in this browser. Export a backup before resetting or major updates. Cloud sync and Google sign-in are planned for 3.0.",
  "03 · ZAČAŤ ODZNOVA": "03 · START OVER",
  "Chceš začať od prvého levelu? Nemusíš používať nastavenia Chrome. Vyber si, čo sa má vymazať.": "Start from Level 1 without opening browser developer tools. Choose what to reset.",
  "Vynulovať iba progres": "Reset progress only",
  "Odstráni odpovede, úspechy, štatistiky aj odomknuté levely. Slovník zostane.": "Removes answers, achievements, statistics and unlocked levels, but keeps vocabulary.",
  "↻ Začať učenie odznova": "↻ Start learning again",
  "Vymazať celú databázu": "Delete entire database",
  "Natrvalo odstráni slovíčka, importy aj všetok progres. Potom môžeš importovať nový slovník.": "Permanently deletes vocabulary, imports and progress. You can import a fresh course afterwards.",
  "✕ Vymazať všetky údaje": "✕ Delete all data",
  "Obe možnosti vyžadujú potvrdenie. Pred vymazaním si odporúčame stiahnuť JSON zálohu vyššie.": "Both options require confirmation. Export a backup before deleting.",
  "SPRÁVA DATABÁZY": "DATABASE MANAGEMENT",
  "Pre potvrdenie napíš": "To confirm, type",
  "Táto akcia sa nedá vrátiť späť bez vlastnej JSON zálohy.": "This action cannot be undone without a JSON backup.",
  "Vymazať": "Delete",
  "MOJA KNIŽNICA": "MY LIBRARY"
});
  // The original beta covered static labels, but not the counters and messages
  // generated after IndexedDB loads and after each exercise. Translate these too.
  Object.assign(translations,{
    'Dnešné úlohy':'Today’s goals',
    'Denné úlohy':'Daily goals',
    'Každý deň tri splniteľné ciele, bez ručného odškrtávania':'Three achievable goals every day — tracked automatically',
    'Nové úlohy každý deň o polnoci podľa miestneho času. Pokrok sa ukladá z odpovedí.':'New challenges every day at local midnight. Progress is based on your answers.',
    'Denný tréning':'Daily practice',
    'Presnosť':'Accuracy',
    'Pestré učenie':'Varied learning',
    'Gramatický bonus':'Grammar bonus',
    'odpovedí':'answers',
    'správnych odpovedí':'correct answers',
    'rôznych výrazov':'different expressions',
    'správnych tvarov':'correct forms',
    'Zodpovedá 0 z 2500 záznamov · zobrazených 0':'Matches 0 of 2,500 entries · showing 0',
    'Žiadne záznamy':'No entries',
    'Skús upraviť filtre alebo vyhľadávanie.':'Try adjusting the filters or search.',
    'Zatiaľ tu nič nie je. Pridaj prvé slovo alebo načítaj ukážky.':'Your library is empty. Add an entry or load sample data.',
    'Vyber možnosť z rozbaľovacieho zoznamu':'Select an option',
    'Aktuálne':'Current',
    'Táto lekcia je zamknutá alebo ešte nebola naimportovaná.':'This lesson is locked or has not been imported.',
    'Táto lekcia zatiaľ nemá všetkých 150 anglických prekladov. Naimportuj anglický balík Lekcií 1–8 alebo prepni Preklady na SK.':'This lesson does not yet have all 150 English meanings. Import the English Lessons 1–8 pack or switch Translations to SK.',
    'Na postup potrebuješ 12 z 15 správnych odpovedí. Na ďalšiu lekciu treba aj záverečný test.':'You need 12 of 15 correct answers to advance. The next lesson also requires a final test.',
    'Nové slová v tejto úrovni:':'New words in this level:',
    'Na opakovanie:':'For review:',
    'Slovesá v učive:':'Verbs in this lesson:',
    'Záverečný test':'Final exam',
    'anglické preklady chýbajú':'English translations missing',
    'zatiaľ nenahraté':'not imported',
    'čaká test':'exam required',
    'hotovo':'completed',
    'úrovní':'levels',
    'výrazov':'expressions',
    'Úroveň':'Level',
    'Lekcia':'Lesson',
    'Nové slová':'New words',
    'Dostupných otázok po filtrovaní:':'Available questions after filtering:',
    'Zadaj platný počet otázok (1 až 10 000).':'Enter a valid number of questions (1–10,000).',
    'Pre túto kombináciu nie sú otázky. Zmeň typ učiva alebo smer precvičovania.':'No questions are available for this combination. Try another category or direction.',
    'Pre túto kombináciu nie sú dostupné anglické preklady. Importuj ich v sekcii Import a zálohy alebo prepni na SK.':'No English translations are available for this selection. Import them in Import & backups or switch to SK.',
    'vybraný záznam':'selected entry',
    'vybrané záznamy':'selected entries',
    'vybraných záznamov':'selected entries',
    'dostupná otázka':'available question',
    'dostupné otázky':'available questions',
    'dostupných otázok':'available questions',
    'otázok':'questions',
    'otázky':'questions',
    'otázka':'question',
    'Spustí sa':'Starting',
    'Pozri si svoj pokrok':'Review your progress',
    'Všetky úrovne aj záverečný test sú hotové. Ďalšia lekcia je odomknutá.':'All levels and the final exam are complete. The next lesson is unlocked.',
    'Túto lekciu odomkneš dokončením predošlej lekcie.':'Finish the preceding lesson to unlock this one.',
    'Pre túto lekciu chýba učivo. Najprv importuj slovíčka.':'No study material is available for this lesson. Import vocabulary first.',
    'Návrat k slovám, ktoré si už vedel':'Revisit words you already know',
    'Správne odpovede:':'Correct answers:',
    'Zopakujeme si to ešte raz':'Let’s review that again',
    'Zopakujeme si to ešte raz.':'Let’s review that again.',
    'Ďalšia otázka →':'Next question →',
    'Množné číslo:':'Plural:',
    'napr. gehen':'e.g. gehen',
    'napr. die Bücher':'e.g. die Bücher',
    'Upraviť':'Edit',
    'Zmazať':'Delete',
    'Napíš celý slovesný tvar…':'Type the complete verb form…',
    'Zatiaľ žiadne chyby. Začni prvým tréningom.':'No mistakes yet. Start your first practice round.',
    'chyba':'mistake',
    'Denné výzvy':'Daily challenges',
    'Osvojená slovná zásoba':'Mastered vocabulary', '📚 Osvojená slovná zásoba':'📚 Mastered vocabulary',
    'v slovníku':'in your library',
    'Ďalší:':'Next:',
    'Diamant získaný!':'Diamond earned!',
    'Predchádzajúce série:':'Previous streaks:',
    'Zatiaľ nemáš uzavretú sériu. Tvoj rekord zostane zachovaný aj po prestávke.':'No completed streaks yet. Your record will be kept even if you take a break.',
    'Míľniky, rekordy, skutočne osvojené kategórie a špeciálne výzvy.':'Milestones, personal records, mastered categories and special challenges.',
    'Všetky úspechy':'All achievements',
    'úspechov':'achievements',
    'Výraz sa započíta až po opakovanom samostatnom správnom preklade oboma smermi aspoň v dvoch rôznych dňoch; výber z možností nestačí.':'An expression counts as mastered only after correct independent translation in both directions across at least two days; multiple-choice answers do not count.',
    'Bonus':'Bonus',
    'Zadanie':'Task',
    'Zobrazujem':'Showing',
    'Import dokončený:':'Import complete:',
    'Import sa nepodarilo dokončiť:':'Import failed:',
    'Databáza nie je dostupná.':'Database unavailable.',
    'Pre túto lekciu chýbajú anglické preklady.':'English translations are not available for this lesson.',
    'Neplatný počet otázok':'Invalid number of questions',
    '0 vybraných záznamov':'0 selected entries',
    '0 dostupných otázok':'0 available questions',
  });
  const topics={
    'Rozšírenie':'Extended vocabulary', 'Vlastné cvičné vety':'Practice sentences',
    'Doplnkové k téme':'Extra topic vocabulary', 'Kultúra, fotografia a kino':'Culture, photography and cinema',
    'Voľný čas':'Free time','Osobné údaje a predstavovanie':'Personal details and introductions',
    'Gramatika a cvičenia':'Grammar and exercises','Povolania a činnosti':'Jobs and activities',
    'Škola a vzdelávanie':'School and education','Krimi a polícia (voliteľné)':'Crime and police (optional)',
    'Práca a pracovný trh':'Work and the job market','Lotto, sny a želania':'Lottery, dreams and wishes',
    'Časovanie a Perfekt':'Conjugation and Perfekt','Denný režim a genitív':'Daily routines and genitive',
    'Rod a genitív':'Gender and genitive','Peniaze a výdavky':'Money and expenses',
    'Prídavné mená, príslovky a gramatické výrazy':'Adjectives, adverbs and grammar terms',
    'Životopis a skúsenosti':'CV and experience','Zvratné slovesá':'Reflexive verbs',
    'Zamestnanie a pracovný deň':'Employment and workday','Sprepitné a drahé mestá (voliteľné)':'Tipping and expensive cities (optional)',
    'Rodina a vzťahy':'Family and relationships','Bývanie a okolie':'Housing and neighbourhood',
    'Tovary a darčeky':'Goods and gifts','Zvieratá':'Animals','Vzhľad a povaha':'Appearance and personality',
    'Telefonovanie a termíny':'Phone calls and appointments','Vynálezy a zariadenia':'Inventions and devices',
    'Perfekt a minulé deje':'Perfekt and past events','Časové údaje':'Time expressions',
    'Doprava a cestovné problémy':'Transport and travel issues','Médiá a správy':'Media and news',
    'Obchodná korešpondencia':'Business correspondence','Životné prostredie a energia':'Environment and energy',
    'Vybavenie kancelárie':'Office equipment','Nábytok a vybavenie domácnosti':'Furniture and household items',
    'Bývanie a chuť jedla':'Home and food preferences','Domácnosť a bývanie':'Household and housing',
    'Médiá, ekológia a technika':'Media, ecology and technology','Obchodná komunikácia':'Business communication',
    'Telo a vzhľad':'Body and appearance','Voliteľné – pracovná kultúra':'Optional – workplace culture',
    'Ľudia, vzťahy a pocity':'People, relationships and feelings','Pocity, rady a správanie':'Feelings, advice and behaviour',
    'Reštaurácia a stravovanie':'Restaurants and eating out','Správy, politika a spoločnosť':'News, politics and society',
    'Ľudia a vzťahy':'People and relationships','Počasie a cestovanie':'Weather and travel',
    'Prídavné mená':'Adjectives','Záhrada a domáce práce':'Garden and household chores',
    'Jedlo a reštaurácia':'Food and restaurants','Počasie':'Weather','Denný režim':'Daily routine',
    'Pracovné činnosti':'Work activities','Názory a diskusia':'Opinions and discussion',
    'Vyjadrenie názoru':'Expressing opinions','Zvieratá a zdravie':'Animals and health',
    'Bývanie a práca doma':'Home and working from home','Časové príslovky':'Time adverbs',
    'Genitív':'Genitive','Doprava a orientácia':'Transport and directions',
    'Počasie a opis':'Weather and descriptions','Správy a ekológia':'News and ecology',
    'Životné prostredie':'Environment','Počasie a plánovanie':'Weather and planning',
    'Používanie techniky':'Using technology','Príslovky':'Adverbs','Trh práce':'Job market',
    'Opis a odporúčania':'Descriptions and recommendations','Zdvorilé žiadosti':'Polite requests',
    'Gramatika vo vetách':'Grammar in sentences','Záverečné opakovanie':'Final review',
    'Zvieratá a odporúčania':'Animals and recommendations',
    'Gramatika – čas a vedľajšie vety':'Grammar – time and subordinate clauses',
    'Gramatika – miesto a čas':'Grammar – place and time',
    'Gramatika – pasívum a účel':'Grammar – passive voice and purpose',
    'Voliteľné – hmyz a účinky jedu':'Optional – insects and venom effects',
    'Voliteľné – mestská záhrada':'Optional – urban garden',
    'Voliteľné – nemecké politické inštitúcie':'Optional – German political institutions',
    'Vyjadrovanie názoru':'Expressing an opinion','Predložky':'Prepositions',
    'Gramatika – porovnávanie a vzťažné vety':'Grammar – comparisons and relative clauses',
    'Gramatika – smer a prídavné mená':'Grammar – direction and adjectives',
    'Krajiny a národnosti':'Countries and nationalities',
    'Voliteľné – nemecké prírodné zaujímavosti':'Optional – German natural attractions',
    'Životopis':'Biography',
    'Časové výrazy':'Time expressions',
    'Dôležité slovesá z gramatického prehľadu':'Important verbs from the grammar overview',
    'Odlučiteľné slovesá':'Separable verbs',
    'Voliteľné – oslovovanie':'Optional – forms of address',
    'Čiastočne zvratné slovesá':'Partly reflexive verbs',
    'Film a voľný čas':'Films and leisure',
    'Množstvo':'Quantity','Rodinný stav':'Marital status',
  };
  Object.assign(translations,topics,{
    'Dnešná úspešnosť: —':'Today’s accuracy: —',
    'Týždenná úspešnosť: —':'Weekly accuracy: —',
    'Do úspechu sa rátajú všetky osvojené výrazy vrátane rozširujúcej slovnej zásoby, nielen 150 prioritných na lekciu.':'All mastered expressions count, including extended vocabulary, not just the 150 priority entries per lesson.',
    'Míľniky':'Milestones', 'Dlhodobé ciele':'Long-term goals','Vytrvalosť':'Consistency',
    'Špeciálne úspechy':'Special achievements','Majster kategórie':'Category master',
    'Prvý míľnik':'First milestone', 'Bronz':'Bronze','Bronz+':'Bronze+',
    'Striebro':'Silver','Striebro+':'Silver+','Zlato':'Gold','Platina':'Platinum',
    'Diamant':'Diamond','Legenda':'Legend','Mýtus':'Myth','Nesmrteľný':'Immortal',
    'Odpovede':'Answers','Správne odpovede':'Correct answers',
    'Slovník':'Vocabulary','Úrovne':'Levels','Záverečné skúšky':'Final exams',
    'Bezchybné kolá':'Perfect rounds','Nepretržité učenie':'Learning streak',
    'Splnené denné výzvy':'Completed daily challenges','Opravil som chybu':'I fixed a mistake',
    'Vrátil som sa':'I came back','Kompletné kategórie':'Completed categories',
    'Spoznal som 500 výrazov':'I discovered 500 expressions',
    'Odomknuté':'Unlocked', '✓ Odomknuté':'✓ Unlocked',
    'Slovesá':'Verbs','Podstatné mená':'Nouns','Frázy a vety':'Phrases and sentences','Ostatné výrazy':'Other expressions',
  });
  // 2.4 complete interface localization: messages, forms, charts and help.
  Object.assign(translations, {
  "Anglické učivo – Lekcie 1–8": "English course content — Lessons 1–8",
  "Importovať angličtinu – Lekcie 1–8": "Import English — Lessons 1–8",
  "Pripravený balík so 150 prioritnými výrazmi v každej z všetkých ôsmich lekcií. Import zachová existujúce slovenské slovíčka aj výsledky.": "A ready-to-import pack with 150 priority expressions in each of the all eight lessons. Import preserves your existing vocabulary and learning history.",
  "Anglické učivo:": "English course content:",
  "Duolingo sprístupní lekciu až po preložení všetkých 150 prioritných výrazov. Na postup je stále potrebný záverečný test predchádzajúcej lekcie.": "Duolingo unlocks a lesson only when all 150 priority entries have English translations. You must still pass the previous lesson’s final exam.",
  "Prvé tri prioritné lekcie sú pripravené. Opakovaný import nevymaže progres. Lekcie 4–8 pripravujeme.": "The first three priority lessons are ready. Reimporting will not erase progress. Lessons 4–8 are in preparation.",
  "Doplň anglické významy všetkých 150 prioritných výrazov v Lekciách 1–8. Pôvodný slovenský slovník a progres zostanú zachované.": "Add English meanings for all 150 priority entries in Lessons 1–8. Your Slovak dictionary and progress will be preserved.",
  "Deutsch Trainer · Tvoja nemčina": "Deutsch Trainer · Your German",
  "Deutsch Trainer – osobný slovník a precvičovanie nemčiny.": "Deutsch Trainer — personal German vocabulary and practice.",
  "Deutsch Trainer, domov": "Deutsch Trainer, home",
  "Hlavné menu": "Main navigation",
  "Verzia aplikácie": "App version",
  "Stiahnuť najnovšiu verziu webových súborov; údaje v slovníku sa nemažú": "Download the latest app files without deleting saved vocabulary",
  "Hľadať záznamy": "Search entries",
  "Úrovne lekcie": "Lesson levels",
  "Rýchla voľba počtu otázok": "Quick question count",
  "Tri možnosti odpovede": "Three answer options",
  "Zostavená veta": "Built sentence",
  "Ponúknuté slová": "Available words",
  "Štatistiky učenia": "Learning statistics",
  "Potvrdzovacie slovo": "Confirmation word",
  "Zavrieť": "Close",
  "napr. ísť pešo": "e.g. to walk (Slovak: ísť pešo)",
  "Napr. Begegnungen A2+ – Lekcia 1": "e.g. Begegnungen A2+ — Lesson 1",
  "Zdravie, Lekcia 5": "Health, Lesson 5",
  "Išiel som domov.": "Išiel som domov. (Slovak example)",
  "Výnimky, použitie, predložky...": "Exceptions, usage, prepositions...",
  "Napíš odpoveď...": "Type your answer...",
  "Nové slovo · otázka": "New word · question",
  "Záverečný test lekcie": "Lesson final exam",
  "Časť učebnice": "Textbook section",
  "Časť A": "Part A",
  "Časť B": "Part B",
  "Časť C": "Part C",
  "Časť D": "Part D",
  "Koľko otázok?": "How many questions?",
  "Počet otázok (ľubovoľné číslo)": "Number of questions (any number)",
  "Precvičiť všetky vybrané položky": "Practise all selected entries",
  "Pokročilé možnosti – gramatika, téma, časť učebnice": "Advanced options — grammar, topic and textbook section",
  "Chcem precvičovať aj gramatiku (Perfekt, Präteritum, členy, množné číslo)": "Include grammar (Perfekt, Präteritum, articles, plural forms)",
  "Všetky časti A–D": "All sections A–D",
  "A · Témy a úlohy": "A · Topics and tasks",
  "B · Voliteľné učivo": "B · Optional material",
  "C · Gramatika a cvičenia": "C · Grammar and exercises",
  "D · Opakovanie": "D · Revision",
  "Napísať odpoveď": "Type an answer",
  "Kartička – odkryť odpoveď": "Flashcard — reveal answer",
  "Vybrať z 3 možností (pri prekladoch)": "Choose from 3 answers (translations)",
  "Výber záznamov": "Entry selection",
  "Všetky vybrané záznamy": "All selected entries",
  "Problematické slová": "Difficult words",
  "Ukážka:": "Example:",
  "Čím častejšie cvičíš, tým viac vieš.": "The more you practise, the more you learn.",
  "Pri každom zázname sa sledujú odpovede. Nesprávne zodpovedané slová sa vracajú skôr.": "Your answers are tracked for each entry. Words you miss come back sooner.",
  "Filtre nemenia ani nemažú slovník. Vyberajú iba otázky do jedného tréningu.": "Filters never change or delete your vocabulary. They only select questions for one session.",
  "Otázka 1 / 15": "Question 1 / 15",
  "✳ Duolingo · 1–10 učenie a pestré úlohy · 11–15 opakovanie chýb": "✳ Duolingo · 1–10 learning and varied tasks · 11–15 error review",
  "🌱 NOVÉ SLOVO · NAJPRV SI HO POZRI": "🌱 NEW WORD · LOOK FIRST",
  "Prečítaj si oba významy. Keď budeš pripravený, skúsiš ho preložiť bez pomôcky.": "Read both meanings. When ready, try translating without help.",
  "Táto ukážka sa": "This preview",
  "nepočíta ako správna odpoveď": "does not count as a correct answer",
  "Spustiť záverečný test →": "Start final exam →",
  "Skontrolovať import": "Preview import",
  "Zastavené": "Stopped",
  "Na opakovanie": "Due for review",
  "Všetky úrovne aj záverečný test sú hotové. Ďalšia lekcia je odomknutá.": "All levels and the final exam are complete. The next lesson is unlocked.",
  "Všetky úrovne sú hotové. Nasleduje záverečný test z celej lekcie.": "All levels are complete. Next is the final exam covering the entire lesson.",
  "Celá lekcia aj test sú hotové.": "The lesson and final exam are complete.",
  "Lekcia už je hotová. Môžeš si zopakovať posledný level.": "The lesson is complete. You can repeat the last level.",
  "Táto lekcia je zamknutá alebo ešte nebola naimportovaná.": "This lesson is locked or has not been imported yet.",
  "Túto lekciu odomkneš dokončením predošlej lekcie.": "Finish the previous lesson to unlock this one.",
  "Pre túto lekciu chýba učivo. Najprv importuj slovíčka.": "No content for this lesson. Import vocabulary first.",
  "Test sa nepodarilo zostaviť.": "Could not create the exam.",
  "Záverečný test sa nepodarilo uložiť: ": "Could not save final exam: ",
  "Výsledok úrovne sa nepodarilo uložiť: ": "Could not save level results: ",
  "Odpoveď sa nepodarilo uložiť: ": "Could not save answer: ",
  "Záverečný test zatiaľ nebol splnený": "Final exam not yet passed",
  "🏆 Záverečný test úspešný!": "🏆 Final exam passed!",
  "Ďalšia lekcia je odomknutá.": "The next lesson is unlocked.",
  "Na postup potrebuješ minimálne 40 z 50 a aspoň 6 gramatických odpovedí. Môžeš si test zopakovať; každé opakovanie vyberie inú kombináciu.": "You need at least 40 of 50 correct answers, including 6 grammar questions. You can try again with a different set of questions.",
  "Záverečný test:": "Final exam:",
  "Výber pokryje preklady, gramatické tvary, členy a vety naprieč lekciou. Odomkne ďalšiu lekciu.": "Questions cover translations, grammar forms, articles and sentences throughout the lesson. Passing unlocks the next lesson.",
  "🏁 Záverečný test · 50 otázok · 80 % úspešnosť a aspoň 6 správnych gramatických úloh": "🏁 Final exam · 50 questions · 80% correct and at least 6 grammar answers",
  "50 zmiešaných úloh zo všetkých tém danej lekcie. Na postup potrebuješ 40 správnych odpovedí, vrátane aspoň šiestich gramatických.": "50 mixed questions from the entire lesson. You need at least 40 correct, including 6 grammar answers.",
  "Precvičovanie z učebnice A2+: 5 nových výrazov, vyvážené opakovanie známych aj chybných odpovedí a pravidelná gramatika.": "Practice from the A2+ textbook: 5 new expressions, balanced review of mastered and missed words, and regular grammar.",
  "✳ Duolingo · 1–10 učenie a pestré úlohy · 11–15 vyvážené opakovanie (aj známe slová)": "✳ Duolingo · 1–10 learning and varied tasks · 11–15 balanced review (including known words)",
  "Zopakujeme si to ešte raz": "Let’s practise this again",
  "Odpoveď je uznaná. Pozri si správny nemecký zápis vyššie.": "Your answer was accepted. See the standard German spelling above.",
  "Uznávame aj:": "Also accepted:",
  "Najprv napíš svoju odpoveď.": "Enter your answer first.",
  "Tento pár nesedí. Skús iný slovenský význam.": "Those two do not match. Try another translation.",
  "Tu sa bude skladať tvoja veta…": "Build your sentence here…",
  "Správne páry:": "Correct pairs:",
  "prvé precvičenie": "first practice",
  "záverečné opakovanie": "final review",
  "záverečný test lekcie": "lesson final exam",
  "skús odpovedať": "try an answer",
  "vyber odpoveď": "choose an answer",
  "Nový gramatický tvar. Najprv si ho pozri, potom ho skúsiš napísať.": "New grammar form. Study it first, then try writing it.",
  "Zapamätaj si význam. Perfekt a Präteritum si začneš precvičovať pri opakovaní v ďalších leveloch.": "Remember the meaning. You will practise Perfekt and Präteritum when reviewing in later levels.",
  "Napíš celý slovesný tvar…": "Type the complete verb form…",
  "Všetkých päť správnych dvojíc": "All five correct pairs",
  "SPOJ 5 DVOJÍC": "MATCH 5 PAIRS",
  "Spoj nemecké výrazy s ich slovenským významom.": "Match the German expressions with their translations.",
  "Poskladaj nemecký preklad slovenskej vety z ponúknutých slov. Dve slová sú navyše.": "Build the German translation using the tiles. Two extra words are provided.",
  "DOPLŇ CHÝBAJÚCE NEMECKÉ SLOVO": "FILL IN THE MISSING GERMAN WORD",
  "DOPLŇ CHÝBAJÚCE SLOVENSKÉ SLOVO": "FILL IN THE MISSING TRANSLATION WORD",
  "SKLOŇOVANIE URČITÉHO ČLENA": "DEFINITE ARTICLE CASE FORM",
  "Napíš iba člen.": "Type only the article.",
  "Napíš der, die alebo das.": "Type der, die or das.",
  "Napíš množné číslo aj s členom, napríklad die Bücher.": "Type the plural with its article, e.g. die Bücher.",
  "Prelož nemecké podstatné meno do slovenčiny.": "Translate the German noun into your language.",
  "Prelož nemecký výraz alebo vetu do slovenčiny.": "Translate the German word or sentence into your language.",
  "Napíš nemecké slovo aj s členom.": "Type the German word including its article.",
  "Napíš nemecký preklad.": "Type the German translation.",
  "Vyber správny slovenský preklad.": "Choose the correct translation.",
  "Vyber správny nemecký preklad.": "Choose the correct German translation.",
  "Hádať členy (iba podstatné mená)": "Guess articles (nouns only)",
  "Množné číslo (iba podstatné mená)": "Plural form (nouns only)",
  "Präteritum (iba slovesá)": "Präteritum (verbs only)",
  "Perfekt (iba slovesá)": "Perfekt (verbs only)",
  "Zmiešaná gramatika (voliteľne)": "Mixed grammar (optional)",
  "Zmiešané otázky na členy, časy a množné číslo": "Mixed questions about articles, verb tenses and plurals",
  "Napíš CELÝ tvar v Präterite pre er/sie/es": "Type the COMPLETE er/sie/es Präteritum form",
  "Napíš CELÝ tvar v Perfekte pre er/sie/es": "Type the COMPLETE er/sie/es Perfekt form",
  "Databáza je otvorená v inom okne.": "The database is open in another tab.",
  "Neplatný záznam.": "Invalid entry.",
  "Neznámy typ záznamu: ": "Unknown entry type: ",
  "Každý záznam musí obsahovať „de“ aj „sk“.": "Every entry must contain both “de” and “sk”.",
  "Takýto záznam už v slovníku existuje.": "This entry already exists in your vocabulary.",
  "Záznam bol upravený.": "Entry updated.",
  "Záznam bol uložený.": "Entry saved.",
  "Záznam sa nepodarilo uložiť.": "Could not save entry.",
  "Záznam bol zmazaný.": "Entry deleted.",
  "Naozaj zmazať": "Do you really want to delete",
  "Túto akciu nemožno vrátiť späť.": "This action cannot be undone.",
  "Nahrané": "Imported",
  "Zatiaľ žiadne chyby. Začni prvým tréningom.": "No mistakes yet. Start your first practice round.",
  "Znovu načítať súbory aplikácie? Slovník ani výsledky učenia sa tým nevymažú.": "Reload the app files? Your vocabulary and learning results will not be deleted.",
  "Aktualizácia cache:": "Cache refresh:",
  "Prompt je skopírovaný. Vlož ho do ChatGPT a doplň zoznam slov.": "Prompt copied. Paste it into ChatGPT and add your words.",
  "Automatické kopírovanie nie je dostupné. Prompt je označený, skopíruj ho pomocou Ctrl+C.": "Automatic copying is unavailable. The prompt is selected; copy it with Ctrl+C.",
  "Neplatný JSON. Skontroluj, či neobsahuje markdown ``` alebo vysvetľujúci text.": "Invalid JSON. Remove Markdown code fences and explanatory text.",
  "JSON je prázdny.": "The JSON is empty.",
  "Tento súbor nie je určený pre Deutsch Trainer.": "This file is not a Deutsch Trainer import.",
  "Súbor pochádza z novšej verzie aplikácie.": "This file was created with a newer version of the app.",
  "Chýba neprázdne pole \"entries\".": "The “entries” array is missing or empty.",
  "Maximálne 10 000 záznamov na jeden import.": "The limit is 10,000 entries per import.",
  "Kontrola úspešná ✓": "Import preview successful ✓",
  "Celkom:": "Total:",
  "nových:": "new:",
  "existujúcich / opakovaných:": "existing / duplicates:",
  "Existujúce údaje zostanú zachované; doplnia sa len prázdne polia a nové kategórie.": "Existing data is preserved; only empty fields and new tags are added.",
  "Potvrdiť import": "Confirm import",
  "Import sa nepodarilo dokončiť: ": "Import failed: ",
  "Import dokončený:": "Import complete:",
  "Databáza nie je dostupná.": "Database unavailable.",
  "Vymazať celú databázu?": "Delete the entire database?",
  "Vynulovať výsledky učenia?": "Reset learning progress?",
  "Natrvalo sa zmažú všetky slovíčka, importované lekcie, odpovede, štatistiky, levely aj odznaky v tomto prehliadači. Aplikácia zostane nainštalovaná, ale slovník bude prázdny.": "All vocabulary, imported lessons, answers, statistics, levels and badges in this browser will be permanently deleted. The app will stay installed, but your vocabulary will be empty.",
  "Zmaže sa celá história odpovedí, úspešnosť, opakovacie termíny, odznaky a dokončené levely. Všetky slovíčka, preklady, kategórie a lekcie zostanú zachované.": "Your answer history, accuracy, review schedule, badges and completed levels will be cleared. Vocabulary, translations, tags and lessons will remain.",
  "Vymazať všetko": "Delete everything",
  "Vynulovať progres": "Reset progress",
  "Zlyhala databázová transakcia.": "Database transaction failed.",
  "Transakcia bola zrušená.": "The transaction was cancelled.",
  "Databáza bola vymazaná. Teraz importuj nový JSON slovník a začni od Levelu 1.": "Database deleted. Import a new JSON vocabulary file and start from Level 1.",
  "Progres je vynulovaný. Slovník zostal zachovaný a začínaš od Levelu 1.": "Progress reset. Your vocabulary is preserved and you can restart at Level 1.",
  "Reset sa nepodarilo dokončiť: ": "Reset failed: ",
  "Záloha bola pripravená na stiahnutie. Ulož ju na bezpečné miesto.": "Backup is ready to download. Keep it in a safe place.",
  "Importovať 1 050 rôznych prioritných záznamov so všetkými 150 anglickými významami pre Lekcie 1–8? Slovník aj progres zostanú zachované.": "Import 1,050 unique entries covering all 150 priority English meanings in Lessons 1–8? Your vocabulary and progress will be preserved.",
  "Balík anglických lekcií sa nenašiel.": "English lesson pack not found.",
  "Ukážkový súbor sa nepodarilo načítať.": "Could not load sample entries.",
  "Súbor je príliš veľký (max. 8 MB).": "The file is too large (maximum 8 MB).",
  "Súbor bol načítaný. Teraz klikni na Skontrolovať import.": "File loaded. Select Preview import to continue.",
  "Súbor sa nepodarilo prečítať: ": "Could not read the file: ",
  "Tento prehliadač nepodporuje IndexedDB. Použi aktuálny Chrome, Firefox alebo Edge.": "This browser does not support IndexedDB. Use a current version of Chrome, Firefox or Edge.",
  "Nedá sa otvoriť lokálna databáza: ": "Cannot open the local database: ",
  "Osvojená slovná zásoba": "Mastered vocabulary",
  "Aktuálny slovník má": "Your vocabulary contains",
  "Na diamant potrebuješ importovať aspoň 2 500 a skutočne si ich osvojiť.": "To earn Diamond, import and truly master at least 2,500 entries.",
  "Míľniky, rekordy, skutočne osvojené kategórie a špeciálne výzvy.": "Milestones, personal records, mastered categories and special challenges.",
  "Zatiaľ nemáš uzavretú sériu. Tvoj rekord zostane zachovaný aj po prestávke.": "You have no completed streaks yet. Your record will be saved after a break.",
  "💎 Diamant získaný!": "💎 Diamond unlocked!",
  "Všetky úspechy": "All achievements",
  "Zobraziť všetky": "Show all",
  "Učebnica / lekcia": "Textbook / lesson",
  "Tvoja nemčina": "Your German",
  "Osobná učebnica": "My learning space"
});
  Object.assign(translations, {
  "Fráza / veta": "Phrase / sentence",
  "Slovíčko": "Word",
  "Neznámy typ záznamu:": "Unknown entry type:",
  "Základné L": "Core L",
  "Bez priradenej lekcie": "Unassigned lesson",
  "Anglický preklad zatiaľ nie je dostupný": "English translation not available yet",
  "Vyber platný počet otázok a dostupné učivo.": "Choose a valid number of questions and available content.",
  "✓ Správne!": "✓ Correct!",
  "Duolingo · Záverečný test": "Duolingo · Final exam",
  "Všetky úrovne aj záverečný test sú hotové.": "All levels and the final exam are complete.",
  "Zopakujeme si to ešte raz": "Let’s practise this again",
  "Mazanie zlyhalo:": "Deletion failed:",
  "Uznávame aj:": "Also accepted:",
  "Pre túto kombináciu nie sú otázky. Zmeň typ učiva alebo smer precvičovania.": "No questions are available. Change the category or translation direction.",
  "Správne:": "Correct:",
  "gramatické otázky:": "grammar questions:",
  "Chyby": "Mistakes",
  "× chyba": "× mistakes",
  "Výraz sa započíta až po opakovanom samostatnom správnom preklade oboma smermi aspoň v dvoch rôznych dňoch; výber z možností nestačí.": "An expression counts as mastered only after correct typed translations in both directions on at least two different days. Multiple-choice answers alone do not count.",
  "Všetky úspechy": "All achievements",
  "Záverečný test": "Final exam",
  "záverečný test": "final exam",
  "Podstatné mená": "Nouns",
  "Obsah": "Contents",
  "Zostávajúce úlohy": "Remaining tasks",
  "📚 Osvojená slovná zásoba": "📚 Mastered vocabulary",
  "Préteritum": "Präteritum",
  "Dnes otázok": "Questions today",
  "Všetkých päť správnych dvojíc": "All five matching pairs",
  "Spoj päť dvojíc": "Match five pairs",
  "Pridať slovíčko": "Add word",
  "Počítajú sa automaticky z dnešných odpovedí. Splnený deň sa započítava do dlhodobých úspechov.": "Automatically calculated from today’s answers. Completed days count towards long-term achievements.",
  "Všetky úrovne": "All levels",
  "Pri každom zázname sa sledujú odpovede. Nesprávne zodpovedané slová sa vracajú skôr.": "Your answers are tracked for each entry. Words you miss come back sooner.",
  "na opakovanie": "due for review",
  "Množné číslo:": "Plural:",
  "áno": "yes",
  "nie": "no"
});
  function englishDay(n){return n===1?'day':'days';}
  function englishAnswer(n){return n===1?'answer':'answers';}
  const dynamicPatterns=[
    [/^(\d+)\s+(?:otázok|otázky|otázka)$/,m=>`${m[1]} ${m[1]==='1'?'question':'questions'}`],
    [/^(\d+)\s+dní$/,m=>`${m[1]} ${englishDay(Number(m[1]))}`],
    [/^(\d+)\s+(?:odpovedí|odpovede|odpoveď)$/,m=>`${m[1]} ${englishAnswer(Number(m[1]))}`],
    [/^(\d+)\/3 splnených denných úloh$/,m=>`${m[1]}/3 daily goals completed`],
    [/^Zodpovedá\s+(\d+)\s+z\s+(\d+)\s+záznamov\s*·\s*zobrazených\s+(\d+)$/,m=>`Matches ${m[1]} of ${m[2]} entries · showing ${m[3]}`],
    [/^Dostupných otázok po filtrovaní:\s*(\d+)$/,m=>`Available questions after filtering: ${m[1]}`],
    [/^(\d+)\s*\/\s*(\d+)\s+úrovní\s*·\s*(\d+)\s*\/\s*(\d+)\s+výrazov$/,m=>`${m[1]} / ${m[2]} levels · ${m[3]} / ${m[4]} expressions`],
    [/^Aktuálne: úroveň\s+(\d+)\s+z\s+(\d+)\. Na postup potrebuješ 12 z 15 správnych odpovedí\. Na ďalšiu lekciu treba aj záverečný test\.$/,m=>`Current: Level ${m[1]} of ${m[2]}. You need 12 of 15 correct answers to advance. The next lesson also requires a final exam.`],
    [/^Nové slová v tejto úrovni:\s*(\d+)\s*·\s*Na opakovanie:\s*(\d+)\s*·\s*Slovesá v učive:\s*(\d+)\.$/,m=>`New words in this level: ${m[1]} · For review: ${m[2]} · Verbs in the lesson: ${m[3]}.`],
    [/^Lekcia (\d+) · (.+) \((\d+)\/(\d+) úrovní(?:, čaká test|, hotovo)?\)( 🔒)?$/,m=>`Lesson ${m[1]} · ${m[2]} (${m[3]}/${m[4]} levels)${m[5]||''}`],
    [/^Lekcia (\d+) · (.+) \((?:anglické preklady chýbajú|zatiaľ nenahraté)\)( 🔒)?$/,m=>`Lesson ${m[1]} · ${m[2]} (${m[0].includes('anglické')?'English translations missing':'not imported'})${m[3]||''}`],
    [/^(\d+)\s+vybraných záznamov\s*·\s*(\d+)\s+dostupných otázok\.$/,m=>`${m[1]} selected entries · ${m[2]} available questions.`],
    [/^(\d+)\s+vybraných záznamov\s*·\s*(\d+)\s+dostupných otázok\.$/,m=>`${m[1]} selected entries · ${m[2]} available questions.`],
    [/^Spustí sa\s+(\d+)\s+(?:otázok|otázky|otázka)\.$/,m=>`Starting ${m[1]} ${m[1]==='1'?'question':'questions'}.`],
    [/^(\d+)\s*\/\s*(\d+)\s+(?:odpovedí|správnych odpovedí)$/,m=>`${m[1]} / ${m[2]} answers`],
    [/^(\d+)\s*\/\s*(\d+)\s+rôznych výrazov$/,m=>`${m[1]} / ${m[2]} different expressions`],
    [/^(\d+)\s*\/\s*(\d+)\s+správnych tvarov$/,m=>`${m[1]} / ${m[2]} correct forms`],
  ];
  function translateDynamic(text){
    let t=text;
    for(const [rx,convert] of dynamicPatterns){const match=rx.exec(t);if(match)return convert(match);}
    // 2.4 dynamic text generated by lessons, exercise results and the importer.
    let match;
    if((match=/^Anglické učivo: (\d+) \/ (\d+) záznamov slovníka$/.exec(t)))return `English course content: ${match[1]} / ${match[2]} vocabulary entries`;
    if((match=/^Časť ([A-D])(?:\s+(.*))?$/.exec(t)))return `Part ${match[1]}${match[2]?' '+match[2]:''}`;
    if((match=/^Správne páry: (\d+) \/ 5$/.exec(t)))return `Correct pairs: ${match[1]} / 5`;
    if((match=/^Otázka (\d+) \/ (\d+)(.*)$/.exec(t)))return `Question ${match[1]} / ${match[2]}${match[3].replace('prvé precvičenie','first practice').replace('záverečné opakovanie','final review').replace('záverečný test lekcie','lesson final exam')}`;
    if((match=/^Zoznám sa so slovom · otázka (\d+) \/ (\d+)$/.exec(t)))return `Meet this word · question ${match[1]} / ${match[2]}`;
    if((match=/^Celá veta po slovensky: ([\s\S]+)\nVyber chýbajúce nemecké slovo\.$/.exec(t)))return `Full sentence in Slovak: ${match[1]}\nChoose the missing German word.`;
    if((match=/^Celá veta po slovensky: ([\s\S]+)\nDoplň jedno slovo do nemeckej vety \((\d+|\?) písmen\)\.$/.exec(t)))return `Full sentence in Slovak: ${match[1]}\nFill in one German word (${match[2]} letters).`;
    if((match=/^Celá veta po nemecky: ([\s\S]+)\nDoplň jedno slovo do slovenskej vety\.$/.exec(t)))return `Full German sentence: ${match[1]}\nFill in one word in the translation.`;
    if((match=/^Aký určitý člen má slovo „(.+)“ v (datíve \(3\. páde\)|akuzatíve \(4\. páde\))\? Napíš iba člen\.$/.exec(t)))return `Which definite article does “${match[1]}” take in the ${match[2].startsWith('datíve')?'dative':'accusative'}? Type only the article.`;
    if((match=/^Aký člen má slovo „(.+)“\?$/.exec(t)))return `What is the article for “${match[1]}”?`;
    if((match=/^Aké je množné číslo slova „(.+)“\?$/.exec(t)))return `What is the plural of “${match[1]}”?`;
    if((match=/^Napíš CELÝ tvar v Präterite pre er\/sie\/es \((.*)\)\. Pri zvratných a odlučiteľných slovesách napíš aj „sich“ a oddelenú predponu\. Nepridávaj podmet er\/sie\/es\.$/.exec(t)))return `Write the COMPLETE third-person singular Präteritum form (${match[1]}). Include reflexive pronouns and separated prefixes when needed. Do not write er/sie/es.`;
    if((match=/^Napíš CELÝ tvar v Perfekte pre er\/sie\/es \((.*)\): pomocné sloveso haben\/sein, prípadné „sich“ a Partizip II\. Príklad: ist gegangen\. Nepridávaj podmet er\/sie\/es\.$/.exec(t)))return `Write the COMPLETE third-person singular Perfekt form (${match[1]}): the auxiliary haben/sein, any reflexive pronoun and Partizip II. Example: ist gegangen. Do not write er/sie/es.`;
    if((match=/^Správne odpovede: (\d+) z (\d+) \(\d+ %\)\.$/.exec(t)))return `Correct answers: ${match[1]} of ${match[2]} (${match[3]}).`;
    if((match=/^Pridaných (\d+) ukážkových záznamov\. Môžeš ich upravovať alebo zmazať\.$/.exec(t)))return `Added ${match[1]} sample entries. You can edit or delete them.`;
    if(t.startsWith('Naozaj zmazať „'))return t.replace('Naozaj zmazať „','Delete “').replace('“? Túto akciu nemožno vrátiť späť.','”? This cannot be undone.');
    if(t.startsWith('Záznam ') && t.includes(':'))return t.replace(/^Záznam (\d+):/,'Entry $1:');
    if(t.startsWith('Vybraný súbor: '))return t.replace('Vybraný súbor: ','Selected file: ');
    if(t.startsWith('Import dokončený:'))return t.replace('Import dokončený:','Import complete:').replace(' nových, ',' new, ').replace(' doplnených, ',' updated, ').replace(' bez zmeny.',' unchanged.');
    if(t.startsWith('Úroveň ') && t.includes(' zatiaľ nie je dokončená'))return t.replace(/^Úroveň (\d+) zatiaľ nie je dokončená/,'Level $1 is not complete yet');
    if(t.startsWith('Všetkých ') && t.includes('Teraz absolvuj záverečný test'))return t.replace('Všetkých ','All ').replace(' úrovní máš hotových. Teraz absolvuj záverečný test 50 otázok (minimálne 40 správnych a 6 správnych gramatických úloh).',' levels completed. Now take the 50-question final exam (at least 40 correct, including 6 grammar answers).');
    if(t.startsWith('Aktuálny slovník má '))return t.replace('Aktuálny slovník má ','Your vocabulary contains ').replace(' záznamov. Na diamant potrebuješ importovať aspoň 2 500 a skutočne si ich osvojiť.',' entries. To earn Diamond, import and truly master at least 2,500 entries.');
    if(t.startsWith('Záverečný test: ') && t.includes(' otázok zo všetkých '))return t.replace('Záverečný test: ','Final exam: ').replace(' otázok zo všetkých ',' questions covering all ').replace(' výrazov',' expressions');
    if(t.startsWith('Správne: ') && t.includes('gramatické otázky:'))return t.replace('Správne: ','Correct: ').replace('gramatické otázky:','grammar questions:');
    if((match=/^(\d+)× chyba$/.exec(t)))return `${match[1]}× mistakes`;
    if(t.startsWith('Množné číslo: '))return 'Plural: '+t.slice('Množné číslo: '.length);
    if((match=/^(.+?) → \[napíšeš: (.+)\]$/.exec(t)))return `${match[1]} → [type: ${match[2]}]`;
    if((match=/^(.+?) → \[napíšeš po nemecky: (.+)\]$/.exec(t)))return `${match[1]} → [type in German: ${match[2]}]`;
    if(t.includes(' (náhodný smer)'))return t.replace(' (náhodný smer)',' (random direction)');
    if((match=/^Predchádzajúce série: ([\s\S]+)$/.exec(t)))return `Previous streaks: ${match[1].replace(/(\d+) dní/g,(_,n)=>`${n} ${englishDay(Number(n))}`)}`;
    if(t.startsWith('Aktuálny slovník má '))return t.replace('Aktuálny slovník má ','Your vocabulary contains ').replace(' záznamov. Na diamant potrebuješ importovať aspoň 2 500 a skutočne si ich osvojiť.',' entries. To earn Diamond, import and truly master at least 2,500 entries.');
    // Error prefixes contain original browser/IndexedDB exception messages.
    for(const [sk,en] of [
      ['Odpoveď sa nepodarilo uložiť:','Could not save the answer:'],
      ['Výsledok úrovne sa nepodarilo uložiť:','Could not save level results:'],
      ['Záverečný test sa nepodarilo uložiť:','Could not save the final exam:'],
      ['Reset sa nepodarilo dokončiť:','Reset failed:'],
      ['Súbor sa nepodarilo prečítať:','Could not read the file:'],
      ['Nedá sa otvoriť lokálna databáza:','Cannot open the local database:'],
      ['Import sa nepodarilo dokončiť:','Import failed:'],
      ['Mazanie zlyhalo:','Deletion failed:'],
      ['Záznam sa nepodarilo uložiť:','Could not save entry:']
    ])if(t.startsWith(sk))return en+t.slice(sk.length);
    if((match=/^(\d+) z (\d+) zostávajúcich$/.exec(t)))return `${match[1]} of ${match[2]} remaining`;
    if((match=/^Kontrola úspešná ✓$/.exec(t)))return 'Import preview successful ✓';
    if((match=/^Celkom: (\d+) položiek · nových: (\d+) · existujúcich \/ opakovaných: (\d+)\.$/.exec(t)))return `Total: ${match[1]} entries · new: ${match[2]} · existing/duplicates: ${match[3]}.`;
    if((match=/^Zobraziť ďalšie \((\d+) z (\d+) zostávajúcich\)$/.exec(t)))return `Show more (${match[1]} of ${match[2]} remaining)`;
    if((match=/^Správne: (\d+) \/ (\d+), gramatické otázky: (\d+) \/ (\d+)\.$/.exec(t)))return `Correct: ${match[1]} / ${match[2]}, grammar questions: ${match[3]} / ${match[4]}.`;
    if((match=/^(\d+) \/ (\d+) výrazov · (\d+) v slovníku$/.exec(t)))return `${match[1]} / ${match[2]} expressions · ${match[3]} in the library`;
    if((match=/^(\d+) \/ (\d+) úspechov$/.exec(t)))return `${match[1]} / ${match[2]} achievements`;
    if((match=/^(\d+) \/ (\d+) skutočne osvojených · opakované písanie oboma smermi počas viacerých dní$/.exec(t)))return `${match[1]} / ${match[2]} truly mastered · repeated typed translation in both directions across multiple days`;
    // These fragments are composed dynamically rather than stored as complete sentences.
    if(/\d+\s+vybran|\d+\s+dostupn/.test(t)){
      t=t.replace(/(\d+)\s+vybran(?:ý záznam|é záznamy|ých záznamov)/g,'$1 selected entries')
         .replace(/(\d+)\s+dostupn(?:á otázka|é otázky|ých otázok)/g,'$1 available questions');
    }
    // Textbook tags are data values; translate only their *display labels*,
    // keeping the underlying saved values and filter keys unchanged.
    if(topics[t])return topics[t];
    const topicCount=/^(.+?) \((\d+)\)$/.exec(t);
    if(topicCount && topics[topicCount[1]])return `${topics[topicCount[1]]} (${topicCount[2]})`;
    if(/^(?:Dnešná|Týždenná) úspešnosť:/.test(t))return t.replace('Dnešná úspešnosť:','Today’s accuracy:').replace('Týždenná úspešnosť:','Weekly accuracy:');
    if(/^\d[\d\u00a0 ]* \/ \d[\d\u00a0 ]* výrazov ·/.test(t))return t.replace('výrazov','expressions').replace('v slovníku','in the library');
    if(/\d[\d\u00a0 ]* \/ \d[\d\u00a0 ]* úspechov/.test(t))return t.replace('úspechov','achievements');
    if(/^Všetky úspechy \(\d+\)$/.test(t))return t.replace('Všetky úspechy','All achievements');
    if(t.startsWith('Ďalší: '))return t.replace('Ďalší: ','Next: ').replace('Prvý míľnik','First milestone').replace('Bronz','Bronze').replace('Striebro','Silver').replace('Zlato','Gold').replace('Diamant','Diamond');
    if(t.startsWith('Lekcia ') && t.includes(': všetky '))return t.replace(/^Lekcia (\d+): všetky /,'Lesson $1: all ').replace('slovesá','verbs').replace('podstatné mená','nouns').replace('frázy a vety','phrases and sentences').replace('ostatné výrazy','other expressions');
    if(t.startsWith('Celý kurz: všetky '))return t.replace('Celý kurz: všetky ','Entire course: all ').replace('slovesá','verbs').replace('podstatné mená','nouns').replace('frázy a vety','phrases and sentences').replace('ostatné výrazy','other expressions');
    if(t.includes(' · ')){
      const parts=t.split(' · ');
      if(parts.length===2 && translations[parts[0]] && translations[parts[1]])return `${translations[parts[0]]} · ${translations[parts[1]]}`;
    }
    if(/^\d[\d\u00a0 ]* zodpovedaných otázok$/.test(t))return t.replace('zodpovedaných otázok','questions answered');
    if(/^\d[\d\u00a0 ]* správnych odpovedí$/.test(t))return t.replace('správnych odpovedí','correct answers');
    if(/^\d[\d\u00a0 ]* dokončených levelov$/.test(t))return t.replace('dokončených levelov','completed levels');
    if(/^\d[\d\u00a0 ]* úspešných testov lekcií$/.test(t))return t.replace('úspešných testov lekcií','passed lesson exams');
    if(/^\d[\d\u00a0 ]* kôl 15\/15$/.test(t))return t.replace('kôl 15/15','perfect 15/15 rounds');
    if(/^\d[\d\u00a0 ]* dní za sebou/.test(t))return t.replace('dní za sebou (osobný rekord)','consecutive days (personal best)');
    if(/^\d[\d\u00a0 ]* dní so všetkými tromi úlohami$/.test(t))return t.replace('dní so všetkými tromi úlohami','days with all three tasks');
    if(/^\d[\d\u00a0 ]* správnych gramatických odpovedí$/.test(t))return t.replace('správnych gramatických odpovedí','correct grammar answers');
    if(/^\d[\d\u00a0 ]* správnych tvarov$/.test(t))return t.replace('správnych tvarov','correct verb forms');
    if(/^\d[\d\u00a0 ]* výrazov opravených po chybe$/.test(t))return t.replace('výrazov opravených po chybe','expressions corrected after a mistake');
    if(/^\d[\d\u00a0 ]* návratov po aspoň dvojdňovej pauze$/.test(t))return t.replace('návratov po aspoň dvojdňovej pauze','returns after a two-day break');
    if(/^\d[\d\u00a0 ]* zvládnutých kategórií lekcií$/.test(t))return t.replace('zvládnutých kategórií lekcií','mastered lesson categories');
    if(/^\d[\d\u00a0 ]* skutočne osvojených výrazov ·/.test(t))return t.replace('skutočne osvojených výrazov · písanie z nemčiny aj do nemčiny vo viacerých dňoch','truly mastered expressions · typed in both directions across multiple days');
    if(/^\d[\d\u00a0 ]* rozličných precvičených výrazov/.test(t))return t.replace('rozličných precvičených výrazov (nie nevyhnutne osvojených)','distinct practised expressions (not necessarily mastered)');
    if(/^\d[\d\u00a0 ]* \/ \d[\d\u00a0 ]* skutočne osvojených/.test(t))return t.replace('skutočne osvojených · opakované písanie oboma smermi počas viacerých dní','mastered · repeated typed translation in both directions across multiple days');
    if(/^\d[\d\u00a0 ]* \/ \d[\d\u00a0 ]* zvládnutých prioritných výrazov/.test(t))return t.replace('zvládnutých prioritných výrazov','mastered priority expressions');
    if(t.startsWith('Nové slová v tejto úrovni:')){
      t=t.replace('Nové slová v tejto úrovni:','New words in this level:')
         .replace('Na opakovanie:','For review:').replace('Slovesá v učive:','Verbs in the lesson:');
    }
    if(t.startsWith('Predchádzajúce série:'))t=t.replace('Predchádzajúce série:','Previous streaks:').replace(/(\d+) dní/g,(_,n)=>`${n} ${englishDay(+n)}`);
    if(t.startsWith('Správne odpovede:'))t=t.replace('Správne odpovede:','Correct answers:');
    if(t.startsWith('Zobraziť ďalšie ('))t=t.replace('Zobraziť ďalšie (','Show more (').replace('zostávajúcich','remaining');
    if(t.startsWith('Načítavam '))t=t.replace('Načítavam ','Loading ');
    if(t.startsWith('Úroveň ') && t.includes(' · '))t=t.replace(/^Úroveň (\d+) z (\d+)/,'Level $1 of $2').replace('úloh ·','tasks ·').replace('učenie +','learning +').replace('opakovanie','review');
    if(t.startsWith('Level ') && t.includes(' z '))t=t.replace(/^Level (\d+) z (\d+)/,'Level $1 of $2');
    if(t.startsWith('Priebežne precvičuješ '))t=t.replace(/^Priebežne precvičuješ (\d+) výrazov vrátane (\d+) slovies\. Od úrovne 3 sú pravidelné aj otázky na Perfekt, Präteritum a skloňovanie členov\.$/, 'You are practising $1 expressions, including $2 verbs. From Level 3 onwards, you will also practise Perfekt, Präteritum and definite-article cases.');
    if(t.startsWith('Lekcia '))t=t.replace(/^Lekcia (\d+)/,'Lesson $1').replace('zatiaľ nenahraté','not imported').replace('anglické preklady chýbajú','English translations missing').replace('úrovní','levels').replace('čaká test','final exam due').replace(', hotovo',', complete');
    if(t.startsWith('Aktuálne: úroveň ') && t.includes('Na postup potrebuješ'))t=t.replace(/^Aktuálne: úroveň (\d+) z (\d+)\. /,'Current: Level $1 of $2. ').replace('Na postup potrebuješ 12 z 15 správnych odpovedí. Na ďalšiu lekciu treba aj záverečný test.','You need 12 of 15 correct answers to advance. The next lesson also requires a final exam.');
    // Translate interleaved markup text through exact UI fragments only.
    if(t.startsWith('Na postup potrebuješ aspoň '))return t.replace('Na postup potrebuješ aspoň ','You need at least ').replace(' správnych odpovedí z 15. Zopakuj rovnakú úroveň.',' correct answers out of 15. Repeat this level.');
    if(t.startsWith('Môžeš pokračovať na úroveň '))return t.replace('Môžeš pokračovať na úroveň ','You can continue to Level ');
    if(t.includes(' dokončená!')&&t.startsWith('✓ Úroveň '))return t.replace('✓ Úroveň ','✓ Level ').replace(' dokončená!',' completed!');
    if(t.startsWith('Aktuálne: úroveň '))return t.replace(/^Aktuálne: úroveň (\d+) z (\d+)/,'Current: Level $1 of $2').replace('Na postup potrebuješ 12 z 15 správnych odpovedí. Na ďalšiu lekciu treba aj záverečný test.','You need 12 of 15 correct to advance. The next lesson also requires a final exam.');
    if(t.includes(' · záverečný test lekcie'))return t.replace(' · záverečný test lekcie',' · lesson final exam');
    if(t.endsWith(' záznamov slovníka') && t.startsWith('Anglické učivo:'))return t.replace('Anglické učivo:','English course content:').replace(' záznamov slovníka',' vocabulary entries');
    return t;
  }
  const keys={interface_language:'Interface',translation_language:'Translations'};
  const originals=new WeakMap(), originalAttributes=new WeakMap();let applying=false;
  function translateText(text){
    const trimmed=String(text||'').trim();
    if(!trimmed)return text;
    const translated=translations[trimmed]||translateDynamic(trimmed);
    return translated===trimmed?text:String(text).replace(trimmed,translated);
  }
  function skipElement(el){
    return !el || !!el.closest('script,style,textarea,.entry-translation,.entry-name,.match-button,#answerResult strong,#introGerman,#introSlovak,.question-word,.choice-answer,.choice-answers,.builder-bank,.builder-chosen');
  }
  function visit(root){
    if(!root || !document?.createTreeWalker || applying)return;
    applying=true;
    try{
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode,el=node.parentElement;
        if(skipElement(el))continue;
        const current=node.nodeValue;
        let saved=originals.get(node);
        // If application code has changed the counter/message since the last
        // translation, update the source text; otherwise switching languages
        // would bring back the stale number or label from the earlier render.
        if(!saved || current!==saved.output){saved={source:current,output:current};}
        const target=ui==='en'?translateText(saved.source):saved.source;
        originals.set(node,{source:saved.source,output:target});
        if(current!==target)node.nodeValue=target;
      }
      document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(keys[key]){const desired=ui==='en'?keys[key]:({interface_language:'Rozhranie',translation_language:'Preklady'})[key];if(el.textContent!==desired)el.textContent=desired;}});
      // Attributes are not text nodes and need independent localization.
      document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(el=>{
        let values=originalAttributes.get(el);
        if(!values){values={};originalAttributes.set(el,values);}
        for(const name of ['placeholder','title','aria-label']){
          if(!el.hasAttribute(name))continue;
          const current=el.getAttribute(name);
          const old=values[name];
          // Applications may update tooltips and placeholders after loading.
          const source=(!old || current!==old.output)?current:old.source;
          const next=ui==='en'?translateText(source):source;
          values[name]={source,output:next};
          if(current!==next)el.setAttribute(name,next);
        }
      });
      const pageTitle='Deutsch Trainer · Tvoja nemčina';
      document.title=ui==='en'?translateText(pageTitle):pageTitle;
      const description=document.querySelector('meta[name="description"]');
      if(description)description.content=ui==='en'?translateText('Deutsch Trainer – osobný slovník a precvičovanie nemčiny.'):'Deutsch Trainer – osobný slovník a precvičovanie nemčiny.';
      document.documentElement.lang=ui;
    }finally{applying=false;}
  }
  function apply(){visit(document.body);}
  function setUI(code){ui=code==='en'?'en':'sk';try{localStorage.setItem(KEY_UI,ui);}catch{}apply();if(typeof updateTranslationBanner==='function')updateTranslationBanner();}
  function setStudy(code){const target=code==='en'?'en':'sk';if(target===study)return;
    if(typeof quiz!=='undefined'&&quiz&&!confirm(ui==='en'?'Changing the translation language will restart your unfinished round. Continue?':'Zmena jazyka prekladu zruší nedokončené kolo. Pokračovať?')){const select=document.getElementById('studyLanguage');if(select)select.value=study;return;}
    study=target;try{localStorage.setItem(KEY_STUDY,study);}catch{}location.reload();}
  function init(){
    const a=document.getElementById('uiLanguage'),b=document.getElementById('studyLanguage');
    if(a){a.value=ui;a.addEventListener('change',()=>setUI(a.value));}
    if(b){b.value=study;b.addEventListener('change',()=>setStudy(b.value));}
    apply();
    const observer=new MutationObserver(records=>{
      if(applying)return;
      for(const r of records){
        if(r.type==='childList'){
          for(const node of r.addedNodes){
            if(node.nodeType===1)visit(node);
            else if(node.nodeType===3)visit(node.parentElement);
          }
        }else if(r.type==='characterData')visit(r.target.parentElement);
      }
    });
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});
  }
  return {init,getUiLanguage:()=>ui,getStudyLanguage:()=>study,apply,translateText};
})();
globalThis.DTI18N=DTI18N;
document.addEventListener('DOMContentLoaded',DTI18N.init);
