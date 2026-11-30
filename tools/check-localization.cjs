/* No dependencies. Run from the release root: node tools/check-localization.cjs */
'use strict';
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const ctx={localStorage:{getItem:k=>k.includes('interface')?'en':'sk'},document:{addEventListener(){}},globalThis:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'i18n.js'),'utf8'),ctx);
const translate=ctx.globalThis.DTI18N.translateText;
const cases=JSON.parse(fs.readFileSync(path.join(root,'tests/localization-cases.json'),'utf8'));
let failed=0;
for(const [source,expected] of cases){
  const actual=translate(source);
  if(actual!==expected){console.error(`FAIL: ${JSON.stringify(source)}\n  expected: ${expected}\n  actual:   ${actual}`);failed++;}
}
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const js=fs.readFileSync(path.join(root,'app.js'),'utf8');
const worker=fs.readFileSync(path.join(root,'sw.js'),'utf8');
for(const [label,condition] of [
  ['HTML version',html.includes('v2.2.1')],
  ['App version',js.includes("const APP_VERSION = '2.2.1'" )],
  ['Offline cache version',worker.includes('deutsch-trainer-static-v2.2.1')],
  ['English import prompt',js.includes('CHATGPT_PROMPT_EN')],
  ['English user guide',fs.existsSync(path.join(root,'USER_GUIDE_EN.md'))]
]){if(!condition){console.error('FAIL: '+label);failed++;}}
console.log(`Localization cases: ${cases.length-failed}/${cases.length} (plus release consistency checks).`);
if(failed)process.exitCode=1;
