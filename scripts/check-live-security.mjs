import assert from 'node:assert/strict';

const origin='https://starfootball.uk';
const expected={
  'content-security-policy': "base-uri 'self'; object-src 'none'; frame-ancestors 'self'",
  'x-frame-options':'SAMEORIGIN',
  'x-content-type-options':'nosniff',
  'referrer-policy':'strict-origin-when-cross-origin',
  'permissions-policy':'camera=(self), microphone=(self), geolocation=(self), usb=()',
};
let failures=0;
for(const path of ['/','/parent-portal','/player-portal','/staff']){
  try{
    const response=await fetch(origin+path,{method:'HEAD',redirect:'follow',signal:AbortSignal.timeout(12000)});
    assert.equal(response.status,200,'Unexpected HTTP status');
    assert.equal(new URL(response.url).origin,origin,'Unexpected final origin');
    for(const [name,value] of Object.entries(expected)){
      assert.equal(response.headers.get(name),value,`Missing or changed ${name}`);
    }
    const hsts=response.headers.get('strict-transport-security')||'';
    assert.ok(Number(/max-age=(\d+)/i.exec(hsts)?.[1])>=31536000,'HSTS missing or too short');
    if(path!=='/')assert.match(response.headers.get('x-robots-tag')||'',/noindex/i,'Portal index protection missing');
    console.log(`PASS ${path}`);
  }catch(error){
    failures++;
    console.error(`FAIL ${path}: ${error.message}`);
  }
}
if(failures)process.exitCode=1;
