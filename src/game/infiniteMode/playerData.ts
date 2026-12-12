import { DecimalSchema, DecimalWithDefaultSchema } from "@core/schemas/decimal";
import { z } from "@zod/mini";
import {
  getDefaultInfiniteModeResetLayerPlayerData,
  InfiniteModeResetLayerPlayerDataSchema,
} from "./resetLayers/playerData";

export const InfiniteModeLayerPlayerDataSchema = z.object({
  resetLayer: z.catch(InfiniteModeResetLayerPlayerDataSchema, () =>
    getDefaultInfiniteModeResetLayerPlayerData(),
  ),
  bestRun: z.catch(z.nullable(DecimalSchema), null),
  currency: DecimalWithDefaultSchema,
  repeatableUpgradeLvl: DecimalWithDefaultSchema,
  upgrades: z.catch(z.array(z.boolean()), () => []),
  permanentUpgrades: z.catch(z.array(z.boolean()), () => []),
});

export type InfiniteModePlayerData = z.infer<
  typeof InfiniteModeLayerPlayerDataSchema
>;

export function getDefaultInfiniteModeLayerPlayerData() {
  return InfiniteModeLayerPlayerDataSchema.parse({});
}

export const InfiniteModePlayerDataSchema = z.object({
  entered: z.catch(z.boolean(), false),
  firstEnteredDate: z.catch(z.nullable(z.number()), () => null),
  layers: z.catch(z.array(InfiniteModeLayerPlayerDataSchema), () => []),
});

export function getDefaultInfiniteModePlayerData() {
  return InfiniteModePlayerDataSchema.parse({});
}
