import type {
  CachedPlayer,
  PartialCachedPlayer,
} from "@game/player/cached/types";
import type { PartialPlayer } from "@game/player/types";
import type { Player } from "../schemas";
import type {
  MergedPlayer,
  MergedPlayerState,
  PartialMergedPlayer,
} from "./types";
import { objectAssign } from "@core/utils/object";
import { createCachedPlayer } from "../cached/utils";
import { createPlayer } from "../utils";

export function mergePlayer(
  player: Player,
  cachedPlayer: CachedPlayer,
): MergedPlayer {
  return { player, cachedPlayer };
}

export function createMergedPlayer(
  overrides?: PartialMergedPlayer,
): MergedPlayer {
  return mergePlayer(
    createPlayer(overrides?.player),
    createCachedPlayer(overrides?.cachedPlayer),
  );
}

export function mergePartialPlayer(
  player?: PartialPlayer,
  cachedPlayer?: PartialCachedPlayer,
): PartialMergedPlayer {
  return { player, cachedPlayer };
}

export function assignPlayerForMergedPlayer(
  mergedPlayer: MergedPlayer | PartialMergedPlayer,
  player: PartialPlayer | undefined,
) {
  if (!player) return;

  if (!mergedPlayer.player) {
    mergedPlayer.player = player;
  } else {
    objectAssign(mergedPlayer.player, player);
  }
}

export function assignCachedPlayerForMergedPlayer(
  mergedPlayer: MergedPlayer | PartialMergedPlayer,
  cachedPlayer: PartialCachedPlayer | undefined,
) {
  if (!cachedPlayer) return;

  if (!mergedPlayer.cachedPlayer) {
    mergedPlayer.cachedPlayer = cachedPlayer;
  } else {
    objectAssign(mergedPlayer.cachedPlayer, cachedPlayer);
  }
}

export function assignMergedPlayer(
  mergedPlayer: MergedPlayer | PartialMergedPlayer,
  newMergedPlayer?: PartialMergedPlayer,
) {
  if (!newMergedPlayer) return;

  assignPlayerForMergedPlayer(mergedPlayer, newMergedPlayer.player);
  assignCachedPlayerForMergedPlayer(mergedPlayer, newMergedPlayer.cachedPlayer);
}

export function createMergedPlayerState(
  mergedPlayer: MergedPlayer,
): MergedPlayerState {
  return {
    mergedPlayer,
    player: mergedPlayer.player,
    cachedPlayer: mergedPlayer.cachedPlayer,
  };
}
