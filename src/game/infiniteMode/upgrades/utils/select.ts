import type { CachedPlayer } from "@game/player/cached/types";
import type { MergedPlayer } from "@game/player/merged/types";
import type { InfiniteModeUpgradeId } from "../types";
import { hasInfiniteModePermanentUpgrade, hasInfiniteModeUpgrade } from "./has";
import { areInfiniteModeUpgradeIdsEqual } from "./is";

export function selectInfiniteModeUpgrade(
  cachedPlayer: CachedPlayer,
  upgradeId: InfiniteModeUpgradeId,
) {
  cachedPlayer.infiniteMode.selectedUpgradeId = upgradeId;
}

export function deselectInfiniteModeUpgrade(cachedPlayer: CachedPlayer) {
  cachedPlayer.infiniteMode.selectedUpgradeId = null;
}

export function toggleInfiniteModeUpgradeSelection(
  cachedPlayer: CachedPlayer,
  upgradeId: InfiniteModeUpgradeId,
) {
  const { selectedUpgradeId } = cachedPlayer.infiniteMode;
  const isSelected = areInfiniteModeUpgradeIdsEqual(
    selectedUpgradeId,
    upgradeId,
  );

  if (!isSelected) {
    selectInfiniteModeUpgrade(cachedPlayer, upgradeId);
    return;
  }

  deselectInfiniteModeUpgrade(cachedPlayer);
}

export function validateInfiniteModeUpgradeSelection(
  mergedPlayer: MergedPlayer,
) {
  const { player, cachedPlayer } = mergedPlayer;
  const selectedUpgradeId = cachedPlayer.infiniteMode.selectedUpgradeId;

  if (!selectedUpgradeId) return;

  const purchased = hasInfiniteModeUpgrade(player, selectedUpgradeId);
  const isPermanent = hasInfiniteModePermanentUpgrade(
    player,
    selectedUpgradeId,
  );

  if (purchased && !isPermanent) return;

  deselectInfiniteModeUpgrade(cachedPlayer);
}
