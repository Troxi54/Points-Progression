export function randomFromSeed(seed: string): number {
  let hash = 2166136261;

  for (let i = 0; i < seed.length; i++) {
    hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
  }

  hash = Math.imul(hash ^ (hash >>> 16), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  hash ^= hash >>> 16;

  return (hash >>> 0) / 4294967296;
}

export function randomIntFromSeed(
  seed: string,
  min: number,
  max: number,
): number {
  return min + Math.floor(randomFromSeed(seed) * (max - min + 1));
}
