const test = require('node:test');
const assert = require('node:assert');
const { addition } = require('./calcul');

test('2 + 3 = 5', () => {
  assert.strictEqual(addition(2, 3), 5);
});
