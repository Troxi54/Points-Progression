import { ResetLayerPlayerDataBaseSchema } from "@game/resetLayers/playerData";
import { z } from "@zod/mini";

export const InfiniteModeResetLayerPlayerDataSchema = z.extend(
  z.omit(ResetLayerPlayerDataBaseSchema, {
    isFirstReset: true,
    resetsPerSecond: true,
    offlineResetsPerSecond: true,
  }),
  {
    firstResetDate: z.catch(z.nullable(z.number()), null),
  },
);

export type InfiniteModeResetLayerPlayerData = z.infer<
  typeof InfiniteModeResetLayerPlayerDataSchema
>;

export function getDefaultInfiniteModeResetLayerPlayerData(): InfiniteModeResetLayerPlayerData {
  return InfiniteModeResetLayerPlayerDataSchema.parse({});
}
