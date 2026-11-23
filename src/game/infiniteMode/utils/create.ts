import type { RGB } from "@core/types/color";
import type { MergedPlayer } from "@game/player/merged/types";
import type { Player } from "@game/player/schemas";
import type { CachedInfiniteModeLayer } from "../cachedData";
import { permuteIndex } from "@core/utils/permutation";
import { randomIntFromSeed } from "@core/utils/random";
import { capitalizeString } from "@core/utils/string";
import { getDefaultCachedInfiniteModeLayer } from "../cachedData";
import { infiniteModeConfig } from "../config";
import {
  infiniteModeMiddles,
  infiniteModePrefixes,
  infiniteModeSuffixes,
  infiniteModeTotalNameCombinations,
} from "../names";
import { getDefaultInfiniteModeLayerPlayerData } from "../playerData";
import { canUnlockInfiniteModeLayer } from "./is";

export function createInfiniteModeLayerName(index: number): string {
  const value = permuteIndex(
    index % infiniteModeTotalNameCombinations,
    infiniteModeConfig.seed,
    infiniteModeTotalNameCombinations,
  );

  const suffixIndex = value % infiniteModeSuffixes.length;

  const middleIndex =
    Math.floor(value / infiniteModeSuffixes.length) %
    infiniteModeMiddles.length;

  const prefixIndex =
    Math.floor(
      value / (infiniteModeSuffixes.length * infiniteModeMiddles.length),
    ) % infiniteModePrefixes.length;

  return (
    infiniteModePrefixes[prefixIndex] +
    infiniteModeMiddles[middleIndex] +
    infiniteModeSuffixes[suffixIndex]
  );
}

export function formatInfiniteModeLayerName(index: number) {
  return capitalizeString(createInfiniteModeLayerName(index));
}

export function createInfiniteModeLayerColor(index: number): RGB {
  const baseSeed = `${infiniteModeConfig.seed}:${index}`;

  return {
    r: randomIntFromSeed(`${baseSeed}:r`, 0, 255),
    g: randomIntFromSeed(`${baseSeed}:g`, 0, 255),
    b: randomIntFromSeed(`${baseSeed}:b`, 0, 255),
  };
}

export function unlockInfiniteModeLayers(player: Player) {
  const {
    infiniteMode: { layers },
  } = player;

  let nextLayer = layers.length;

  while (canUnlockInfiniteModeLayer(player, nextLayer)) {
    layers.push(getDefaultInfiniteModeLayerPlayerData());
    nextLayer++;
  }
}

export function syncCachedInfiniteModeLayers(
  mergedPlayer: MergedPlayer,
): CachedInfiniteModeLayer[] | undefined {
  const { player, cachedPlayer } = mergedPlayer;

  const { infiniteMode } = cachedPlayer;

  const currentCount = infiniteMode.layers.length;
  const neededCount = player.infiniteMode.layers.length;

  if (currentCount === neededCount) return;

  infiniteMode.layers = infiniteMode.layers.slice(0, neededCount);

  if (infiniteMode.layers.length < neededCount) {
    infiniteMode.layers.push(
      ...Array.from(
        { length: neededCount - infiniteMode.layers.length },
        getDefaultCachedInfiniteModeLayer,
      ),
    );
  }
}
