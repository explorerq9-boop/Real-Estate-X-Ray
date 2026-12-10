const test = require('node:test');
const assert = require('node:assert');
const m = require('../utils/metrics');

test('numberValue rejects non-positive and invalid input', () => {
  assert.strictEqual(m.numberValue('12.5'), 12.5);
  assert.strictEqual(m.numberValue('abc'), 0);
  assert.strictEqual(m.numberValue(-3), 0);
  assert.strictEqual(m.numberValue(''), 0);
});

test('classifiers cover boundaries', () => {
  assert.strictEqual(m.classifyPIR(null).score, 0);
  assert.strictEqual(m.classifyPIR(6).label, '属于安全区间');
  assert.strictEqual(m.classifyPIR(6.01).label, '正常区间');
  assert.strictEqual(m.classifyRPR(199).color, 'green');
  assert.strictEqual(m.classifyRPR(501).color, 'red');
  assert.strictEqual(m.classifyCR(24).label, '市场稳定状态');
  assert.strictEqual(m.classifyCR(25).label, '严重过剩');
});

test('computeMetrics on defaults', () => {
  const r = m.computeMetrics({ income: 15, price: 90, rent: 2000, totalUnits: 1000, listingUnits: 50, cityListings: 13200, citySales: 1000 });
  assert.strictEqual(r.pirRaw, 6);
  assert.strictEqual(r.rprRaw, 450);
  assert.strictEqual(r.lrRaw, 5);
  assert.strictEqual(r.crRaw, 13.2);
  assert.strictEqual(r.healthScore, Math.round((95 + 42 + 70 + 72) / 4));
});

test('computeMetrics with empty form yields 0 score', () => {
  const r = m.computeMetrics({});
  assert.strictEqual(r.healthScore, 0);
  assert.strictEqual(r.health.label, '等待输入');
});

test('estimateMacroMonths is clamped to [4, 30]', () => {
  assert.strictEqual(m.estimateMacroMonths({ mom: 110, yoy: 110 }), 4);
  assert.strictEqual(m.estimateMacroMonths({ mom: 90, yoy: 80 }), 30);
});
