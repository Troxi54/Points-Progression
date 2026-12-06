import type { MergedPlayer } from "@game/player/merged/types";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import { calculateInfiniteModeUpgradeCost } from "./calculate";
import { getInfiniteModeUpgradeConfigs } from "./get";
import { hasInfiniteModePreviousUpgrade, hasInfiniteModeUpgrade } from "./has";
import { shouldInfiniteModeUpgradeSpendCurrency } from "./is";
import { setInfiniteModeUpgrade } from "./set";

export function buyInfiniteModeUpgrade(
  mergedPlayer: MergedPlayer,
  layerIndex: number,
  upgradeNumber: number,
): boolean | undefined {
  const { player } = mergedPlayer;

  const isPurchased = hasInfiniteModeUpgrade(player, layerIndex, upgradeNumber);
  if (isPurchased) return;

  const previousUpgradePurchased = hasInfiniteModePreviousUpgrade(
    player,
    layerIndex,
    upgradeNumber,
  );
  if (!previousUpgradePurchased) return;

  const currencyValue = getInfiniteModeMainCurrency(player);
  const cost = calculateInfiniteModeUpgradeCost(layerIndex, upgradeNumber);

  const enoughCurrencyValue = currencyValue.greaterThanOrEqualTo(cost);
  if (!enoughCurrencyValue) return;

  const spendCurrency = shouldInfiniteModeUpgradeSpendCurrency(
    player,
    layerIndex,
  );

  if (spendCurrency) {
    player.infiniteMode.layers[0].currency = currencyValue.minus(cost);
  }

  setInfiniteModeUpgrade(player, layerIndex, upgradeNumber, true);

  return true;
}

export function buyAllInfiniteModeUpgradesOfLayer(
  mergedPlayer: MergedPlayer,
  layerIndex: number,
) {
  const configs = getInfiniteModeUpgradeConfigs(layerIndex);

  for (const i of configs.keys()) {
    const upgradeNumber = i + 1;

    buyInfiniteModeUpgrade(mergedPlayer, layerIndex, upgradeNumber);
  }
}
