import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import ts from 'typescript';

const source = readFileSync(new URL('../app/palacinke/card-flip-motion.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } });
const { cardFlipMotion } = await import('data:text/javascript;base64,' + Buffer.from(compiled.outputText).toString('base64'));

test('card holds the pancake and coffee faces at the two ends without extra spins', () => {
  const front = cardFlipMotion(0);
  const back = cardFlipMotion(1);
  assert.equal(front.angle, 0);
  assert.equal(front.coffee, false);
  assert.equal(back.angle, 180);
  assert.equal(back.coffee, true);
  assert.deepEqual(cardFlipMotion(.15), front);
  assert.deepEqual(cardFlipMotion(.85), back);
  assert.deepEqual(cardFlipMotion(-10), front);
  assert.deepEqual(cardFlipMotion(10), back);
  assert.deepEqual(cardFlipMotion(NaN), front);
});

test('one continuous half-turn changes the visible face once and reverses along the same path', () => {
  let previous = cardFlipMotion(0);
  let switches = 0;
  const forward = [];
  for (let sample = 0; sample <= 1000; sample++) {
    const pose = cardFlipMotion(sample / 1000);
    assert.ok(pose.angle >= previous.angle && pose.angle <= 180);
    assert.ok(pose.angle - previous.angle < .5);
    if (pose.coffee !== previous.coffee) {
      switches++;
      assert.ok(Math.abs(pose.angle - 90) < .5);
    }
    previous = pose;
    forward.push(pose);
  }
  assert.equal(switches, 1);
  for (let sample = 1000; sample >= 0; sample--) assert.deepEqual(cardFlipMotion(sample / 1000), forward[sample]);
});
