import assert from 'node:assert/strict';
import { test } from 'node:test';
import { withRegisterSource } from './register-link-source';

const REGISTER = 'https://app.gefahrstoff-qr.de/register';

test('hängt die Herkunftsseite an und behält vorhandene Parameter', () => {
  const url = new URL(withRegisterSource(`${REGISTER}?utm_source=landing`, '/blog/a/', false));
  assert.equal(url.searchParams.get('utm_source'), 'landing');
  assert.equal(url.searchParams.get('von'), '/blog/a/');
  assert.equal(url.searchParams.has('intern'), false);
});

test('ein zweiter Klick verdoppelt den Parameter nicht', () => {
  const once = withRegisterSource(REGISTER, '/', true);
  assert.equal(withRegisterSource(once, '/', true), once);
  assert.equal(new URL(once).searchParams.get('intern'), '1');
});
