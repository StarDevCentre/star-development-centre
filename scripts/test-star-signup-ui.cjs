const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const ts=require('typescript');const React=require('react');
function compile(file,req){const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText,{exports,require:req,Date,Set,Error});return exports;}
const graph=compile('lib/starSignupJourney.ts',require);const narration=compile('lib/novaNarration.ts',require);
function nodes(n){if(!n||typeof n!=='object')return [];if(Array.isArray(n))return n.flatMap(nodes);return [n,...nodes(n.props?.children)];}
function text(n){if(n==null||typeof n==='boolean')return '';if(typeof n==='string')return n;if(Array.isArray(n))return n.map(text).join(' ');return text(n.props?.children);}
function harness(file,props){const states=[],effects=[];let cursor=0,effect=0,tree;const hooks={...React,useRef(v){const i=cursor++;if(!(i in states))states[i]={current:v};return states[i];},useState(v){const i=cursor++;if(!(i in states))states[i]=typeof v==='function'?v():v;return[states[i],x=>states[i]=typeof x==='function'?x(states[i]):x];},useEffect(fn,deps){const i=effect++;if(!effects[i]||deps.some((d,j)=>d!==effects[i][j])){effects[i]=deps;fn();}}};
 const mod=compile(file,name=>name==='react'?hooks:name==='react/jsx-runtime'?require(name):name==='../lib/starSignupJourney'?graph:name==='../lib/novaNarration'?narration:name==='./NovaGuide'?{NovaGuide:'NovaGuide'}:name==='./StarSignupWelcome'?{JourneyPortrait:'Portrait'}:{}),Component=Object.values(mod)[0];
 const h={render(){cursor=effect=0;tree=Component(props);return tree;},find(predicate){const result=nodes(tree).find(predicate);assert(result,'Expected UI control');return result;},async flush(){await new Promise(r=>setImmediate(r));h.render();},get tree(){return tree;}};h.render();return h;}
const seed={id:'qa',first_name:'Alex',last_name:'Fixture',date_of_birth:'2013-05-20',version:3,details:{journey_step:'medical'}};
(async()=>{
 const saved=[],props={draft:seed,onChange:p=>props.draft=p,onSave:async p=>{saved.push(p);props.draft={...p,version:p.version+1};},onReview(){},onExit(){},onPhoto:async()=>{}};
 const h=harness('components/StarSignupJourney.tsx',props);
 h.find(n=>n.type==='button'&&text(n).includes('Details below')).props.onClick();
 // Submit before rerendering: the latest tap must be retained and conditional health fields must appear.
 h.find(n=>n.type==='form').props.onSubmit({preventDefault(){}});await h.flush();
 assert.equal(saved[0].details.medical,'Details below');assert.equal(saved[0].details.journey_step,'medical_details');assert(h.find(n=>n.props?.question==='Which conditions affect her participation?'));assert.equal(props.draft.version,4);
 let calls=0;props.onSave=async()=>{calls++;throw Error('offline');};h.render();
 h.find(n=>n.type==='textarea').props.onChange({target:{value:'Discuss emergency plan with STAR'}});
 const form=h.find(n=>n.type==='form');form.props.onSubmit({preventDefault(){}});form.props.onSubmit({preventDefault(){}});await h.flush();
 assert.equal(calls,1,'Repeated taps cannot submit duplicate saves');assert(h.find(n=>n.props?.question==='Which conditions affect her participation?'));assert(text(h.tree).includes('offline'));
 // A fresh mount resumes the last saved question rather than starting again.
 const resume=harness('components/StarSignupJourney.tsx',props);assert(resume.find(n=>n.props?.question==='Which conditions affect her participation?'));
 let accountSubmitted=0;const account={name:'',email:'',password:'',adultConfirmed:false,busy:false,showPassword:false,onName:v=>account.name=v,onEmail:v=>account.email=v,onPassword:v=>account.password=v,onAdult:v=>account.adultConfirmed=v,onTogglePassword(){},onSubmit(){accountSubmitted++;}};
 const a=harness('components/NovaAccountSignup.tsx',account);assert(a.find(n=>n.props?.welcome===true),'The first mobile screen greets with full-body Nova');
 for(const [value,type] of [['QA Parent','name'],['qa@example.invalid','email'],['fixture password long enough','new-password']]){const inputs=nodes(a.tree).filter(n=>n.type==='input');assert.equal(inputs.length,1);assert.equal(inputs[0].props.autoComplete,type);inputs[0].props.onChange({target:{value}});a.find(n=>n.type==='form').props.onSubmit({preventDefault(){}});a.render();}
 assert(!nodes(a.tree).some(n=>n.props?.welcome===true),'Later questions use compact Nova');assert.equal(accountSubmitted,0);const checkbox=a.find(n=>n.type==='input'&&n.props.type==='checkbox');checkbox.props.onChange({target:{checked:true}});a.find(n=>n.type==='form').props.onSubmit({preventDefault(){}});assert.equal(accountSubmitted,1);assert(account.adultConfirmed);
 console.log('Passed: rapid answer/save retention, conditional question insertion, failed-save recovery, duplicate-click lock, saved-step resume and one-field account signup.');
})().catch(e=>{console.error(e);process.exitCode=1;});
