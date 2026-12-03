/* No third-party dependencies. Run from repository root: node tests/check-v25.cjs */
'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const data=JSON.parse(fs.readFileSync(path.join(root,'A2plus-jadro-lekcie-1-8-v2.json'),'utf8')).entries.map((e,i)=>({...e,id:'item-'+i,reviewModes:{},review:{attempts:0,correct:0,wrong:0}}));
const lang={study:'sk',ui:'sk'};
const context=vm.createContext({console,Date,Math,Number,Set,Map,URL,JSON,RegExp,
  DTI18N:{getStudyLanguage:()=>lang.study,getUiLanguage:()=>lang.ui},
  document:{addEventListener(){}},window:{addEventListener(){}},setInterval(){},
  setTimeout(){},clearTimeout(){},location:{hash:'',protocol:'http:',hostname:'localhost'},
  navigator:{},Intl,structuredClone,updateGreeting(){},
});
context.globalThis=context;
for(const script of ['learning-model.js','spaced.js','duo-game.js','app.js']){
  const code=fs.readFileSync(path.join(root,script),'utf8');
  new vm.Script(code,{filename:script}).runInContext(context);
}
const run=s=>vm.runInContext(s,context);
// Fresh user with full core; priority words first, no new phrases at levels 1–4.
context.__data=data;
run('entries=__data;duoState={id:"duo-progress-v2",lessons:{}}');
for(const study of ['sk','en']){
  lang.study=study;
  for(let lesson=1;lesson<=8;lesson++){
    const pool=run(`duoCoreForLesson('lesson-${lesson}')`);
    assert.equal(pool.length,150,`${study} lesson ${lesson} must include 150`);
    assert.equal(new Set(pool.map(x=>x.de+'|'+x.type)).size,150,'no duplicate words');
    assert.equal(pool.slice(0,20).filter(x=>x.type==='phrase').length,0,'first 4 levels must introduce words');
    assert.equal(pool.filter(x=>x.type==='phrase').length,lesson===6?34:35,'phrases preserved, not dropped');
    for(let level=1;level<=30;level++){
      const focus=pool.slice((level-1)*5,level*5);
      assert.equal(focus.length,5);
      context.__focus=focus;context.__review=[];context.__pool=pool;
      const tasks=run(`DeutschGame.buildOpening(__focus,__review,__pool,${level})`);
      // Restrict skill gating to studied items. No fictitious future phrases.
      assert.equal(tasks.length,10,`ten opening tasks at ${study}:${lesson}:${level}`);
      assert(!tasks.some(t=>['buildSentence','clozeChoice'].includes(t.kind)),'new learner must not be quizzed on an unknown sentence');
    }
  }
}
// Opt-in migration reorders only the uncompleted section and keeps completed levels intact.
const migrationInput=run("duoCoreForLesson('lesson-1')");
const legacyOrder=[...migrationInput.slice(0,10), ...migrationInput.slice(10).reverse()];
context.__migration=legacyOrder;
const migrate=run('DeutschLearning.orderCurriculum(__migration,2,5)');
assert.equal(migrate.length,150);
assert.equal(JSON.stringify(migrate.slice(0,10).map(e=>e.id)),JSON.stringify(legacyOrder.slice(0,10).map(e=>e.id)));
assert.equal(migrate.slice(10,20).filter(e=>e.type==='phrase').length,0);
assert.equal(new Set(migrate.map(e=>e.id)).size,150);
// Core data integrity: English content must remain complete for eight lessons.
const full=JSON.parse(fs.readFileSync(path.join(root,'A2plus-kompletny-slovnik-1-8-v2.json'),'utf8')).entries;
assert.equal(full.length,2500);
assert.equal(full.filter(e=>!!e.en).length,1050);
// Preserve all 150 position snapshots when upgrading a learner on old curriculum.
lang.study='sk';
const baseline=run("duoCoreForLesson('lesson-1')");
const old=[baseline[30],...baseline.filter(e=>e.id!==baseline[30].id)];
context.__oldIds=old.map(e=>e.id);
run('duoState.lessons["lesson-1"]={completed:[1,2],coreIds:__oldIds,best:{1:14,2:15}}');
const stable=run("duoCoreForLesson('lesson-1')");
assert.equal(JSON.stringify(stable.map(e=>e.id)),JSON.stringify(old.map(e=>e.id)),'legacy order must remain identical');
assert.equal(JSON.stringify(Array.from(run("duoLessonState('lesson-1').completed"))), '[1,2]');
// Check semantic readiness, independent skill evidence, bilingual isolation.
const verb={id:'v',type:'verb',reviewModes:{de_to_sk:{correct:1,successDays:['2026-11-29']},sk_to_de:{correct:0},de_to_en:{correct:0}}};
const phrase={id:'p',type:'phrase',de:'Wir besuchen unsere Freunde.',sk:'Navštevujeme priateľov.',en:'We visit our friends.',reviewModes:{de_to_sk:{correct:1},sk_to_de:{correct:0}}};
context.__verb=verb;context.__phrase=phrase;
assert.equal(run('DeutschLearning.grammarReady(__verb,"sk")'),true);
assert.equal(run('DeutschLearning.grammarReady(__verb,"en")'),false);
assert.equal(run('DeutschLearning.sentenceReady(__phrase,"sk")'),false);
phrase.reviewModes.sk_to_de.correct=1;
assert.equal(run('DeutschLearning.sentenceReady(__phrase,"sk")'),true);
assert.equal(run('DeutschLearning.sentenceReady(__phrase,"en")'),false);
const attempts=[
 {entryId:'v',kind:'de_to_sk',correct:true,studyLanguage:'sk',skill:'vocabulary'},
 {entryId:'v',kind:'perfect',correct:true,studyLanguage:'sk',skill:'grammar'},
 {entryId:'p',kind:'sk_to_de',correct:true,studyLanguage:'sk',skill:'sentence',taskKind:'buildSentence'},
 {entryId:'v',kind:'de_to_en',correct:true,studyLanguage:'en',skill:'vocabulary'}
];
context.__attempts=attempts;
const sk=run('DeutschLearning.summarize([__verb,__phrase],__attempts,"sk")');
const en=run('DeutschLearning.summarize([__verb,__phrase],__attempts,"en")');
assert.equal(sk.vocabulary.count,1);assert.equal(sk.grammar.count,1);assert.equal(sk.sentence.count,1);
assert.equal(en.vocabulary.count,1);assert.equal(en.grammar.count,0);assert.equal(en.sentence.count,0);
assert.equal(run('DeutschLearning.skillFor("buildSentence")'),'sentence');
assert.equal(run('DeutschLearning.skillFor("perfect")'),'grammar');
assert.equal(run('DeutschLearning.skillFor("de_to_en")'),'vocabulary');
// One verified phrase with two correct meanings may be used, one-time exposure cannot.
lang.study='sk';
const source=[phrase,...data.slice(0,30)];
context.__source=source;
const withReady=run('DeutschGame.buildOpening(__source.slice(1,6),__source.slice(6,16),__source,8)');
assert.equal(withReady.length,10);
assert(!withReady.some(t=>t.kind==='buildSentence'&&t.entryId!=='p'));
// Core stats logic must not treat a translated phrase as proof of conjugation.
assert.equal(run('DeutschLearning.statsFor(__phrase,__attempts,"sk").grammar.correct'),0);
// Avoid misplaced strings or script cache leftovers.
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const sw=fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert(html.includes('learning-model.js?v=2.5'));assert(sw.includes('learning-model.js?v=2.5'));
assert(html.includes('id="duoSkillMap"')&&html.includes('id="questionSkillBadge"'));
assert(html.includes('id="switchLearningPlanBtn"'));
assert(fs.readFileSync(path.join(root,'app.js'),'utf8').includes("$('switchLearningPlanBtn').addEventListener('click',switchToStagedLearning)"));
console.log('PASS v2.5: 8 lessons × 30 levels × SK/EN, staged ordering, old snapshots, 3 skills, sentence gating, bilingual evidence, UI assets.');
