// TwinDesk — Copyright (C) 2026 inukaasith. GPL-3.0, see LICENSE.
// shared/wheelscale.js: scroll speed keeps what rounding would lose.
'use strict';
const assert = require('assert');
const { WheelScale } = require('../wheelscale.js');

const w = new WheelScale();
assert.deepStrictEqual(w.scale(3, -2, 1), { dx: 3, dy: -2 }, 'speed 1: untouched');
// 1.5 on single lines: 1, 2, 1, 2 … not always 2
const out = [1, 1, 1, 1].map(() => w.scale(0, 1, 1.5).dy);
assert.deepStrictEqual(out, [1, 2, 1, 2]);
assert.strictEqual(out.reduce((a, b) => a + b, 0), 6);
// 0.5: every second line goes through
w.reset();
assert.deepStrictEqual([1, 1, 1, 1].map(() => w.scale(0, 1, 0.5).dy), [0, 1, 0, 1]);
// negative (up) is symmetric, and bad factors count as 1
w.reset();
assert.deepStrictEqual([1, 1].map(() => w.scale(0, -1, 1.5).dy), [-1, -2]);
assert.deepStrictEqual(w.scale(2, 2, NaN), { dx: 2, dy: 2 });
assert.deepStrictEqual(w.scale(2, 2, 0), { dx: 2, dy: 2 });
console.log('wheelscale: ok');
