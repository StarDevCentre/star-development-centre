const {test}=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),ts=require('typescript'),React=require('react');
const source=ts.transpileModule(fs.readFileSync(require('node:path').join(__dirname,'../components/useNovaSpeech.ts'),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;
function harness({blocked=false}={}){
 const state=[],effects=[];let cursor=0,effect=0,text='Hello',output,plays=0,paused=0;const listeners={};
 const hooks={useRef(v){const i=cursor++;return state[i]||(state[i]={current:v});},useState(v){const i=cursor++;if(!(i in state))state[i]=v;return[state[i],v=>state[i]=v];},useEffect(fn,deps){const i=effect++;if(!effects[i]||deps.some((d,j)=>d!==effects[i].deps[j])){effects[i]?.cleanup?.();effects[i]={deps,cleanup:fn()};}}};
 class Audio{paused=true;currentTime=0;pause(){this.paused=true;paused++;}play(){plays++;if(blocked)return Promise.reject(new DOMException('Gesture required','NotAllowedError'));this.paused=false;this.onplay?.();return Promise.resolve();}}
 const exports={};vm.runInNewContext(source,{exports,require:n=>n==='react'?hooks:{novaClipKey:t=>t},Audio,DOMException,Event,window:{addEventListener:(k,fn)=>listeners[k]=fn,removeEventListener:k=>delete listeners[k],dispatchEvent:e=>listeners[e.type]?.()},document:{hidden:false,addEventListener:(k,fn)=>listeners[k]=fn,removeEventListener:k=>delete listeners[k]},fetch:async path=>({ok:true,json:async()=>path.includes('envelopes')?{Hello:[.4,.8],Next:[.5,.9]}:{Hello:'/nova/audio/hello.mp3',Next:'/nova/audio/next.mp3'}})});
 return{render(value=text,enabled=true){text=value;cursor=effect=0;output=exports.useNovaSpeech(text,enabled);return output;},async settle(){await new Promise(r=>setImmediate(r));return this.render();},allow(){blocked=false;},dispose(){effects.forEach(e=>e.cleanup?.());},get plays(){return plays;},get paused(){return paused;},get output(){return output;}};
}
test('speech starts automatically, changes with the question, and stops on leaving',async()=>{
 const h=harness();h.render();await h.settle();assert.equal(h.plays,1);assert(h.output.speaking);h.render('Next');await h.settle();assert.equal(h.plays,2);assert(h.paused>=2);h.dispose();assert(h.paused>=3);
});
test('blocked autoplay is reported and a replay gesture starts the same narration',async()=>{
 const h=harness({blocked:true});h.render();await h.settle();assert(h.output.blocked);assert(!h.output.speaking);h.allow();await h.output.play();h.render();assert(h.output.speaking);assert(!h.output.blocked);h.dispose();
});
test('tour narration waits for the actual Player Space to be ready',async()=>{
 const h=harness();h.render('Hello',false);assert.equal(h.plays,0);h.render('Hello',true);await h.settle();assert.equal(h.plays,1);h.dispose();
});
