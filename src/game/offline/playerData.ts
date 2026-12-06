import { getCurrentTime } from "@core/utils/time";
import { z } from "@zod/mini";

export const TimeSlotPlayerDataSchema = z.object({
  lastTick: z.catch(z.number(), () => getCurrentTime()),
  timeOffset: z.catch(z.number(), 0),
  unspentOfflineTime: z.catch(z.number(), 0),
});

export function getDefaultTimeSlotPlayerData() {
  return TimeSlotPlayerDataSchema.parse({});
}
