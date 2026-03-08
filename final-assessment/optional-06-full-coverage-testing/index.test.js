import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

test('mengembalikan hasil penjumlahan', () => {
  assert.strictEqual(sum(1, 2), 3);
});

test('mengembalikan 0 jika type nya bukan number', () => {
  assert.strictEqual(sum('a', 2), 0);
});

test('mengembalikan 0 jika angka negatif', () => {
  assert.strictEqual(sum(-1, 2), 0);
});