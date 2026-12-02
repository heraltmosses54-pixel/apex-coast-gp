// Keyboard driving input: arrows/WASD, Shift/Space nitro, Z/Ctrl drift.
export class KeyboardInput {
  constructor(onKey) {
    this.keys = new Set();
    window.addEventListener("keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      if (onKey) onKey(e.code);
    });
    window.addEventListener("keyup", (e) => this.keys.delete(e.code));
  }
  has(...codes) { return codes.some(c => this.keys.has(c)); }
  drivingInput() {
    return {
      steer: (this.has("ArrowRight", "KeyD") ? 1 : 0) - (this.has("ArrowLeft", "KeyA") ? 1 : 0),
      throttle: this.has("ArrowUp", "KeyW"),
      brake: this.has("ArrowDown", "KeyS"),
      nitro: this.has("ShiftLeft", "ShiftRight", "Space"),
      drift: this.has("KeyZ", "ControlLeft", "AltLeft", "KeyX"),
    };
  }
}
