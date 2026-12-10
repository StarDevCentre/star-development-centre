// Export only authored prompts; never accept or import customer records.
const fs=require('node:fs'),ts=require('typescript'),path=require('node:path');
require.extensions['.ts']=(mod,file)=>mod._compile(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,file);
const {journeySteps}=require('../lib/starSignupJourney.ts');const {journeyNarration,novaClipKey,accountNarration,tourStops}=require('../lib/novaNarration.ts');
const clips=new Map();function add(text){const key=novaClipKey(text);if(clips.has(key)&&clips.get(key)!==text)throw Error('Audio key collision');clips.set(key,text);}
for(const date_of_birth of ['2019-05-20','2012-05-20'])for(const experience of ['New to football','1–3 years'])for(const journey_respondent of ['Player answering','Parent answering']){
 const p={first_name:'',last_name:'',date_of_birth,details:{experience,journey_respondent,medical:'Details below',confidence:'Very nervous'}};
 for(const s of journeySteps(p))add(journeyNarration(s,p));
}
accountNarration.forEach(add);tourStops.forEach(s=>add(s.title+' '+s.copy));
add('Let’s check your name. Your name stays with your family account. Your daughter’s questions come next.');
add('Which number can STAR contact you on? You can leave this blank for now. We’ll ask for a safety contact number before her assessment.');
for(const copy of ['This is a fictional welcome preview. No player details or assessment request have been sent to STAR.','Your details are with STAR. We’ll contact your parent to arrange your free assessment. Here’s your first STAR player card.','Your answers are saved. Your parent or guardian needs to review them and send the assessment request.'])add('Welcome to STAR! '+copy);
const out=path.join(__dirname,'../public/nova/audio/catalogue.json');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,JSON.stringify([...clips].map(([key,text])=>({key,text})),null,2)+'\n');console.log(`Exported ${clips.size} authored voice clips.`);
