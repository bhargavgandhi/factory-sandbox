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

test('AC1: pads a year below 1000 to four digits', () => {
  assert.equal(formatDate(new Date('0999-01-05T00:00:00Z')), '05/01/0999');
  assert.equal(formatDate(new Date('0099-12-25T00:00:00Z')), '25/12/0099');
  assert.equal(formatDate(new Date('0000-01-01T00:00:00Z')), '01/01/0000');
});

test('AC2: leaves a year from 1000 upwards as it is', () => {
  assert.equal(formatDate(new Date('1000-01-01T00:00:00Z')), '01/01/1000');
  assert.equal(formatDate(new Date('2026-01-05T00:00:00Z')), '05/01/2026');
});

test('AC3: leaves a negative year as it is', () => {
  assert.equal(formatDate(new Date('-000005-01-05T00:00:00Z')), '05/01/-5');
});