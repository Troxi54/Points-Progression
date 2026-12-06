import type { Player } from "@game/player/schemas";
import type { TimeSlotId } from "../ids";
import { getDefaultTimeSlotPlayerData } from "../playerData";

export function createTimeSlot() {
  return getDefaultTimeSlotPlayerData();
}

export function initializeTimeSlot(player: Player, id: TimeSlotId) {
  player.timeSlots[id] = createTimeSlot();
}
