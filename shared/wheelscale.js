// TwinDesk — Copyright (C) 2026 inukaasith. GPL-3.0, see LICENSE.
// Scroll speed (#315): the wheel from the other computer times a factor, here on the computer it drives.
// A Mac's helper rounds every wheel event to whole lines or pixels, so a factor like 1.5 on one line would
// always become 2: the part that was cut off is kept and added to the next event instead. (Windows' and
// Linux's helpers keep such a remainder themselves, so there the factor is just multiplied.)
'use strict';

class WheelScale {
  constructor() { this.rx = 0; this.ry = 0; }

  reset() { this.rx = 0; this.ry = 0; }

  // dx, dy: the event's deltas; factor: the setting
  scale(dx, dy, factor) {
    const f = Number.isFinite(factor) && factor > 0 ? factor : 1;
    if (f === 1) { this.reset(); return { dx, dy }; }
    const x = dx * f + this.rx;
    const y = dy * f + this.ry;
    const ox = Math.trunc(x);
    const oy = Math.trunc(y);
    this.rx = x - ox;
    this.ry = y - oy;
    return { dx: ox, dy: oy };
  }
}

module.exports = { WheelScale };
