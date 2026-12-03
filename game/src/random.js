// A tiny seeded random number generator (mulberry32): the same seed always deals
// the same words, so a screenshot scene can be replayed exactly.
export function mulberry32(seed) {
  let state = seed >>> 0;
  return function next() {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick a random item from `items` using `rand`, or null when it is empty. */
export function pickRandom(rand, items) {
  if (items.length === 0) return null;
  return items[Math.floor(rand() * items.length)];
}
