import assert from 'node:assert/strict';
import test from 'node:test';
import { validateEmail, validateLoginForm, validatePassword } from '../src/utils/validation.ts';

test('validateEmail rejects empty and whitespace-only values', () => {
  assert.equal(validateEmail(''), 'Please enter your email address.');
  assert.equal(validateEmail('   '), 'Please enter your email address.');
});

test('validateEmail rejects malformed email addresses', () => {
  assert.match(validateEmail('athlete') ?? '', /valid email address/i);
  assert.match(validateEmail('athlete@domain') ?? '', /valid email address/i);
  assert.match(validateEmail('athlete@.com') ?? '', /valid email address/i);
  assert.match(validateEmail('@vanta.performance') ?? '', /valid email address/i);
});

test('validateEmail accepts valid email addresses including trimmed whitespace', () => {
  assert.equal(validateEmail('athlete@vanta.performance'), undefined);
  assert.equal(validateEmail('  coach.alex@clinic.org  '), undefined);
});

test('validatePassword requires a non-empty password', () => {
  assert.equal(validatePassword(''), 'Please enter your password.');
  assert.equal(validatePassword('TestPass123!'), undefined);
});

test('validateLoginForm returns errors for both missing fields and empty object when valid', () => {
  assert.deepEqual(validateLoginForm('', ''), {
    email: 'Please enter your email address.',
    password: 'Please enter your password.',
  });

  assert.deepEqual(validateLoginForm('athlete@vanta.performance', 'TestPass123!'), {});
});
