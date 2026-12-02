// Big centre start-light sequence during countdown.
export function drawStartLights(p, race) {
  if (race.countdown <= 0) return;
  const lit = race.countdown > 2.2 ? 1 : race.countdown > 1.4 ? 2 : race.countdown > 0.6 ? 3 : 4;
  p.usePanels();
  p.rrect(490, 128, 300, 92, 18, 0x0b1020, 0.92);
  p.useScene();
  for (let i = 0; i < 4; i++) {
    p.circle(545 + i * 64, 166, 24, i < lit ? 0xff2233 : 0x3a1420, 1);
    if (i < lit) p.circle(545 + i * 64, 166, 32, 0xff2233, 0.3);
  }
  p.text("GET READY", 640, 196, 17, 0xffffff, "center", "800");
}
