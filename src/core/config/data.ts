import type { GameVersion } from "@core/schemas/version";
import createDecimal from "@core/utils/decimal";

const gameConfig = {
  gameId: "points-progression",
  gameName: "Points Progression",
  gameVersion: {
    major: 2,
    minor: 1,
    patch: 3,
  } satisfies GameVersion,
  dev: false,
  endgameAt: createDecimal("1e9075"),
};

export default gameConfig;
