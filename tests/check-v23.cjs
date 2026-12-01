const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'),data=name=>JSON.parse(fs.readFileSync(path.join(root,name),'utf8')).entries;
const core=data('A2plus-jadro-lekcie-1-8-v2.json'),full=data('A2plus-kompletny-slovnik-1-8-v2.json'),pack=data('A2plus-EN-priority-L1-L5.json');
const key=e=>e.type+'::'+e.de.trim().toLocaleLowerCase('de-DE');
const keyset=new Set(pack.map(key));
if(pack.length!==666||keyset.size!==pack.length)throw Error('Incorrect pack size / duplicate');
if(full.length!==2500||core.length!==1050)throw Error('Incorrect base dictionary');
const coreKey=new Set(core.map(key));if([...keyset].some(k=>!coreKey.has(k)))throw Error('EN pack created new words');
for(let lesson=1;lesson<=8;lesson++){
 const selection=core.filter(e=>e.tags?.includes('Jadro A2+ L'+lesson));
 if(selection.length!==150)throw Error('Lesson '+lesson+' count '+selection.length);
 const translated=selection.filter(e=>!!e.en).length;
 console.log('Lesson',lesson,translated,'/150 translated');
 if(lesson<=5&&translated!==150)throw Error('Missing EN translation for '+lesson);
}
const ctx={globalThis:{DTI18N:{getStudyLanguage:()=> 'en'}},DeutschSRS:{hasStudied:e=>!!e.review?.attempts,isNew:()=>false}};
vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'duo-game.js'),'utf8')+';globalThis.game=DeutschGame;',ctx);
const game=ctx.globalThis.game;
for(let lesson=1;lesson<=5;lesson++){
 const words=core.filter(e=>e.tags?.includes('Jadro A2+ L'+lesson)).map((e,i)=>({...e,id:`l${lesson}word${i}`,review:{attempts:5,correct:4,wrong:1,streak:3},reviewModes:{}}));
 const exam=game.buildExam(words,words);
 if(exam.length!==50||exam.filter(x=>['perfect','preterite','case_article','plural','article'].includes(x.kind)).length<13)throw Error('Exam invalid L'+lesson);
 for(let level=1;level<=30;level++){
  const focus=words.slice((level-1)*5,level*5);
  const review=words.slice(0,(level-1)*5);
  const tasks=game.buildOpening(focus,review,words,level);
  if(tasks.length!==10||tasks.filter(t=>t.kind==='buildSentence').length<1||tasks.filter(t=>t.kind==='clozeChoice').length<1)throw Error('Question types missing L'+lesson+' level '+level+' '+tasks.map(t=>t.kind));
 }
 console.log('Lesson',lesson,'30 levels, 50-question final exam OK');
}
const old=JSON.parse(fs.readFileSync(path.join(root,'A2plus-EN-priority-L1-L3.json'),'utf8')).entries;
for(const e of old){const added=pack.find(x=>key(x)===key(e));if(!added||added.en!==e.en)throw Error('Changed earlier EN value '+e.de);}
console.log('PASS: ID-stable merge by type+German, old English unchanged, all 5 lesson generators OK.');
