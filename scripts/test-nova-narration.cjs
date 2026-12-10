const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),ts=require('typescript');
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {journeySteps}=require('../lib/starSignupJourney.ts'),{journeyNarration,novaClipKey,accountNarration,tourStops}=require('../lib/novaNarration.ts');
const catalogue=require('../public/nova/audio/catalogue.json'),keys=new Set(catalogue.map(c=>c.key));
test('every adaptive question has an authored recording without including the player identity',()=>{
 for(const date_of_birth of ['2019-06-10','2012-05-10'])for(const experience of ['New to football','1–3 years',''])for(const journey_respondent of ['Player answering','Parent answering'])for(const medical of ['None known','Details below']){
 const p={first_name:'PRIVATE_FIRST',last_name:'PRIVATE_SURNAME',date_of_birth,details:{preferred_name:'PRIVATE_NICKNAME',experience,journey_respondent,medical,confidence:'Very nervous'}};
 for(const s of journeySteps(p)){const text=journeyNarration(s,p);assert(!text.includes('PRIVATE_'),'A private name cannot enter the speech catalogue');assert(keys.has(novaClipKey(text)),`Missing recording: ${s.id} / ${text}`);}
 }
 for(const text of accountNarration)assert(keys.has(novaClipKey(text)));
 for(const stop of tourStops)assert(keys.has(novaClipKey(stop.title+' '+stop.copy)));
});
test('the shipped audio manifest resolves every authored prompt to a real nonempty recording and volume envelope',()=>{
 const manifest=require('../public/nova/audio/manifest.json'),envelopes=require('../public/nova/audio/envelopes.json');
 for(const c of catalogue){assert.equal(novaClipKey(c.text),c.key);assert(manifest[c.key]);assert.match(manifest[c.key],/^\/nova\/audio\/[a-f0-9]{8}\.mp3$/);assert(fs.statSync(require('node:path').join(__dirname,'../public',manifest[c.key])).size>1200);assert(envelopes[c.key].some(n=>n>0));assert(envelopes[c.key].every(n=>n>=0&&n<=1));}
});
