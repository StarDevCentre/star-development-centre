import test from 'node:test';
import assert from 'node:assert/strict';
import config from '../next.config.ts';

const expected = {
  'content-security-policy': "base-uri 'self'; object-src 'none'; frame-ancestors 'self'",
  'x-frame-options': 'SAMEORIGIN',
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'permissions-policy': 'camera=(self), microphone=(self), geolocation=(self), usb=()',
};

function asMap(headers) {
  return Object.fromEntries(headers.map(({key,value})=>[key.toLowerCase(),value]));
}

test('production headers protect all routes and retain existing cache / robots rules', async () => {
  const previous = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV = 'production';
  try {
    const rules = await config.headers();
    const global = rules.find(r=>r.source==='/:path*');
    assert.ok(global);
    assert.deepEqual(asMap(global.headers), expected);
    for (const prefix of ['parent-portal','player-portal','staff','onboarding','api','share']) {
      const rule = rules.find(r=>r.source===`/${prefix}/:path*`);
      assert.equal(asMap(rule.headers)['x-robots-tag'],'noindex, nofollow, noarchive');
    }
    const fonts=rules.find(r=>r.source==='/fonts/:path*');
    assert.equal(asMap(fonts.headers)['cache-control'],'public, max-age=31536000, immutable');
  } finally {
    if(previous===undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV=previous;
  }
});

test('preview retains global protection and no-index behaviour',async()=>{
  const previous = process.env.VERCEL_ENV;
  process.env.VERCEL_ENV='preview';
  try {
    const rules=await config.headers();
    const headers=asMap(rules.filter(r=>r.source==='/:path*').flatMap(r=>r.headers));
    for(const [key,value] of Object.entries(expected)) assert.equal(headers[key],value);
    assert.equal(headers['x-robots-tag'],'noindex, nofollow, noarchive');
  } finally {
    if(previous===undefined) delete process.env.VERCEL_ENV; else process.env.VERCEL_ENV=previous;
  }
});

test('existing website redirects stay intact',async()=>{
  const rules=await config.redirects();
  assert.ok(rules.some(r=>r.source==='/programmes'&&r.destination==='/find-your-programme'&&r.permanent));
  assert.ok(rules.some(r=>r.source==='/programmes/sparks-bridgwater'&&r.destination==='/programmes/sparks'&&r.permanent));
  assert.ok(rules.some(r=>r.source==='/book'&&r.destination==='/register'&&r.permanent));
  assert.ok(rules.some(r=>r.destination==='https://starfootball.uk/:path*'&&r.permanent));
});
