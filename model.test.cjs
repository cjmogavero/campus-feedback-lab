const { test } = require('node:test');
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const html = readFileSync(join(__dirname, 'index.html'), 'utf8');
const model = html.split('<script>')[1].split('const get =')[0];
const { train, holdout, predict, results, correct, skipped, fit } =
  runInNewContext(model + '\n;({train, holdout, predict, results, correct, skipped, fit})');

test('balanced splits without repeated comments', () => {
  for (const group of train) assert.equal(group.length, 12);
  for (const group of holdout) assert.equal(group.length, 6);
  assert.equal(new Set([...train.flat(), ...holdout.flat()].map(s => s.toLowerCase())).size, 54);
});
test('blank, unknown and tied evidence go to review', () => {
  for (const text of ['', '???', 'xylophone', 'the a on']) assert.equal(predict(text).label, -1);
  assert.equal(fit([['day'], ['day']])('day').label, -1);
});
test('case and punctuation do not change the classification', () => {
  assert.equal(predict('ROOM!!!').label, 1);
  assert.equal(predict('room').label, 1);
});
test('normalized scores sum to one', () => {
  for (const {scores} of results) assert.ok(Math.abs(scores.reduce((a,b)=>a+b,0)-1)<1e-10);
});
test('reproduce the documented evaluation, including abstentions', () => {
  assert.equal(results.length, 18);
  assert.equal(correct, 13);
  assert.equal(skipped, 2);
  assert.equal(results.filter(r=>r.label>=0 && r.truth!==r.label).length, 3);
});
