import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

test('menjumlahkan dua angka positif', () => {
  assert.strictEqual(sum(1, 2), 3);
});

test('menjumlahkan angka negatif', () => {
  assert.strictEqual(sum(-1, -2), -3);
});

test('menjumlahkan angka positif dan negatif', () => {
  assert.strictEqual(sum(5, -2), 3);
});

test('menjumlahkan dengan nol', () => {
  assert.strictEqual(sum(5, 0), 5);
});