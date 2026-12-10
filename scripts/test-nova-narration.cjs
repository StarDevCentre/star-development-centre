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
test('every authored prompt resolves to its versioned Sineád recording',()=>{
 const manifest=require('../public/nova/audio/manifest.json');
 assert.deepEqual(Object.keys(manifest).sort(),catalogue.map(c=>c.key).sort());
 for(const c of catalogue){
  assert.equal(novaClipKey(c.text),c.key);
  assert.equal(manifest[c.key],`/nova/audio/sinead-v1/${c.key}.mp3`);
  const recording=fs.readFileSync(require('node:path').join(__dirname,'../public',manifest[c.key]));
  assert(recording.length>1200);
  assert(recording.subarray(0,3).toString()==='ID3'||(recording[0]===0xff&&(recording[1]&0xe0)===0xe0),'Recording must have an MP3 header');
 }
});
