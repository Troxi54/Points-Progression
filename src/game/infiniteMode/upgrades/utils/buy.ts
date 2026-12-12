import type { MergedPlayer } from "@game/player/merged/types";
import type { InfiniteModeUpgradeId } from "../types";
import { getInfiniteModeMainCurrency } from "@game/infiniteMode/currencies/utils/get";
import {
  calculateInfiniteModePermanentUpgradeCost,
  calculateInfiniteModeUpgradeCost,
} from "./calculate";
import { getInfiniteModeUpgradeConfigs } from "./get";
import {
  hasInfiniteModePermanentUpgrade,
  hasInfiniteModePreviousUpgrade,
  hasInfiniteModeUpgrade,
} from "./has";
import { shouldInfiniteModeUpgradeSpendCurrency } from "./is";
import { setInfiniteModePermanentUpgrade, setInfiniteModeUpgrade } from "./set";

export function buyInfiniteModeUpgrade(
  mergedPlayer: MergedPlayer,
  upgradeId: InfiniteModeUpgradeId,
): boolean | undefined {
  const { player } = mergedPlayer;
  const { layer } = upgradeId;

  const isPurchased = hasInfiniteModeUpgrade(player, upgradeId);
  if (isPurchased) return;

  const previousUpgradePurchased = hasInfiniteModePreviousUpgrade(
    player,
    upgradeId,
  );
  if (!previousUpgradePurchased) return;

  const currencyValue = getInfiniteModeMainCurrency(player);
  const cost = calculateInfiniteModeUpgradeCost(upgradeId);

  const enoughCurrencyValue = currencyValue.greaterThanOrEqualTo(cost);
  if (!enoughCurrencyValue) return;

  const spendCurrency = shouldInfiniteModeUpgradeSpendCurrency(player, layer);

  if (spendCurrency) {
    player.infiniteMode.layers[0].currency = currencyValue.minus(cost);
  }

  setInfiniteModeUpgrade(player, upgradeId, true);

  return true;
}

export function buyAllInfiniteModeUpgradesOfLayer(
  mergedPlayer: MergedPlayer,
  layer: number,
) {
  const configs = getInfiniteModeUpgradeConfigs(layer);

  for (const i of configs.keys()) {
    const upgrade = i + 1;

    buyInfiniteModeUpgrade(mergedPlayer, { layer, upgrade });
  }
}

export function buyInfiniteModePermanentUpgrade(
  mergedPlayer: MergedPlayer,
  upgradeId: InfiniteModeUpgradeId,
): boolean | undefined {
  const { player } = mergedPlayer;
  const { layer } = upgradeId;

  const isPurchased = hasInfiniteModeUpgrade(player, upgradeId);
  if (!isPurchased) return;

  const isPermanent = hasInfiniteModePermanentUpgrade(player, upgradeId);
  if (isPermanent) return;

  const shards = player.shards;
  const cost = calculateInfiniteModePermanentUpgradeCost(layer);

  const enoughCurrencyValue = shards.greaterThanOrEqualTo(cost);
  if (!enoughCurrencyValue) return;

  player.shards = shards.minus(cost);

  setInfiniteModePermanentUpgrade(player, upgradeId, true);

  return true;
}
