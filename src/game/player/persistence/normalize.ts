import type {
  InfiniteModeLayerPlayerData,
  PartialPlayer,
  PartialResetLayerPlayerData,
  Player,
} from "@game/player/types";
import type Decimal from "break_eternity.js";
import createDecimal, { isDecimal } from "@core/utils/decimal";
import {
  getDefaultInfiniteModeLayerPlayerData,
  getDefaultPlayer,
  getDefaultResetLayerPlayerData,
} from "@game/player/default";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function parseDecimal(value: unknown): Decimal {
  if (
    typeof value !== "string" &&
    typeof value !== "number" &&
    !isDecimal(value)
  ) {
    return createDecimal(0);
  }

  const decimal = createDecimal(value);

  return decimal.isNan() || !decimal.isFinite() ? createDecimal(0) : decimal;
}

function parseOptionalDecimal(value: unknown): Decimal | null {
  if (value === null) return null;

  const decimal = parseDecimal(value);

  return decimal.lessThanOrEqualTo(0) ? null : decimal;
}

function parseNumber(value: unknown): number {
  const parsed =
    typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number(value)
        : isDecimal(value)
          ? value.toNumber()
          : Number.NaN;

  return Number.isFinite(parsed) ? parsed : 0;
}

function parseResetLayer(value: unknown): PartialResetLayerPlayerData {
  const defaults = getDefaultResetLayerPlayerData();

  if (!isRecord(value)) return defaults;

  const startedDate = parseNumber(value.startedDate);

  const resetsPerSecond = parseNumber(value.resetsPerSecond);

  return {
    everPerformed:
      typeof value.everPerformed === "boolean"
        ? value.everPerformed
        : defaults.everPerformed,

    isFirstReset:
      typeof value.isFirstReset === "boolean"
        ? value.isFirstReset
        : defaults.isFirstReset,

    startedDate: startedDate > 0 ? startedDate : null,

    autoEnabled:
      typeof value.autoEnabled === "boolean"
        ? value.autoEnabled
        : defaults.autoEnabled,

    resetsPerSecond: resetsPerSecond >= 0 ? resetsPerSecond : 0,
  };
}

function parseResetLayers(value: unknown): Player["resetLayers"] {
  if (!isRecord(value)) return {};

  const result: Player["resetLayers"] = {};

  for (const [id, data] of Object.entries(value)) {
    if (!isRecord(data)) continue;

    result[id as keyof Player["resetLayers"]] = parseResetLayer(data);
  }

  return result;
}

function parseInfiniteModeLayer(value: unknown): InfiniteModeLayerPlayerData {
  const defaults = getDefaultInfiniteModeLayerPlayerData();

  if (!isRecord(value)) return defaults;

  const resetLayer = isRecord(value.resetLayer) ? value.resetLayer : {};

  const startedDate = parseNumber(resetLayer.startedDate);
  const resetsPerSecond = parseNumber(resetLayer.resetsPerSecond);

  return {
    resetLayer: {
      startedDate: startedDate > 0 ? startedDate : null,
      autoEnabled:
        typeof resetLayer.autoEnabled === "boolean"
          ? resetLayer.autoEnabled
          : defaults.resetLayer.autoEnabled,
      resetsPerSecond: resetsPerSecond >= 0 ? resetsPerSecond : 0,
    },

    bestRun: parseOptionalDecimal(value.bestRun),
    currency: parseDecimal(value.currency),
    repeatableUpgradeLvl: parseDecimal(value.repeatableUpgradeLvl),

    upgrades: defaults.upgrades.map((defaultValue, index) => {
      const upgrade = Array.isArray(value.upgrades)
        ? value.upgrades[index]
        : undefined;

      return typeof upgrade === "boolean" ? upgrade : defaultValue;
    }),
  };
}

function parseInfiniteMode(value: unknown): Player["infiniteMode"] {
  const defaults = getDefaultPlayer().infiniteMode;

  if (!isRecord(value)) return defaults;

  return {
    entered:
      typeof value.entered === "boolean" ? value.entered : defaults.entered,

    layers: Array.isArray(value.layers)
      ? value.layers.map(parseInfiniteModeLayer)
      : [],
  };
}

function parseRepeatableUpgrades(value: unknown): Player["repeatableUpgrades"] {
  if (!isRecord(value)) return {};

  const result: Player["repeatableUpgrades"] = {};

  for (const [id, level] of Object.entries(value)) {
    result[id as keyof Player["repeatableUpgrades"]] = parseDecimal(level);
  }

  return result;
}

export function normalize(player: PartialPlayer): Player {
  const defaults = getDefaultPlayer();
  const result = { ...defaults };

  for (const key of Object.keys(defaults) as (keyof Player)[]) {
    const value = player[key];

    if (value === undefined) continue;

    switch (key) {
      case "bestRun":
        result.bestRun = parseOptionalDecimal(value);
        break;

      case "resetLayers":
        result.resetLayers = parseResetLayers(value);
        break;

      case "repeatableUpgrades":
        result.repeatableUpgrades = parseRepeatableUpgrades(value);
        break;

      case "infiniteMode":
        result.infiniteMode = parseInfiniteMode(value);
        break;

      default: {
        const defaultValue = defaults[key];

        if (isDecimal(defaultValue)) {
          (result as unknown as Record<string, unknown>)[key] =
            parseDecimal(value);
        } else if (typeof defaultValue === "number") {
          (result as unknown as Record<string, unknown>)[key] =
            parseNumber(value);
        } else {
          (result as unknown as Record<string, unknown>)[key] = value;
        }
      }
    }
  }

  // Preserve unknown properties, as in the original implementation.
  Object.assign(
    result,
    Object.fromEntries(
      Object.entries(player).filter(([key]) => !(key in defaults)),
    ),
  );

  return result;
}

export function normalizePlayer(player: PartialPlayer): Player {
  return normalize(player);
}

export function sanitizePlayer(player: PartialPlayer): Player {
  const result = getDefaultPlayer();

  for (const key of Object.keys(result) as (keyof Player)[]) {
    const value = player[key];

    if (value !== undefined) {
      (result as unknown as Record<string, unknown>)[key] = value;
    }
  }

  return result;
}
