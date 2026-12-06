import gameConfig from "@core/config/data";

function randomFromSeedValue(seed: string): number {
  let hash = 2166136261;

  for (let i = 0; i < seed.length; i++) {
    hash = Math.imul(hash ^ seed.charCodeAt(i), 16777619);
  }

  hash = Math.imul(hash ^ (hash >>> 16), 2246822507);
  hash = Math.imul(hash ^ (hash >>> 13), 3266489909);
  hash ^= hash >>> 16;

  return (hash >>> 0) / 4294967296;
}

export function randomFromSeed(seed: string, min = 0, max = 1): number {
  return min + randomFromSeedValue(seed) * (max - min);
}

export function randomIntFromSeed(
  seed: string,
  min: number,
  max: number,
): number {
  return Math.floor(randomFromSeed(seed, min, max + 1));
}

export function getWeightedRandomIndex(
  chances: number[],
  roll: number,
): number {
  let cumulativeChance = 0;

  for (let i = 0; i < chances.length; i++) {
    cumulativeChance += chances[i];

    if (roll < cumulativeChance) {
      return i;
    }
  }

  return -1;
}

export function createSeedStringFromIds(
  seed: number,
  ...ids: (string | number)[]
) {
  return [gameConfig.gameId, seed, ...ids].join(":");
}

export function createSeedString(
  seed: number,
  type: string,
  ...ids: (string | number)[]
): string {
  return createSeedStringFromIds(seed, type, ...ids);
}

export function createInfiniteModeSeedString(
  seed: number,
  type: string,
  ...ids: (string | number)[]
): string {
  return createSeedStringFromIds(seed, "infinite-mode", type, ...ids);
}
