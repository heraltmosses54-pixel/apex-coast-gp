// Immediate-mode clickable buttons registered during each draw pass.
import { COL } from "../core/colors.js";
export class ButtonRegistry {
  constructor() { this.buttons = []; this.mouse = { x: -1, y: -1, clicked: false, down: false }; }
  beginFrame() { this.buttons = []; }
  add(id, x, y, w, h, onClick) { this.buttons.push({ id, x, y, w, h, onClick }); }
  hovered(id) {
    const b = this.buttons.find(b => b.id === id);
    return b && this.mouse.x >= b.x && this.mouse.x <= b.x + b.w && this.mouse.y >= b.y && this.mouse.y <= b.y + b.h;
  }
  dispatchClick() {
    if (!this.mouse.clicked) return;
    this.mouse.clicked = false;
    for (let i = this.buttons.length - 1; i >= 0; i--) {
      const b = this.buttons[i];
      if (this.mouse.x >= b.x && this.mouse.x <= b.x + b.w && this.mouse.y >= b.y && this.mouse.y <= b.y + b.h) { b.onClick(); return; }
    }
  }
}
export function drawButton(p, buttons, id, x, y, w, h, label, opts) {
  opts = opts || {};
  buttons.add(id, x, y, w, h, opts.onClick || (() => {}));
  const hover = buttons.hovered(id);
  p.usePanels();
  p.rrect(x, y, w, h, 12, opts.primary ? 0xd63a3a : hover ? 0x24335e : COL.panel, opts.primary ? 1 : 0.92);
  p.strokeRrect(x, y, w, h, 12, 2, opts.primary ? 0xff8a7a : COL.panelEdge, 1);
  p.useScene();
  p.text(label, x + w / 2, y + h / 2 - (opts.size || 19) * 0.62, opts.size || 19, COL.ink, "center", "900");
}
