// Painter abstraction: PixiJS Graphics + pooled Text, Canvas2D fallback if WebGL fails.
export class Painter {
  constructor(app, canvas2d) {
    this.app = app || null; this.ctx = canvas2d || null;
    this.texts = []; this.textCursor = 0;
    if (app) {
      this.scene = new PIXI.Graphics();
      this.panels = new PIXI.Graphics();
      this.hudLayer = new PIXI.Graphics();
      this.fxLayer = new PIXI.Graphics();
      app.stage.addChild(this.scene, this.panels);
      this.applyPanelFilters();
      app.stage.addChild(this.hudLayer, this.fxLayer);
    }
  }
  applyPanelFilters() {
    try {
      const F = window.PIXI && PIXI.filters;
      if (!F) return;
      const shadow = new F.DropShadowFilter({ offset: { x: 5, y: 7 }, color: 0x05070f, alpha: 0.5, blur: 2, quality: 3 });
      shadow.padding = 26;
      const bevel = new F.BevelFilter({ rotation: 45, thickness: 2, lightColor: 0xffffff, lightAlpha: 0.5, shadowColor: 0x000000, shadowAlpha: 0.5 });
      bevel.padding = 8;
      this.panels.filters = [shadow, bevel];
    } catch (e) { this.panels.filters = null; }
  }
  begin() {
    this.textCursor = 0;
    if (this.app) { this.scene.clear(); this.panels.clear(); this.hudLayer.clear(); this.fxLayer.clear(); this.g = this.scene; }
    else { this.ctx.clearRect(0, 0, 1280, 720); }
  }
  end() { for (let i = this.textCursor; i < this.texts.length; i++) this.texts[i].visible = false; }
  usePanels() { if (this.app) this.g = this.panels; }
  useScene() { if (this.app) this.g = this.hudLayer; }
  useWorld() { if (this.app) this.g = this.scene; }
  useFx() { if (this.app) this.g = this.fxLayer; }
  css(hex, alpha) {
    return "rgba(" + ((hex >> 16) & 255) + "," + ((hex >> 8) & 255) + "," + (hex & 255) + "," + (alpha === undefined ? 1 : alpha) + ")";
  }
  poly(pts, color, alpha) {
    if (pts.length < 3) return;
    if (this.app) { this.g.poly(pts.flatMap(p => [p[0], p[1]])).fill({ color, alpha: alpha === undefined ? 1 : alpha }); }
    else { const c = this.ctx; c.fillStyle = this.css(color, alpha); c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fill(); }
  }
  rect(x, y, w, h, color, alpha) { this.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], color, alpha); }
  rrect(x, y, w, h, r, color, alpha) {
    if (this.app) this.g.roundRect(x, y, w, h, r).fill({ color, alpha: alpha === undefined ? 1 : alpha });
    else { const c = this.ctx; c.fillStyle = this.css(color, alpha); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  }
  strokeRrect(x, y, w, h, r, width, color, alpha) {
    if (this.app) this.g.roundRect(x, y, w, h, r).stroke({ width, color, alpha: alpha === undefined ? 1 : alpha });
    else { const c = this.ctx; c.strokeStyle = this.css(color, alpha); c.lineWidth = width; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); }
  }
  circle(x, y, r, color, alpha) {
    if (this.app) this.g.circle(x, y, r).fill({ color, alpha: alpha === undefined ? 1 : alpha });
    else { const c = this.ctx; c.fillStyle = this.css(color, alpha); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
  }
  ellipse(x, y, rx, ry, color, alpha) {
    if (this.app) this.g.ellipse(x, y, rx, ry).fill({ color, alpha: alpha === undefined ? 1 : alpha });
    else { const c = this.ctx; c.fillStyle = this.css(color, alpha); c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
  }
  line(x1, y1, x2, y2, width, color, alpha) {
    if (this.app) this.g.moveTo(x1, y1).lineTo(x2, y2).stroke({ width, color, alpha: alpha === undefined ? 1 : alpha });
    else { const c = this.ctx; c.strokeStyle = this.css(color, alpha); c.lineWidth = width; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  }
  text(str, x, y, size, color, align, weight, alpha) {
    align = align || "left"; weight = weight || "700";
    if (this.app) {
      let t = this.texts[this.textCursor];
      if (!t) { t = new PIXI.Text({ text: "", style: { fontFamily: "Arial, sans-serif" } }); this.app.stage.addChild(t); this.texts.push(t); }
      this.textCursor++;
      t.visible = true; t.text = String(str);
      t.style.fontSize = size; t.style.fill = color; t.style.fontWeight = weight;
      t.style.fontFamily = "Arial, Helvetica, sans-serif";
      t.alpha = alpha === undefined ? 1 : alpha;
      t.anchor.set(align === "center" ? 0.5 : align === "right" ? 1 : 0, 0);
      t.position.set(x, y);
    } else {
      const c = this.ctx; c.fillStyle = this.css(color, alpha);
      c.font = weight + " " + size + "px Arial, sans-serif"; c.textAlign = align; c.textBaseline = "top";
      c.fillText(String(str), x, y);
    }
  }
  textShadow(str, x, y, size, color, align, weight) {
    this.text(str, x + 2, y + 2, size, 0x000000, align, weight, 0.55);
    this.text(str, x, y, size, color, align, weight, 1);
  }
}
