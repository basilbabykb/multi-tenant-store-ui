function hashStringToInt(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

/** Deterministic 0..1 pseudo-random sequence seeded from a string (mulberry32), used for mock rating/review numbers. */
export function seededRandom(seed: string): () => number {
  let state = hashStringToInt(seed) | 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function initialsFromString(value: string, maxLetters = 2): string {
  return value
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, maxLetters)
    .map((word) => word[0]?.toUpperCase() ?? '')
    .join('');
}
