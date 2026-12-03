/* Deutsch Trainer 2.5 – course-independent skill evidence, not a second progress database.
 * This module NEVER declares a word mastered from a single sentence or choice.
 * It derives separate dimensions from existing attempts; legacy attempts are preserved.
 */
'use strict';
const DeutschLearning = (()=>{
  const GRAMMAR=new Set(['perfect','preterite','article','plural','case_article']);
  const SENTENCE=new Set(['buildSentence','clozeChoice','cloze','cloze_sk']);
  const TRANSLATION=new Set(['de_to_sk','sk_to_de','de_to_en','en_to_de','both','match5']);
  function skillFor(taskKind){
    if(SENTENCE.has(taskKind))return 'sentence';
    if(GRAMMAR.has(taskKind))return 'grammar';
    if(TRANSLATION.has(taskKind))return 'vocabulary';
    return 'vocabulary';
  }
  function sourceLanguage(a){
    if(a?.studyLanguage==='en'||a?.studyLanguage==='sk')return a.studyLanguage;
    if(['de_to_en','en_to_de'].includes(a?.kind))return 'en';
    // Prior to bilingual mode, language was always Slovak. Don't award
    // English course skills for an unattributed legacy grammar attempt.
    return 'sk';
  }
  function attemptSkill(a){return a?.skill||skillFor(a?.taskKind||a?.kind);}
  function statsFor(entry,attempts,language='sk'){
    const result={vocabulary:{attempts:0,correct:0},grammar:{attempts:0,correct:0},sentence:{attempts:0,correct:0}};
    if(!entry)return result;
    for(const a of attempts||[]){
      if(a?.entryId!==entry.id || sourceLanguage(a)!==language)continue;
      const skill=attemptSkill(a),s=result[skill];if(!s)continue;
      s.attempts++;if(a.correct)s.correct++;
    }
    return result;
  }
  function summarize(entries,attempts,language='sk'){
    const byId=new Map((entries||[]).map(e=>[e.id,e]));
    const categories={vocabulary:new Set(),grammar:new Set(),sentence:new Set()};
    for(const a of attempts||[]){
      if(!a?.correct||sourceLanguage(a)!==language||!byId.has(a.entryId))continue;
      const skill=attemptSkill(a);if(categories[skill])categories[skill].add(a.entryId);
    }
    const list=[...byId.values()];
    return {
      vocabulary:{count:categories.vocabulary.size,total:list.length},
      grammar:{count:categories.grammar.size,total:list.filter(e=>e.type==='verb'||e.type==='noun').length},
      sentence:{count:categories.sentence.size,total:list.filter(e=>e.type==='phrase').length}
    };
  }
  function translationStates(e,language='sk'){
    const m=e?.reviewModes||{};
    return language==='en'?[m.de_to_en||{},m.en_to_de||{}]:[m.de_to_sk||{},m.sk_to_de||{}];
  }
  function meaningEvidence(e,language='sk'){
    const [a,b]=translationStates(e,language);
    // Legacy review is a broad counter: it may include grammar and can never
    // safely establish that the word's meaning was recalled. Use mode evidence.
    const successes=(Number(a.correct)||0)+(Number(b.correct)||0);
    const days=new Set([...(a.successDays||[]),...(b.successDays||[])]);
    return {successes,days:days.size,activeCorrect:Number(b.correct)||0};
  }
  function grammarReady(e,language='sk'){
    return meaningEvidence(e,language).successes>=1;
  }
  function sentenceReady(e,language='sk'){
    if(e?.type!=='phrase')return false;
    // At least two successful word/phrase-meaning answers; one preview alone
    // must not unlock an advanced sentence-building task.
    return meaningEvidence(e,language).successes>=2;
  }
  function orderCurriculum(items,completedLevels=0,levelSize=5){
    const unique=[...new Map((items||[]).filter(Boolean).map(e=>[e.id,e])).values()];
    const keep=Math.min(unique.length,Math.max(0,Math.floor(completedLevels))*levelSize);
    const ordered=unique.slice(0,keep);
    const remaining=unique.slice(keep);
    const groups={verb:[],noun:[],other:[],phrase:[]};
    for(const entry of remaining)(groups[entry.type]||groups.other).push(entry);
    const types=['verb','noun','other'];let turn=0;
    function nextWord(){
      for(let j=0;j<types.length;j++){
        const idx=(turn+j)%types.length,queue=groups[types[idx]];
        if(queue.length){turn=(idx+1)%types.length;return queue.shift();}
      }
      return null;
    }
    while(ordered.length<unique.length){
      const pos=ordered.length,level=Math.floor(pos/levelSize)+1,slot=pos%levelSize;
      // Starting users see only individual words during the first four levels.
      // From level five, introduce one phrase per level, two every third level.
      const sentenceSlot=pos>=20 && (slot===levelSize-1 || (level%3===0 && slot===levelSize-2));
      const next=sentenceSlot?(groups.phrase.shift()||nextWord()):(nextWord()||groups.phrase.shift());
      if(!next)break;
      ordered.push(next);
    }
    return ordered;
  }
  function label(skill,ui='sk'){
    const names=ui==='en'?{vocabulary:'WORD MEANING',grammar:'GRAMMAR',sentence:'SENTENCE PRACTICE'}:
      {vocabulary:'VÝZNAM SLOVA',grammar:'GRAMATIKA',sentence:'PRÁCA S VETOU'};
    return names[skill]||names.vocabulary;
  }
  function explain(entry,kind,ui='sk'){
    const en=ui==='en';
    const notes={
      perfect:en?'Perfekt combines haben/sein with Partizip II. Keep sich for reflexive verbs; include the full form, but not the subject.':
        'Perfekt tvorí haben/sein + Partizip II. Pri zvratných slovesách zachovaj sich; zadaj celý tvar bez podmetu.',
      preterite:en?'Präteritum is a simple past tense. For separable verbs, the prefix stands at the end of the clause. Type the full form without the subject.':
        'Präteritum je jednoduchý minulý čas. Pri odlučiteľnom slovese stojí predpona na konci vety. Napíš celý tvar bez podmetu.',
      case_article:en?'Singular definite articles: der → den (acc.) / dem (dat.); die → die / der; das → das / dem.':
        'Určité členy v jednotnom čísle: der → den (ak.) / dem (dat.); die → die / der; das → das / dem.',
      article:en?'Learn the noun together with its article: der, die or das.':
        'Podstatné meno sa uč spolu s členom: der, die alebo das.',
      plural:en?'The plural must be learned for each noun. All plural nouns use the definite article die in the nominative.':
        'Množné číslo sa uč pri každom podstatnom mene. V nominatíve majú všetky množné čísla určitý člen die.'
    };
    return notes[kind]||'';
  }
  return {skillFor,sourceLanguage,attemptSkill,statsFor,summarize,meaningEvidence,grammarReady,sentenceReady,orderCurriculum,label,explain};
})();
