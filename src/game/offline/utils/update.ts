import { getPlayerState } from "@game/player/store";
import { getCurrentTimeSlotId } from "./get";
import { initializeTimeSlot } from "./set";

export function updateCurrentTimeSlot() {
  const { setMergedPlayer } = getPlayerState();

  setMergedPlayer(({ player, cachedPlayer }) => {
    const newSlotId = getCurrentTimeSlotId(player);

    cachedPlayer.timeSlotId = newSlotId;

    const timeSlot = player.timeSlots[newSlotId];
    if (!timeSlot) {
      initializeTimeSlot(player, newSlotId);
    }
  });
}
