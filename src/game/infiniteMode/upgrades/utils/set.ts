import type { Player } from "@game/player/schemas";
import type { InfiniteModeUpgradeId } from "../types";
import { setWithFill } from "@core/utils/array";

export function setInfiniteModeUpgrade(
  player: Player,
  { layer, upgrade }: InfiniteModeUpgradeId,
  value: boolean = true,
) {
  const upgrades = player.infiniteMode.layers[layer].upgrades;

  setWithFill(upgrades, upgrade - 1, value, false);
}

export function setInfiniteModePermanentUpgrade(
  player: Player,
  { layer, upgrade }: InfiniteModeUpgradeId,
  value: boolean = true,
) {
  const upgrades = player.infiniteMode.layers[layer].permanentUpgrades;

  setWithFill(upgrades, upgrade - 1, value, false);
}
