const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const ts=require('typescript');
const React=require('react');
function compile(file,requireModule,globals={}){
  const exports={};
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(require('node:path').join(__dirname,'..',file),'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022}}).outputText,{exports,require:requireModule,...globals});
  return exports;
}
const timeline=compile('lib/starIntroTimeline.ts',require);
const photography=compile('lib/starIntroPhotography.ts',require);
test('shared intro and former preview links enter live parent signup instead of a fictional form',()=>{
  for(const file of ['app/onboarding/intro/page.tsx','app/onboarding/preview/page.tsx']){
    const redirect=destination=>{throw Object.assign(Error('redirect'),{destination});};
    const page=compile(file,name=>name==='next/navigation'?{redirect}:require(name));
    assert.throws(()=>page.default(),error=>error.destination==='/parent-portal?mode=signup#parent-account');
  }
});
test('public signup gates the entire live portal before account checks, while normal login stays direct',async()=>{
  const page=compile('app/parent-portal/page.tsx',name=>name==='react/jsx-runtime'?require(name):name.includes('StarCinematicIntro')?{StarCinematicEntry:'FilmEntry'}:name.includes('ParentPortal')?{ParentPortal:'LivePortal'}:name.includes('ParentAppChrome')?{ParentMobileHeader:'MobileHeader'}:name.includes('programmeOptions')?{programmeSignInReturn:()=>undefined}:{programmes:[]});
  function nodes(n){return !n||typeof n!=='object'?[]:Array.isArray(n)?n.flatMap(nodes):[n,...nodes(n.props?.children)];}
  const signup=nodes(await page.default({searchParams:Promise.resolve({mode:'signup'})}));
  const gate=signup.find(n=>n.type==='FilmEntry');assert(gate?.props.forceReplay,'Prior previews cannot skip the assessment film');
  assert.equal(gate.props.children.type,'LivePortal','Account checks and signed-in screens mount after the film');
  assert.equal(gate.props.children.props.introEnabled,false,'The account form cannot start a second film');
  const login=nodes(await page.default({searchParams:Promise.resolve({})}));
  assert(!login.some(n=>n.type==='FilmEntry'),'Normal parent login is not an assessment entry');
});
test('opening has a bounded duration, readable final hold and deterministic cut points',()=>{
  assert.equal(timeline.starIntroDuration,25000,'Opening lasts 25 seconds');
  assert(timeline.starIntroShots.every(shot=>shot.duration>=600),'Cuts remain distinct rather than rapid full-screen flashing');
  let time=0;
  timeline.starIntroShots.forEach((shot,index)=>{
    assert.equal(timeline.starIntroPosition(time).index,index);
    assert.equal(timeline.starIntroPosition(time+shot.duration-1).index,index);
    time+=shot.duration;
  });
  assert.equal(timeline.starIntroShots.at(-1).id,'star');
  assert(timeline.starIntroShots.at(-1).duration>=2500);
});
function boundary({seen=false,blocked=false,reduced=false,forceReplay=false,enabled=true,mountRoot=null}={}){
  const state=[],effects=[],listeners=new Map();let cursor=0,effectCursor=0,writes=0,tree,observer;
  const document={body:{style:{overflow:'auto'}}};
  const window={sessionStorage:{getItem(){if(blocked)throw Error('blocked');return seen?'seen':null;},setItem(){if(blocked)throw Error('blocked');writes++;}},matchMedia(){return {matches:reduced,addEventListener(){},removeEventListener(){}};},addEventListener:(key,fn)=>listeners.set(key,fn),removeEventListener:key=>listeners.delete(key)};
  const hooks={...React,useState(value){const i=cursor++;if(!(i in state))state[i]=typeof value==='function'?value():value;return[state[i],value=>state[i]=typeof value==='function'?value(state[i]):value];},useRef(value){const i=cursor++;if(!(i in state))state[i]={current:value};return state[i];},useCallback(fn){cursor++;return fn;},useEffect(fn,deps){const i=effectCursor++;const old=effects[i];if(!old||deps.some((d,j)=>d!==old.deps[j]))effects[i]={deps,fn,cleanup:old?.cleanup,pending:true};}};
  let controls;
  const {StarIntroBoundary}=compile('components/StarIntroBoundary.tsx',name=>name==='react'?hooks:name==='react/jsx-runtime'?require(name):{unlockNovaAudio(){}},{window,document,MutationObserver:class {constructor(callback){observer=this;this.callback=callback;this.active=false;}observe(){this.active=true;}disconnect(){this.active=false;}}});
  const child=React.createElement('input',{'aria-label':'Nova question'});
  function render(){cursor=effectCursor=0;tree=StarIntroBoundary({children:child,forceReplay,enabled,intro:c=>{controls=c;return React.createElement('dialog');}});if(tree.props.ref)tree.props.ref.current=mountRoot;return tree;}
  function flush(){for(const entry of effects)if(entry?.pending){entry.cleanup?.();entry.pending=false;entry.cleanup=entry.fn();}render();}
  render();
  return {render,flush,child,document,listeners,mutate(){if(observer?.active)observer.callback();},get observing(){return observer?.active??false;},get controls(){return controls;},get tree(){return tree;},get writes(){return writes;},unmount(){for(const entry of effects)entry?.cleanup?.();}};
}
test('Nova is gated until completion, duplicate completion writes once, and scrolling is restored',()=>{
  const h=boundary();assert.notEqual(h.tree.props.children,h.child);
  h.flush();h.flush();assert.notEqual(h.tree.props.children,h.child);assert.equal(h.document.body.style.overflow,'hidden');
  h.controls.complete();h.controls.complete();h.render();h.flush();
  assert.equal(h.tree.props.children,h.child);assert.equal(h.writes,1);assert.equal(h.document.body.style.overflow,'auto');
  h.unmount();
});
test('Escape skips cleanly, and returning sessions and resumed forms bypass the film',()=>{
  const h=boundary();h.flush();h.flush();h.listeners.get('keydown')({key:'Escape'});h.render();h.flush();assert.equal(h.tree.props.children,h.child);h.unmount();
  for(const options of [{seen:true},{enabled:false}]){const h=boundary(options);h.flush();assert.equal(h.tree.props.children,h.child);h.unmount();}
});
test('replay, reduced motion and unavailable storage never prevent reaching Nova',()=>{
  for(const options of [{seen:true,forceReplay:true},{blocked:true},{reduced:true}]){
    const h=boundary(options);h.flush();assert(h.controls);assert.equal(h.controls.reducedMotion,!!options.reduced);
    h.controls.complete();h.render();h.flush();assert.equal(h.tree.props.children,h.child);h.unmount();
  }
});
test('a fresh assessment entry replays a previously seen intro once before opening live Nova',()=>{
  const h=boundary({seen:true,forceReplay:true});h.flush();h.flush();
  assert.notEqual(h.tree.props.children,h.child,'An earlier visit cannot bypass this assessment opening');
  h.controls.complete();h.render();h.flush();
  assert.equal(h.tree.props.children,h.child);
  h.render();h.flush();
  assert.equal(h.tree.props.children,h.child,'The film does not restart while answering Nova');
  assert.equal(h.writes,1);h.unmount();
});
test('film completion waits for account checks, then brings Nova and her answer into view once',()=>{
  let ready=false,focused=0,scrolled=0;
  const conversation={scrollIntoView(options){assert.equal(options.block,'start');scrolled++;}};
  const question={matches:()=>true,focus(options){assert.equal(options.preventScroll,true);focused++;},closest:()=>conversation};
  const heading={focus(){assert.fail('Nova must take priority over the surrounding portal heading');}};
  const root={querySelector(selector){if(!ready)return null;return selector==='.journey-question'?question:heading;}};
  const h=boundary({mountRoot:root});h.flush();h.flush();h.controls.complete();h.render();h.flush();
  assert.equal(focused,0);assert.equal(h.observing,true,'Keep waiting while the account is loading');
  ready=true;h.mutate();assert.equal(focused,1);assert.equal(scrolled,1);assert.equal(h.observing,false);
  h.mutate();h.render();h.flush();assert.equal(focused,1,'Later form updates must not steal focus');h.unmount();
});

test('every photographic beat uses a distinct available image, including the three split panels',()=>{
  let shot=0;
  const hooks={...React,useRef:value=>({current:value}),useEffect(){},useState(value){return[value===0?shot:value,()=>{}];}};
  const {StarCinematicIntro}=compile('components/StarCinematicIntro.tsx',name=>name==='react'?hooks:name==='react-dom'?{createPortal:node=>node}:name==='react/jsx-runtime'?require(name):name==='../lib/starIntroTimeline'?timeline:name==='../lib/starIntroPhotography'?photography:{},{document:{body:{}}});
  function nodes(node){return !node||typeof node!=='object'?[]:Array.isArray(node)?node.flatMap(nodes):[node,...nodes(node.props?.children)];}
  const used=[];
  timeline.starIntroShots.forEach((_entry,index)=>{
    shot=index;
    const tree=StarCinematicIntro({complete(){},reducedMotion:false});
    used.push(...nodes(tree).filter(n=>typeof n.type==='function'&&n.type.name==='Picture').map(n=>n.props.src));
  });
  assert.equal(used.length,18);
  assert.equal(new Set(used).size,used.length,'A photograph cannot be reused for another beat');
  assert.deepEqual([...used].sort(),[...photography.starIntroPhotoSources].sort());
  for(const source of used)assert(fs.statSync(require('node:path').join(__dirname,'..','public',source)).size>1000,source);
});

function filmHarness({rejectAudio=false,reducedMotion=false}={}){
  const state=[],effects=[],frames=new Map(),listeners=new Map(),timers=[];let cursor=0,ec=0,nextFrame=0,tree,completed=0;
  const style={values:{},setProperty(k,v){this.values[k]=v;}};
  const animation={currentTime:0,pause(){}};
  const stage={dataset:{},getAnimations(){return[animation];}};
  const audio={currentTime:0,readyState:4,paused:true,muted:false,play(){if(rejectAudio)return Promise.reject(Error('blocked'));this.paused=false;return Promise.resolve();},pause(){this.paused=true;}};
  const dialog={style,showModal(){},close(){}};
  const document={body:{},hidden:false,addEventListener:(k,f)=>listeners.set(k,f),removeEventListener:k=>listeners.delete(k)};
  const window={setTimeout:f=>{timers.push(f);return timers.length;},clearTimeout(){}};
  const hooks={...React,useState(v){const i=cursor++;if(!(i in state))state[i]=v;return[state[i],v=>state[i]=typeof v==='function'?v(state[i]):v];},useRef(v){const i=cursor++;if(!(i in state))state[i]={current:v};return state[i];},useEffect(fn,deps){const i=ec++,old=effects[i];if(!old||deps.some((v,j)=>v!==old.deps[j]))effects[i]={deps,fn,cleanup:old?.cleanup,pending:true};}};
  const {StarCinematicIntro}=compile('components/StarCinematicIntro.tsx',name=>name==='react'?hooks:name==='react-dom'?{createPortal:n=>n}:name==='react/jsx-runtime'?require(name):name==='../lib/starIntroTimeline'?timeline:name==='../lib/starIntroPhotography'?photography:{},{document,window,Image:class{complete=false;},requestAnimationFrame:fn=>{frames.set(++nextFrame,fn);return nextFrame;},cancelAnimationFrame:id=>frames.delete(id)});
  const complete=()=>completed++;
  function nodes(n){return !n||typeof n!=='object'?[]:Array.isArray(n)?n.flatMap(nodes):[n,...nodes(n.props?.children)];}
  function render(){cursor=ec=0;tree=StarCinematicIntro({complete,reducedMotion});for(const n of nodes(tree))if(n.props?.ref){n.props.ref.current=n.type==='audio'?audio:n.type==='dialog'?dialog:n.props['data-shot']?(stage.dataset.shot=n.props['data-shot'],stage):{style};}return tree;}
  function flush(){for(const e of effects)if(e?.pending){e.cleanup?.();e.pending=false;e.cleanup=e.fn();}render();}
  function textContent(n){return n==null||typeof n==='boolean'?'':typeof n==='string'?n:Array.isArray(n)?n.map(textContent).join(''):textContent(n.props?.children);}
  function button(label){return nodes(tree).find(n=>n.type==='button'&&(n.props['aria-label']===label||textContent(n).replace(/[↗→]/g,'').trim()===label));}
  render();flush();timers.forEach(f=>f());render();flush();
  return {audio,stage,animation,style,document,render,flush,button,allowAudio(){rejectAudio=false;},mediaEvent(name){nodes(tree).find(n=>n.type==='audio').props[name]();},get buttons(){return nodes(tree).filter(n=>n.type==='button');},get tree(){return tree;},get completed(){return completed;},tick(now){const pending=[...frames.values()];frames.clear();pending.forEach(f=>f(now));render();},hide(value){document.hidden=value;listeners.get('visibilitychange')();render();flush();},unmount(){effects.forEach(e=>e.cleanup?.());}};
}
test('the preparation screen defaults to sound and keeps the FX choice when the control-free film starts',async()=>{
  const h=filmHarness();assert.equal(h.audio.paused,true,'No sound before a user gesture');
  assert.equal(h.buttons.length,2,'Only Begin and the FX choice are offered');
  assert(h.button("Let's Begin"));assert(h.button('Turn FX Off'));
  h.button('Turn FX Off').props.onClick();h.render();
  assert.equal(h.tree.props['data-light-fx'],false);assert.equal(h.completed,0);
  h.button("Let's Begin").props.onClick();await new Promise(setImmediate);h.render();h.flush();
  assert.equal(h.audio.paused,false);assert.equal(h.audio.muted,false);
  assert.equal(h.tree.props['data-light-fx'],false,'The preparation choice lasts throughout playback');
  assert.equal(h.buttons.length,0,'There are no button controls during the film');
  h.audio.currentTime=24;h.tick(100);assert.equal(h.buttons.length,0,'The final frame adds no further prompt');
  h.unmount();assert.equal(h.audio.paused,true);
});
test('the recording drives cuts and light cues, pauses when hidden and opens Nova immediately at the end',async()=>{
  const h=filmHarness();h.button("Let's Begin").props.onClick();await new Promise(setImmediate);h.render();h.flush();
  h.audio.currentTime=8.9;h.tick(100);h.tick(116);
  assert.equal(h.stage.dataset.shot,'strike');assert(Math.abs(h.animation.currentTime-75)<1);
  const before=h.style.values['--film-progress'];
  h.audio.readyState=1;h.tick(5000);assert.equal(h.style.values['--film-progress'],before,'Buffering freezes the picture');h.audio.readyState=4;
  h.hide(true);assert.equal(h.audio.paused,true);
  h.tick(6000);assert.equal(h.style.values['--film-progress'],before);
  h.hide(false);await new Promise(setImmediate);assert.equal(h.audio.paused,false);
  h.audio.currentTime=12.7;h.tick(6020);assert.equal(h.stage.dataset.shot,'kit');
  h.audio.currentTime=25;h.tick(7000);assert.equal(h.completed,1);assert.equal(h.audio.paused,true);
  h.mediaEvent('onEnded');assert.equal(h.completed,1,'Media end and animation end cannot complete twice');h.unmount();
});
test('a blocked audio start can be retried without introducing a silent-play choice',async()=>{
  const h=filmHarness({rejectAudio:true});h.button("Let's Begin").props.onClick();await new Promise(setImmediate);h.render();h.flush();
  assert.equal(h.tree.props['data-started'],false);assert.equal(h.buttons.length,2);assert(!h.button('Play without sound'));
  h.allowAudio();h.button("Let's Begin").props.onClick();await new Promise(setImmediate);h.render();h.flush();
  assert.equal(h.tree.props['data-started'],true);assert.equal(h.audio.paused,false);assert.equal(h.buttons.length,0);h.unmount();
});
test('reduced motion goes directly to Nova from Begin and a media failure during the film cannot trap the user',async()=>{
  const reduced=filmHarness({reducedMotion:true});assert.equal(reduced.tree.props['data-light-fx'],false);
  assert(!reduced.button('Turn FX Off'));reduced.button("Let's Begin").props.onClick();
  assert.equal(reduced.completed,1);assert.equal(reduced.audio.paused,true);reduced.unmount();
  const h=filmHarness();h.button("Let's Begin").props.onClick();await new Promise(setImmediate);h.render();h.flush();
  h.mediaEvent('onError');assert.equal(h.completed,1);assert.equal(h.audio.paused,true);h.unmount();
});
test('cut points follow measured musical hits and light envelopes return to darkness between beats',()=>{
  for(const s of timeline.starIntroShots.slice(1))assert(s.duration>0);
  let at=0;for(const shot of timeline.starIntroShots){if(at)assert(timeline.starIntroBeats.some(b=>Math.abs(b.at-at)<=1));at+=shot.duration;}
  for(const beat of timeline.starIntroBeats){assert(timeline.starIntroAccent(beat.at+18).power>0);assert.equal(timeline.starIntroAccent(beat.at+240).power,0);}
  assert.equal(timeline.starIntroAccent(0).power,0);
  assert(fs.statSync(require('node:path').join(__dirname,'..','public',timeline.starIntroAudio)).size>100000);
});
test('hard hits have a stronger held flash while secondary percussion gives brief, milder interleaved strobes',()=>{
  assert.equal(timeline.starIntroSecondaryBeats.length,timeline.starIntroBeats.length-1);
  timeline.starIntroSecondaryBeats.forEach((beat,index)=>{
    assert(beat.at>timeline.starIntroBeats[index].at+150);
    assert(beat.at<timeline.starIntroBeats[index+1].at-150);
    const hit=timeline.starIntroAccent(beat.at+10);
    assert.equal(hit.power,0,'The offbeat does not trigger a hard flash');
    assert(hit.secondaryPower>0&&hit.secondaryPower<=.36);
    assert.equal(timeline.starIntroAccent(beat.at+75).secondaryPower,0,'Secondary flashes release quickly');
  });
  for(const beat of timeline.starIntroBeats){
    const hit=timeline.starIntroAccent(beat.at+18);
    assert(hit.power>hit.secondaryPower*2,'Hard hits remain visually dominant');
    assert.equal(timeline.starIntroAccent(beat.at+34).power,hit.power,'The main flash lasts across display frames');
    assert(hit.power<=1);
  }
  assert.equal(timeline.starIntroAccent(0).secondaryPower,0);
  assert.equal(timeline.starIntroAccent(25000).secondaryPower,0);
});
