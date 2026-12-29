import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatDate } from './formatDate.ts';

test('pads single digits with a zero', () => {
  assert.equal(formatDate(new Date(Date.UTC(2026, 0, 5))).length, 10);
});

test('uses four digits for the year', () => {
  assert.match(formatDate(new Date(Date.UTC(2026, 0, 5))), /\/2026$/);
});

test('AC1: shows 5 January 2026 day first', () => {
  assert.equal(formatDate(new Date(Date.UTC(2026, 0, 5))), '05/01/2026');
});

test('AC2: shows 25 December 2026 day first', () => {
  assert.equal(formatDate(new Date(Date.UTC(2026, 11, 25))), '25/12/2026');
});

test('AC1: shows a dash for an invalid date', () => {
  for (const invalid of [new Date('not a date'), new Date(''), new Date(NaN)]) {
    assert.equal(formatDate(invalid), '-');
  }
});
