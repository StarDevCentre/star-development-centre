const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const ts=require('typescript');
function load(file,imports={}){const exports={};const source=ts.transpileModule(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;vm.runInNewContext(source,{exports,require:name=>imports[name]||require(name),Date,Error,Set});return exports;}
const journey=load('lib/starSignupJourney.ts');
const {journeySteps,stepError,playerAge,updateAnswer,answerFor,journeyPositionProfile}=journey;
const base={id:'11111111-1111-4111-8111-111111111111',first_name:'Alex',last_name:'Fixture',date_of_birth:'2013-05-20',guardian_id:'guardian',portal_player_id:'22222222-2222-4222-8222-222222222222',version:1,details:{journey_version:'nova-v1',experience:'More than 3 years'}};
assert.equal(playerAge('2013-05-20',new Date('2026-05-19')),12);assert.equal(playerAge('2013-05-20',new Date('2026-05-20')),13);assert.equal(playerAge('2013-02-31'),null);assert.equal(playerAge('100000-01-01'),null);
const older=journeySteps(base),young=journeySteps({...base,date_of_birth:'2020-01-01',details:{experience:'New to football',journey_respondent:'Parent answering'}});
assert(older.some(s=>s.id==='ambitions'));assert(older.some(s=>s.id==='playing_history'));assert(!young.some(s=>s.id==='ambitions'));assert(!young.some(s=>s.id==='playing_history'));assert(young.some(s=>s.id==='new-player'));assert(young.find(s=>s.id==='positions').options.includes('Still exploring'));
const handover=older.findIndex(s=>s.id==='handover');assert(handover>0);assert(older.slice(handover+1,-1).every(s=>s.audience==='player'));assert(older.slice(handover+1).every(s=>!['medical','support','contact_email','public_photos'].includes(s.key)));
for(const key of ['coaching_media','public_photos','public_video','public_name']){const step=older.find(s=>s.key===key);assert(step.required);assert.deepEqual(Array.from(step.options),['Yes','No']);assert(stepError(step,base));}
assert.equal(older.find(s=>s.id==='availability').required,undefined);assert(older.find(s=>s.id==='availability').copy.includes('STAR will contact you'));
assert(older.find(s=>s.id==='identification-photo').copy.includes('separate'));assert(older.find(s=>s.id==='card-photo').cardPhoto);
const medical=journeySteps({...base,details:{medical:'Details below'}});assert(medical.find(s=>s.id==='allergies').required);assert(!older.find(s=>s.id==='allergies'));
assert(journeySteps({...base,details:{confidence:'Very nervous'}}).some(s=>s.id==='confidence-support'));
assert(stepError(older.find(s=>s.id==='date_of_birth'),{...base,date_of_birth:'2025-01-01'}));assert(stepError(older.find(s=>s.id==='contact_email'),{...base,details:{contact_email:'invalid'}}));
const changed=updateAnswer(base,'first_name','Sam');assert.equal(changed.first_name,'Sam');assert.equal(base.first_name,'Alex');assert.equal(answerFor(updateAnswer(base,'learning','Demonstration'),'learning'),'Demonstration');
assert.deepEqual(Array.from(journeyPositionProfile('Centre back · Full back · Winger · Still exploring')),['Defender','Forward']);
assert.equal(new Set(older.map(s=>s.id)).size,older.length);
const {syncJourneyCard}=load('lib/starSignupSync.ts',{'./starSignupJourney':journey});
(async()=>{
 const events=[];let failUpdate=false;
 const db={
  storage:{from(bucket){return {
   download:async name=>{events.push(['download',bucket,name]);return bucket==='player-intake-photos'?{data:'photo',error:null}:{data:null,error:{statusCode:'404'}};},
   upload:async(name,data,options)=>{events.push(['upload',bucket,name,options]);return {error:null};}
  };}},
  from(table){return {update(value){events.push(['update',table,value]);return {
   eq(key,id){events.push(['filter',key,id]);return {select(){return {
    single:async()=>failUpdate?{error:Error('offline')}:{data:{player_id:id},error:null}
   };}};}
  };}};}
 };
 await syncJourneyCard(db,base,'someone-else');assert.equal(events.length,0);
 const p={...base,details:{...base.details,positions:'Striker',stronger_foot:'Right',goals:'Enjoy my team',journey_card_photo:base.id+'/33333333-3333-4333-8333-333333333333.jpg'}};
 await syncJourneyCard(db,p,'guardian');const upload=events.find(e=>e[0]==='upload');assert.equal(upload[1],'player-card-photos');assert(upload[2].startsWith(base.portal_player_id+'/'));assert.equal(upload[3].upsert,false);const patch=events.find(e=>e[0]==='update')[2];assert.equal(patch.portrait_mode,'photo_initials');assert.equal(patch.builder_on_card,false);assert.equal(patch.updated_by,'guardian');assert.deepEqual(Array.from(patch.preferred_positions),['Forward']);assert(!('medical' in patch));assert.equal(events.find(e=>e[0]==='filter')[2],base.portal_player_id);
 await assert.rejects(()=>syncJourneyCard(db,{...p,details:{...p.details,journey_card_photo:'another-player/photo.jpg'}},'guardian'),/choose the player-card photo again/);
 failUpdate=true;await assert.rejects(()=>syncJourneyCard(db,p,'guardian'),/assessment request is saved/);
 console.log('Passed: adaptive question branches, parent handover boundary, four explicit consents, age/contact validation, separate portraits, family-scoped card sync and retryable partial failure.');
})().catch(e=>{console.error(e);process.exitCode=1;});
