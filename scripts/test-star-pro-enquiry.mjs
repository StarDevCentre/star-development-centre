import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCoachingEnquiry, formats, venues } from '../app/star-pro/enquiry.ts';
test('all approved coaching formats and locations appear in correctly encoded email drafts', () => {
  for (const format of formats) for (const venue of venues) {
    const url = new URL(buildCoachingEnquiry({club:'Town & County FC',contact:'Coach Name',email:'coach@example.com',team:'U14',format,venue,details:'Possession + finishing?'}));
    assert.equal(url.protocol,'mailto:');
    assert.equal(url.pathname,'coachdmp7@gmail.com');
    assert.equal(url.searchParams.get('subject'),'STAR Pro coaching enquiry');
    const body = url.searchParams.get('body');
    for (const expected of ['Town & County FC','coach@example.com','U14',format,venue,'Possession + finishing?']) assert.ok(body.includes(expected));
  }
});
test('optional requirements are clearly marked for discussion', () => {
  const url = new URL(buildCoachingEnquiry({club:'FC',contact:'Coach',email:'coach@example.com',team:'U16',format:formats[0],venue:venues[0],details:'  '}));
  assert.ok(url.searchParams.get('body').includes('Coaching requirements: To be discussed'));
});
