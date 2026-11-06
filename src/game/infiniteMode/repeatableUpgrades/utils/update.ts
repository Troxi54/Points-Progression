import type { PartialCachedPlayer } from "@game/player/cached/types";
import type { MergedPlayer } from "@game/player/merged/types";
import type { CachedRepeatableUpgrade } from "@game/repeatableUpgrades/cachedData";
import { copyArray } from "@core/utils/array";
import {
  calculateRepeatableUpgradeBulk,
  calculateRepeatableUpgradeCost,
  getRepeatableUpgradeMaxLevel,
} from "@game/repeatableUpgrades/utils/calculate";
import { createInfiniteModeRepeatableUpgradeConfig } from "./create";

export function updateInfiniteModeCachedRepeatableUpgrade(
  mergedPlayer: MergedPlayer,
  index: number,
): PartialCachedPlayer | undefined {
  const { player, cachedPlayer } = mergedPlayer;

  const layer = player.infiniteMode.layers[index];
  const level = layer.repeatableUpgradeLvl;
  const currencyValue = layer.currency;

  const config = createInfiniteModeRepeatableUpgradeConfig(index);

  const { effectFormula } = config;
  const cost = calculateRepeatableUpgradeCost(config, level);
  const bulk = calculateRepeatableUpgradeBulk(
    mergedPlayer,
    config,
    currencyValue,
    level,
    cost,
  );

  const maxLevel = getRepeatableUpgradeMaxLevel(mergedPlayer, config);

  const newRepeatableUpgrade: CachedRepeatableUpgrade = {
    cost,
    bulk,
    effect: effectFormula(level, mergedPlayer),
    maxed: maxLevel ? level.greaterThanOrEqualTo(maxLevel) : false,
  };

  const result = {
    infiniteMode: {
      ...cachedPlayer.infiniteMode,
      layers: copyArray(cachedPlayer.infiniteMode.layers),
    },
  };

  result.infiniteMode.layers[index] = {
    ...result.infiniteMode.layers[index],
    repeatableUpgrade: newRepeatableUpgrade,
  };

  return result;
}
