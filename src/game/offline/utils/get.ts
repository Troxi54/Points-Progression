import type { MergedPlayer } from "@game/player/merged/types";
import type { PlayerLike } from "@game/player/types";
import type { TimeSlotId } from "../ids";
import { parsePlayerLike } from "@game/player/utils";

export function getTimeSlot(playerLike: PlayerLike, id: TimeSlotId) {
  const player = parsePlayerLike(playerLike);

  return player.timeSlots?.[id];
}

export function getCurrentTimeSlotId(playerLike: PlayerLike): TimeSlotId {
  const player = parsePlayerLike(playerLike);

  if (player.infiniteMode?.entered) return "infiniteMode";

  return "main";
}

export function getCurrentTimeSlot({ player, cachedPlayer }: MergedPlayer) {
  return getTimeSlot(player, cachedPlayer.timeSlotId);
}
