// A tiny seeded random generator. The same seed deals the same racks,
// so staged screenshot scenes and playtests repeat exactly.

export function makeSeededRandom(seed) {
  let state = (seed >>> 0) || 1;
  function nextFloat() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  }
  function nextInt(limit) {
    return Math.floor(nextFloat() * limit);
  }
  function pick(list) {
    return list[nextInt(list.length)];
  }
  function shuffle(list) {
    const copy = list.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = nextInt(i + 1);
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }
  function chance(probability) {
    return nextFloat() < probability;
  }
  return { nextFloat, nextInt, pick, shuffle, chance };
}

export function seedFromText(text) {
  let hash = 2166136261;
  for (let i = 0; i < text.length; i++) {
    hash ^= text.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}
