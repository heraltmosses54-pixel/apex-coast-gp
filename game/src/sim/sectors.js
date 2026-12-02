// Three sectors per lap; crossing a sector banks the unbanked chain.
import { bankChain } from "./chain.js";
export function updateSectors(race) {
  const p = race.player;
  const frac = ((p.dist % race.trackLength) + race.trackLength) % race.trackLength / race.trackLength;
  const sector = Math.floor(frac * 3);
  if (sector !== p.sector && race.time > 3) {
    const banked = bankChain(race);
    if (banked > 400) race.toast = { text: "SECTOR BANKED +" + banked.toLocaleString("en-US"), t: 1.8 };
    race.sfxQueue.push("bank");
  }
  p.sector = sector;
}
