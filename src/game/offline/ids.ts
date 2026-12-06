import { z } from "@zod/mini";

export const TimeSlotIdSchema = z.enum(["main", "infiniteMode"]);

export type TimeSlotId = z.infer<typeof TimeSlotIdSchema>;
