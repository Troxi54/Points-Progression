import type { MergedPlayer } from "@game/player/merged/types";
import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { parseValueGetter } from "@game/player/utils";
import {
  calculateRepeatableUpgradeBulk,
  calculateRepeatableUpgradeCost,
} from "@game/repeatableUpgrades/utils/calculate";
import { createInfiniteModeRepeatableUpgradeConfig } from "./create";
import { updateInfiniteModeCachedRepeatableUpgrade } from "./update";

function buyInfiniteModeRepeatableUpgrade(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  const config = createInfiniteModeRepeatableUpgradeConfig(index);

  const { player } = mergedPlayer;

  const layer = player.infiniteMode.layers[index];

  if (!isInInfiniteMode(mergedPlayer)) return;

  const upgradeCondition = parseValueGetter(config.condition, mergedPlayer);
  if (!upgradeCondition) return;

  const currencyValue = layer.currency;

  const currentLevel = layer.repeatableUpgradeLvl;
  const currentCost = calculateRepeatableUpgradeCost(config, currentLevel);
  const hasEnoughCurrency = currencyValue.greaterThanOrEqualTo(currentCost);

  if (!hasEnoughCurrency) return;

  const bulk = calculateRepeatableUpgradeBulk(
    mergedPlayer,
    config,
    currencyValue,
    currentLevel,
    currentCost,
  );

  if (bulk.lessThanOrEqualTo(0)) return;

  const newLevel = currentLevel.plus(bulk);
  const costWithBulk = calculateRepeatableUpgradeCost(
    config,
    newLevel.minus(1),
  );
  const hasEnoughCurrencyWithBulk =
    currencyValue.greaterThanOrEqualTo(costWithBulk);

  if (!hasEnoughCurrencyWithBulk) return;

  const spendCurrency = parseValueGetter(config.spendCurrency, mergedPlayer);

  if (spendCurrency) {
    layer.currency = currencyValue.minus(costWithBulk);
  }

  layer.repeatableUpgradeLvl = newLevel;
}

export function buyInfiniteModeRepeatableUpgradeMax(
  mergedPlayer: MergedPlayer,
  index: number,
) {
  buyInfiniteModeRepeatableUpgrade(mergedPlayer, index);
  updateInfiniteModeCachedRepeatableUpgrade(mergedPlayer, index);
}
