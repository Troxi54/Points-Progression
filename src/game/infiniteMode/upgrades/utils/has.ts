import type { PlayerLike } from "@game/player/types";
import type { InfiniteModeUpgradeId } from "../types";
import { parsePlayerLike } from "@game/player/utils";

export function hasInfiniteModeUpgrade(
  playerLike: PlayerLike,
  { layer, upgrade }: InfiniteModeUpgradeId,
): boolean {
  const player = parsePlayerLike(playerLike);

  return player.infiniteMode?.layers[layer]?.upgrades[upgrade - 1] ?? false;
}

export function hasInfiniteModePreviousUpgrade(
  playerLike: PlayerLike,
  { layer, upgrade }: InfiniteModeUpgradeId,
): boolean {
  if (upgrade <= 1) return true;

  return hasInfiniteModeUpgrade(playerLike, { layer, upgrade: upgrade - 1 });
}

export function hasInfiniteModePermanentUpgrade(
  playerLike: PlayerLike,
  { layer, upgrade }: InfiniteModeUpgradeId,
): boolean {
  const player = parsePlayerLike(playerLike);

  return (
    player.infiniteMode?.layers[layer]?.permanentUpgrades[upgrade - 1] ?? false
  );
}
