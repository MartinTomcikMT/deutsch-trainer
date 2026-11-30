/* Deutsch Trainer 2.0.0-beta.2 — UI language and translation language are independent. */
'use strict';
const DTI18N = (() => {
  const KEY_UI='dt-v2-interface-language',KEY_STUDY='dt-v2-study-language';
  function read(k){try{return localStorage.getItem(k)==='en'?'en':'sk';}catch{return 'sk';}}
  let ui=read(KEY_UI),study=read(KEY_STUDY);
  const translations={
    'TVÔJ ŠTUDIJNÝ PRIESTOR':'YOUR LEARNING SPACE','DNES':'TODAY','Odpovedanie':'Answer format','PREKLAD':'TRANSLATION','HOTOVO':'FINISHED','3 + bonus':'3 + bonus','VERSION 2.0.0-beta.2 · A2+ a pokročilé učenie':'VERSION 2.0 BETA · A2+ learning',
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
    'Dnešné úlohy':'Today’s goals','🎯 Dnešné úlohy':'🎯 Today’s goals',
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
    'Tvoje úrovne v lekcii':'Your lesson levels','Duolingo mieša všetko:':'Duolingo mixes everything:',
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
  const keys={interface_language:'Interface',translation_language:'Translations'};
  const originals=new WeakMap();let applying=false;
  function translateText(text){
    const trimmed=String(text||'').trim();
    const translated=translations[trimmed];
    if(!translated)return text;
    return text.replace(trimmed,translated);
  }
  function visit(root){
    if(!root || !document?.createTreeWalker || applying)return;
    applying=true;
    try{
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode,el=node.parentElement;
        if(!el||['SCRIPT','STYLE','TEXTAREA','OPTION'].includes(el.tagName) && el.tagName!=='OPTION' || el.closest('.entry-translation,.entry-name,.match-button,.answer-result,#introGerman,#introSlovak,.question-word,#entryList'))continue;
        let source=originals.get(node);
        if(source===undefined){source=node.nodeValue;originals.set(node,source);}
        const target=ui==='en'?translateText(source):source;
        if(node.nodeValue!==target)node.nodeValue=target;
      }
      document.querySelectorAll('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(keys[key]){const desired=ui==='en'?keys[key]:({interface_language:'Rozhranie',translation_language:'Preklady'})[key];if(el.textContent!==desired)el.textContent=desired;}});
      document.documentElement.lang=ui;
    }finally{applying=false;}
  }
  function apply(){visit(document.body);}
  function setUI(code){ui=code==='en'?'en':'sk';try{localStorage.setItem(KEY_UI,ui);}catch{}apply();}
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
        if(r.type==='childList') for(const node of r.addedNodes) if(node.nodeType===1)visit(node);else if(node.nodeType===3)visit(node.parentElement);
        else if(r.type==='characterData')visit(r.target.parentElement);
      }
    });
    observer.observe(document.body,{subtree:true,childList:true});
  }
  return {init,getUiLanguage:()=>ui,getStudyLanguage:()=>study,apply,translateText};
})();
globalThis.DTI18N=DTI18N;
document.addEventListener('DOMContentLoaded',DTI18N.init);
