import createDecimal from "@core/utils/decimal";
import { copyObject, objectAssign } from "@core/utils/object";
import { createMergedPlayer } from "@game/player/merged/utils";
import Decimal from "break_eternity.js";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buyRepeatableUpgradeMax } from "./buy";
import { getRepeatableUpgradeConfig } from "./get";

describe("repeatable upgrade", () => {
  const config = getRepeatableUpgradeConfig("point");
  const copiedConfig = copyObject(config);

  beforeEach(() => {
    objectAssign(config, {
      condition: true,
      maxLevel: null,
    });
  });

  afterEach(() => {
    objectAssign(config, copiedConfig);
  });

  it("should not buy in a separate dimension", () => {
    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "sliph",
        points: Decimal.dInf,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.repeatableUpgrades.point?.equals(0)).toBe(true);
  });

  it("should not buy with a falsy config condition", () => {
    config.condition = false;

    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "normal",
        points: Decimal.dInf,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.repeatableUpgrades.point?.equals(0)).toBe(true);
  });

  it("should not buy without enough currency", () => {
    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "normal",
        points: Decimal.dNegInf,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.repeatableUpgrades.point?.equals(0)).toBe(true);
  });

  it("should not buy when reached max level", () => {
    config.maxLevel = createDecimal(0);

    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "normal",
        points: Decimal.dInf,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.repeatableUpgrades.point?.equals(0)).toBe(true);
  });

  it("should buy one upgrade when having enough currency", () => {
    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "normal",
        points: config.startCost,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.repeatableUpgrades.point?.equals(1)).toBe(true);
  });

  it("should spend currency after buying upgrade", () => {
    config.spendCurrency = true;
    config.currency = "points";

    const mergedPlayer = createMergedPlayer({
      player: {
        dimensionId: "normal",
        points: config.startCost,
        repeatableUpgrades: {
          point: createDecimal(0),
        },
      },
    });

    buyRepeatableUpgradeMax(mergedPlayer, "point");

    expect(mergedPlayer.player.points.equals(0)).toBe(true);
  });
});
