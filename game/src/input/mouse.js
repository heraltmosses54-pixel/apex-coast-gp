// Mouse tracking scaled into the 1280x720 game coordinate space.
export function attachMouse(canvas, registry, onFirstInput) {
  function toGame(e) {
    const r = canvas.getBoundingClientRect();
    registry.mouse.x = (e.clientX - r.left) / r.width * 1280;
    registry.mouse.y = (e.clientY - r.top) / r.height * 720;
  }
  canvas.addEventListener("pointermove", toGame);
  canvas.addEventListener("pointerdown", (e) => { toGame(e); registry.mouse.clicked = true; if (onFirstInput) onFirstInput(); });
}
