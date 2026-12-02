// Soft vignette + crash flash framing the race view.
export function drawVignette(p, race) {
  for (let i = 0; i < 5; i++) {
    const a = 0.025 + i * 0.016;
    p.rect(0, 0, 1280, 14 + i * 12, 0x000000, a);
    p.rect(0, 720 - 14 - i * 12, 1280, 14 + i * 12, 0x000000, a);
    p.rect(0, 0, 12 + i * 10, 720, 0x000000, a);
    p.rect(1280 - 12 - i * 10, 0, 12 + i * 10, 720, 0x000000, a);
  }
  if (race && race.crashFlash > 0) p.rect(0, 0, 1280, 720, 0xff2233, race.crashFlash * 0.4);
  if (race && race.player.boosting) p.rect(0, 0, 1280, 720, 0x39d5f0, 0.045);
}
