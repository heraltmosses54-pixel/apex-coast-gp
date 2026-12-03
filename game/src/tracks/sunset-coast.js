// Track 1: Sunset Coast — sea, palms, sweeping cliff curves at golden hour.
export const SUNSET_COAST = {
  id: "sunset-coast", name: "SUNSET COAST", sub: "Cliff road · golden hour · sea breeze",
  grip: 1.0, weather: "sunset", corners: 14,
  sky: [0x2b1055, 0x7597de, 0xff9a5c, 0xffd194], sun: 0xffdf8a,
  groundA: 0x2e7d5b, groundB: 0x31855f, roadA: 0x3a3f4a, roadB: 0x424855,
  rumbleA: 0xf2f2f2, rumbleB: 0xd63a3a, fog: 0xf7b267, sea: 0x1d6f9f,
  scenery: ["palm", "lamp", "palm", "sign", "rock", "palm", "chevron"],
  // The finish sits on a sweeping bend, so the gantry and a recognisable
  // corner read in the same frame instead of a straight drag strip.
  sections: [[14,2,0],[16,2,4],[14,4,8],[12,-3,12],[16,-5,6],[14,0,-4],[12,5,-8],[16,3,-12],[14,-2,-6],[12,-6,2],[16,0,10],[14,4,14],[12,-4,8],[16,-2,0],[14,-3,0]],
};
