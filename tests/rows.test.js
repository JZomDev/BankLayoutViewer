const test = require('node:test');
const assert = require('node:assert');
const { moveRow } = require('../assets/js/helpers/rows.js');

const layout = () => ({ height: 8, items: [
  { x: 0, y: 0, id: 1 }, { x: 3, y: 1, id: 2 }, { x: 5, y: 1, id: 3 }, { x: 2, y: 7, id: 4 }
] });
const at = l => l.items.map(i => [i.id, i.x, i.y]).sort((a, b) => a[0] - b[0]);

test('moving a row up swaps it with the row above, keeping columns', () => {
  const l = layout();
  assert.strictEqual(moveRow(l, 1, -1), true);
  assert.deepStrictEqual(at(l), [[1, 0, 1], [2, 3, 0], [3, 5, 0], [4, 2, 7]]);
  assert.strictEqual(l.height, 8);
});
test('moving a row down swaps it with the row below', () => {
  const l = layout();
  assert.strictEqual(moveRow(l, 0, 1), true);
  assert.deepStrictEqual(at(l), [[1, 0, 1], [2, 3, 0], [3, 5, 0], [4, 2, 7]]);
});
test('the top row cannot move up', () => {
  const l = layout();
  assert.strictEqual(moveRow(l, 0, -1), false);
  assert.deepStrictEqual(at(l), at(layout()));
});
test('the bottom row moves down into a new row', () => {
  const l = layout();
  assert.strictEqual(moveRow(l, 7, 1), true);
  assert.strictEqual(l.height, 9);
  assert.deepStrictEqual(at(l)[3], [4, 2, 8]);
});
test('a missing height counts as the default 8 rows', () => {
  const l = { items: [{ x: 0, y: 7, id: 1 }] };
  moveRow(l, 7, 1);
  assert.strictEqual(l.height, 9);
});
