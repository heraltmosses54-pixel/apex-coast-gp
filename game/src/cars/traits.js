// Per-car trait modifiers applied inside the simulation.
export function traitModifiers(car) {
  const m = { chainRate: 1, wetGrip: 1, nitroRefill: 1, chainKeep: 0, ventRate: 1 };
  if (car.id === "solace") m.chainRate = 1.35;
  if (car.id === "vanta") m.wetGrip = 1.25;
  if (car.id === "orion") m.nitroRefill = 1.3;
  if (car.id === "nyx") m.chainKeep = 0.5;
  if (car.id === "solstice") m.ventRate = 2;
  return m;
}
