// Live classification: sort the field, player position, gap to car ahead.
export function classifyField(race) {
  const field = [{ name: "YOU", dist: race.player.dist, isPlayer: true, color: race.playerColor, speed: race.player.speed },
    ...race.rivals.map(r => ({ name: r.name, dist: r.dist, isPlayer: false, color: r.color, speed: r.speed, rival: r }))];
  field.sort((a, b) => b.dist - a.dist);
  field.forEach((e, i) => e.position = i + 1);
  const me = field.find(e => e.isPlayer);
  race.position = me.position;
  const ahead = field[me.position - 2];
  race.gapAhead = ahead ? (ahead.dist - me.dist) / Math.max(18, race.player.speed) : 0;
  race.carAhead = ahead ? ahead.name : null;
  return field;
}
export function gapSeconds(entry, leader) {
  return (leader.dist - entry.dist) / Math.max(20, entry.speed || 55);
}
