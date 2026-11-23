import type { Player } from "@game/player/schemas";
import { setWithFill } from "@core/utils/array";

export function setInfiniteModeUpgrade(
  player: Player,
  layer: number,
  upgradeNumber: number,
  value: boolean = true,
) {
  const upgrades = player.infiniteMode.layers[layer].upgrades;

  setWithFill(upgrades, upgradeNumber - 1, value, false);
}
