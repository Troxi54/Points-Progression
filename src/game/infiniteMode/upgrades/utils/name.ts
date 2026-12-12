import type { InfiniteModeUpgradeId } from "../types";
import { formatInfiniteModeLayerName } from "@game/infiniteMode/utils/name";

export function formatInfiniteModeUpgradeName({
  layer,
  upgrade,
}: InfiniteModeUpgradeId) {
  return `${formatInfiniteModeLayerName(layer)} Upgrade ${upgrade}`;
}
