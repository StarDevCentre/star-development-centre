const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const ts=require('typescript');
require.extensions['.ts']=(mod,filename)=>mod._compile(ts.transpileModule(fs.readFileSync(filename,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020,esModuleInterop:true}}).outputText,filename);
const {NextRequest}=require('next/server');
const {POST}=require('../app/api/coach-application/route.ts');
const valid={name:'Test Coach',email:'applicant@example.com',phone:'01234567890',location:'Bridgwater',experience:'I have coached children in weekly football sessions.',interest:'I enjoy supporting girls with individual development.',adaptation:'I would listen and simplify the activity with the player.',qualifications:'None yet',availability:'Available on Monday afternoons and Friday evenings.',consent:true,website:''};
const request=(data,origin='https://star.example')=>new NextRequest('https://star.example/api/coach-application',{method:'POST',headers:{'content-type':'application/json',origin},body:JSON.stringify(data)});
test('coach application validation and delivery',async t=>{
 const original=global.fetch; const env={...process.env}; let sent=[];
 process.env.STAR_ENQUIRY_ENABLED='true';process.env.RESEND_API_KEY='test';process.env.STAR_ENQUIRY_FROM='test@example.com';
 global.fetch=async(url,opts)=>{sent.push(JSON.parse(opts.body));return Response.json({id:'mock-receipt'});};
 try {
  await t.test('accepts no qualification and sends only email with reply address',async()=>{const r=await POST(request(valid));assert.equal(r.status,200);assert.deepEqual(await r.json(),{ok:true});assert.deepEqual(sent[0].to,['coachdmp7@gmail.com']);assert.equal(sent[0].reply_to,valid.email);assert.match(sent[0].text,/None yet/);});
  await t.test('rejects invalid details, consent, bots and oversized answers without sending',async()=>{const n=sent.length;for(const data of [{...valid,consent:false},{...valid,email:'broken'},{...valid,experience:''},{...valid,website:'bot'},{...valid,name:'Name\nInjected'},{...valid,interest:'x'.repeat(2001)},null,[]])assert.equal((await POST(request(data))).status,400);assert.equal(sent.length,n);assert.equal((await POST(request(valid,'https://evil.example'))).status,403);assert.equal((await POST(request({...valid,experience:'x'.repeat(41000)}))).status,413);});
  await t.test('does not report success for provider failures or missing receipt',async()=>{for(const response of [()=>Response.json({}, {status:500}),()=>Response.json({}),()=>{throw Error('network');}]){global.fetch=async()=>response();assert.equal((await POST(request(valid))).status,502);}});
  await t.test('disabled delivery returns unavailable',async()=>{process.env.STAR_ENQUIRY_ENABLED='false';assert.equal((await POST(request(valid))).status,503);});
 }finally{global.fetch=original;process.env=env;}
});
