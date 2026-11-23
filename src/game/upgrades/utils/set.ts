import type { PlayerLike } from "@game/player/types";
import type { UpgradeContainerId } from "../ids";
import type { UpgradeId } from "../types";
import { setWithFill } from "@core/utils/array";
import { objectEntries } from "@core/utils/object";
import { parsePlayerLike } from "@game/player/utils";
import { splitUpgradeId } from "./id";

export function setUpgrade(
  playerLike: PlayerLike,
  containerId: UpgradeContainerId,
  upgradeNumber: number,
  value: boolean = true,
) {
  const player = parsePlayerLike(playerLike);
  const upgrades = player.upgrades;

  if (!upgrades) return;

  let container = upgrades[containerId];
  if (!container) {
    container = upgrades[containerId] = [];
  }

  setWithFill(container, upgradeNumber - 1, value, false);
}

export function setUpgradeById(
  playerLike: PlayerLike,
  upgradeId: UpgradeId,
  value: boolean = true,
) {
  const split = splitUpgradeId(upgradeId);
  setUpgrade(playerLike, ...split, value);
}

export function setUpgradesById(
  playerLike: PlayerLike,
  upgrades: Partial<Record<UpgradeId, boolean>>,
) {
  const player = parsePlayerLike(playerLike);

  for (const [upgradeId, value] of objectEntries(upgrades)) {
    setUpgradeById(player, upgradeId, value);
  }
}
