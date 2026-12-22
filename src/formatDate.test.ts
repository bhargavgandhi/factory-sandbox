import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from './formatDate.ts';

test('pads single digits with a zero', () => {
  assert.equal(formatDate(new Date(Date.UTC(2026, 0, 5))).length, 10);
});

test('uses four digits for the year', () => {
  assert.match(formatDate(new Date(Date.UTC(2026, 0, 5))), /\/2026$/);
});
