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
function boundary({seen=false,blocked=false,reduced=false,forceReplay=false,enabled=true}={}){
  const state=[],effects=[],listeners=new Map();let cursor=0,effectCursor=0,writes=0,tree;
  const document={body:{style:{overflow:'auto'}}};
  const window={sessionStorage:{getItem(){if(blocked)throw Error('blocked');return seen?'seen':null;},setItem(){if(blocked)throw Error('blocked');writes++;}},matchMedia(){return {matches:reduced,addEventListener(){},removeEventListener(){}};},addEventListener:(key,fn)=>listeners.set(key,fn),removeEventListener:key=>listeners.delete(key)};
  const hooks={...React,useState(value){const i=cursor++;if(!(i in state))state[i]=typeof value==='function'?value():value;return[state[i],value=>state[i]=typeof value==='function'?value(state[i]):value];},useRef(value){const i=cursor++;if(!(i in state))state[i]={current:value};return state[i];},useCallback(fn){cursor++;return fn;},useEffect(fn,deps){const i=effectCursor++;const old=effects[i];if(!old||deps.some((d,j)=>d!==old.deps[j]))effects[i]={deps,fn,cleanup:old?.cleanup,pending:true};}};
  let controls;
  const {StarIntroBoundary}=compile('components/StarIntroBoundary.tsx',name=>name==='react'?hooks:name==='react/jsx-runtime'?require(name):{unlockNovaAudio(){}},{window,document});
  const child=React.createElement('input',{'aria-label':'Nova question'});
  function render(){cursor=effectCursor=0;tree=StarIntroBoundary({children:child,forceReplay,enabled,intro:c=>{controls=c;return React.createElement('dialog');}});return tree;}
  function flush(){for(const entry of effects)if(entry?.pending){entry.cleanup?.();entry.pending=false;entry.cleanup=entry.fn();}render();}
  render();
  return {render,flush,child,document,listeners,get controls(){return controls;},get tree(){return tree;},get writes(){return writes;},unmount(){for(const entry of effects)entry?.cleanup?.();}};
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

test('light effects can be switched off without skipping, and reduced motion suppresses them',()=>{
  const states=[];let cursor=0,completed=0;
  const hooks={...React,useRef:value=>({current:value}),useEffect(){},useState(value){const i=cursor++;if(!(i in states))states[i]=value;return[states[i],v=>states[i]=typeof v==='function'?v(states[i]):v];}};
  const {StarCinematicIntro}=compile('components/StarCinematicIntro.tsx',name=>name==='react'?hooks:name==='react-dom'?{createPortal:node=>node}:name==='react/jsx-runtime'?require(name):name==='../lib/starIntroTimeline'?timeline:{},{document:{body:{}}});
  function render(reducedMotion=false){cursor=0;return StarCinematicIntro({complete:()=>completed++,reducedMotion});}
  function nodes(node){return !node||typeof node!=='object'?[]:Array.isArray(node)?node.flatMap(nodes):[node,...nodes(node.props?.children)];}
  let tree=render();assert.equal(tree.props['data-light-fx'],true);
  nodes(tree).find(n=>n.props?.['aria-label']==='Turn light effects off').props.onClick();
  tree=render();assert.equal(tree.props['data-light-fx'],false);assert.equal(completed,0);
  nodes(tree).find(n=>n.props?.['aria-label']==='Turn light effects on').props.onClick();
  tree=render(true);assert.equal(tree.props['data-light-fx'],false);
  assert(!nodes(tree).some(n=>n.props?.className==='film-light-toggle'));
  assert(!nodes(tree).some(n=>n.props?.['aria-label']==='Pause introduction'));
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
