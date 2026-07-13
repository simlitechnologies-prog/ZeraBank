// Deterministic pseudo-random generator (mulberry32) so mock data
// is stable across server/client renders and rebuilds.

export function createRng(seed: number) {
  let a = seed;
  return function rng() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function pick<T>(rng: () => number, arr: T[]): T {
  return arr[Math.floor(rng() * arr.length)];
}

export function pickWeighted<T>(rng: () => number, items: { value: T; weight: number }[]): T {
  const total = items.reduce((sum, i) => sum + i.weight, 0);
  let r = rng() * total;
  for (const item of items) {
    if (r < item.weight) return item.value;
    r -= item.weight;
  }
  return items[items.length - 1].value;
}

export function randomInt(rng: () => number, min: number, max: number): number {
  return Math.floor(rng() * (max - min + 1)) + min;
}

export function randomFloat(rng: () => number, min: number, max: number, decimals = 2): number {
  const val = rng() * (max - min) + min;
  return Number(val.toFixed(decimals));
}

export function randomDateWithinDays(rng: () => number, daysAgo: number): Date {
  const now = Date.now();
  const past = now - randomInt(rng, 0, daysAgo) * 24 * 60 * 60 * 1000;
  return new Date(past);
}
