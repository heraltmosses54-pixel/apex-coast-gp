// The 6 garage cars: stats, price, silhouette and one trait each.
export const CARS = [
  { id: "kaze", name: "KAZE GT-S", klass: "Street", price: 0, color: 0xd63a3a, silhouette: 0,
    stats: { speed: 62, accel: 66, grip: 70, nitro: 58 }, trait: "Balanced starter — forgiving drifts", topSpeed: 248 },
  { id: "solace", name: "SOLACE R", klass: "Sport", price: 12000, color: 0xff8a3d, silhouette: 1,
    stats: { speed: 70, accel: 74, grip: 68, nitro: 66 }, trait: "Slipstream Hunter — chain builds faster", topSpeed: 262 },
  { id: "vanta", name: "VANTA S9", klass: "Sport", price: 26000, color: 0x3d7bff, silhouette: 2,
    stats: { speed: 76, accel: 72, grip: 80, nitro: 64 }, trait: "Rain Grip — wet corners bite harder", topSpeed: 271 },
  { id: "orion", name: "ORION APEX", klass: "GT", price: 48000, color: 0x3ddc84, silhouette: 3,
    stats: { speed: 84, accel: 82, grip: 78, nitro: 76 }, trait: "Nitro Forge — drift refills +30%", topSpeed: 284 },
  { id: "nyx", name: "NYX PHANTOM", klass: "GT", price: 85000, color: 0xb26bff, silhouette: 4,
    stats: { speed: 90, accel: 88, grip: 84, nitro: 88 }, trait: "Chain Keeper — crashes keep half chain", topSpeed: 296 },
  { id: "solstice", name: "SOLSTICE X1", klass: "Hyper", price: 150000, color: 0xffc53d, silhouette: 5,
    stats: { speed: 97, accel: 94, grip: 90, nitro: 95 }, trait: "Apex Predator — vent repairs twice as fast", topSpeed: 312 },
];
export const PAINTS = [0xd63a3a, 0xff8a3d, 0xffc53d, 0x3ddc84, 0x39d5f0, 0x3d7bff, 0xb26bff, 0xff4fa3, 0xf2f2f2, 0x22242c];
export const PAINT_NAMES = ["Crimson", "Ember", "Solar", "Verdant", "Lagoon", "Cobalt", "Violet", "Sakura", "Pearl", "Carbon"];
