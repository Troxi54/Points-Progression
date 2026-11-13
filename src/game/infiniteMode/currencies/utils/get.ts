import type { PlayerLike } from "@game/player/types";
import createDecimal from "@core/utils/decimal";
import { parsePlayerLike } from "@game/player/utils";

export function getInfiniteModeMainCurrency(playerLike: PlayerLike) {
  const player = parsePlayerLike(playerLike);

  return player.infiniteMode?.layers[0].currency ?? createDecimal(0);
}
