import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import ts from 'typescript';

const source = readFileSync(new URL('../app/legal/consent-store.ts', import.meta.url), 'utf8');
const compiled = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS } }).outputText;
const sandbox = { exports: {} };
vm.runInNewContext(compiled, sandbox);
const { createConsent, parseConsent, consentLifetime } = sandbox.exports;
const now = 1_800_000_000_000;
const version = 'test-policy:off';

test('unknown or malformed preferences fail closed', () => {
  for (const raw of [null, '', '{', '[]', '{}', 'true', 'null']) assert.equal(parseConsent(raw, version, now), null);
});
test('confirmation persists without accepting optional categories', () => {
  const saved = createConsent(version, now);
  const result = parseConsent(JSON.stringify({...saved, unrelated: true}), version, now + 1);
  assert.equal(result.necessary, true);
  assert.equal(result.updatedAt, now);
  assert.equal(Object.hasOwn(result, 'unrelated'), false);
});
test('policy changes and expiration require a fresh decision', () => {
  const raw = JSON.stringify(createConsent(version, now));
  assert.equal(parseConsent(raw, 'next-policy', now + 1), null);
  assert.equal(parseConsent(raw, version, now + consentLifetime), null);
});
test('invalid timestamps and required-category tampering are rejected', () => {
  for (const patch of [{necessary:false}, {updatedAt:now+120000}, {expiresAt:now-1}, {expiresAt:now+consentLifetime+1}]) {
    assert.equal(parseConsent(JSON.stringify({...createConsent(version,now),...patch}), version, now), null);
  }
});
