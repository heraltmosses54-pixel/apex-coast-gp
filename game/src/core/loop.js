// Fixed-step simulation clock so physics is frame-rate independent.
export class FixedStepLoop {
  constructor(stepHz) { this.step = 1 / stepHz; this.acc = 0; }
  advance(dt, update) {
    this.acc += Math.min(dt, 0.1);
    let n = 0;
    while (this.acc >= this.step && n < 8) { update(this.step); this.acc -= this.step; n++; }
    if (n === 8) this.acc = 0;
  }
}
