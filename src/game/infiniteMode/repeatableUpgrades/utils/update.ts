import type { MergedPlayer } from "@game/player/merged/types";
import type { CachedRepeatableUpgrade } from "@game/repeatableUpgrades/cachedData";
import {
  calculateRepeatableUpgradeBulk,
  calculateRepeatableUpgradeCost,
  getRepeatableUpgradeMaxLevel,
} from "@game/repeatableUpgrades/utils/calculate";
import { calculateInfiniteModeRepeatableUpgradeEffect } from "./calculate";
import { createInfiniteModeRepeatableUpgradeConfig } from "./create";

export function updateInfiniteModeCachedRepeatableUpgrade(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const { player, cachedPlayer } = mergedPlayer;

  const layer = player.infiniteMode.layers[index];
  const level = layer.repeatableUpgradeLvl;
  const currencyValue = layer.currency;

  const config = createInfiniteModeRepeatableUpgradeConfig(index);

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
    effect: calculateInfiniteModeRepeatableUpgradeEffect(index, level),
    maxed: maxLevel ? level.greaterThanOrEqualTo(maxLevel) : false,
  };

  cachedPlayer.infiniteMode.layers[index].repeatableUpgrade =
    newRepeatableUpgrade;
}
