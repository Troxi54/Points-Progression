import type { RGB } from "@core/types/color";
import type { PartialCachedPlayer } from "@game/player/cached/types";
import type { MergedPlayer } from "@game/player/merged/types";
import type { Player } from "@game/player/schemas";
import type { PartialPlayer } from "@game/player/types";
import { copyArray } from "@core/utils/array";
import { permuteIndex } from "@core/utils/permutation";
import { randomIntFromSeed } from "@core/utils/random";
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

export function createInfiniteModeResetLayerName(layer: number): string {
  const value = permuteIndex(
    layer % infiniteModeTotalNameCombinations,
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

export function createInfiniteModeResetLayerColor(layer: number): RGB {
  const baseSeed = `${infiniteModeConfig.seed}:${layer}`;

  return {
    r: randomIntFromSeed(`${baseSeed}:r`, 0, 255),
    g: randomIntFromSeed(`${baseSeed}:g`, 0, 255),
    b: randomIntFromSeed(`${baseSeed}:b`, 0, 255),
  };
}

export function unlockInfiniteModeLayers(player: Player): PartialPlayer {
  const { infiniteMode } = player;
  const layers = copyArray(infiniteMode.layers);

  let nextLayer = layers.length;

  while (canUnlockInfiniteModeLayer(player, nextLayer)) {
    layers.push(getDefaultInfiniteModeLayerPlayerData());
    nextLayer++;
  }

  return {
    infiniteMode: {
      ...infiniteMode,
      layers,
    },
  };
}

export function syncCachedInfiniteModeLayers(
  mergedPlayer: MergedPlayer,
): PartialCachedPlayer | undefined {
  const { player, cachedPlayer } = mergedPlayer;

  const { infiniteMode } = cachedPlayer;
  const { layers } = infiniteMode;

  const currentCount = layers.length;
  const neededCount = player.infiniteMode.layers.length;

  if (currentCount === neededCount) return;

  const result = {
    infiniteMode: {
      ...infiniteMode,
      layers: layers.slice(0, neededCount),
    },
  } satisfies PartialCachedPlayer;

  if (layers.length < neededCount) {
    result.infiniteMode.layers.push(
      ...Array.from(
        { length: neededCount - layers.length },
        getDefaultCachedInfiniteModeLayer,
      ),
    );
  }

  return result;
}
