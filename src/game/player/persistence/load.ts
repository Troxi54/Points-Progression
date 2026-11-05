import type { PartialPlayer } from "@game/player/types";
import type { Player } from "../schemas";
import gameConfig from "@core/config/data";
import playerPersistenceConfig from "./config";
import { decompressPlayerString } from "./decompress";
import { migratePlayer } from "./migrate";
import { unminifyPlayer } from "./minify";
import { normalizePlayer, sanitizePlayer } from "./normalize";

function loadPlayerDataFromLocalStorage(): string | null {
  const data = localStorage.getItem(playerPersistenceConfig.localStorageName);
  return data;
}

export function loadPlayerFromString(str: string): Player | undefined {
  const decompressed = decompressPlayerString(str);
  if (!decompressed) return;

  let unminified: PartialPlayer;
  if (Array.isArray(decompressed)) {
    unminified = unminifyPlayer(decompressed);
  } else {
    unminified = decompressed;
  }

  const normalized = normalizePlayer(unminified);
  const migrated = migratePlayer(normalized);
  const sanitized = sanitizePlayer(migrated);

  //sanitized.infiniteMode.layers = [];

  sanitized.gameVersion = gameConfig.gameVersion;

  console.log(sanitized);

  return sanitized;
}

export function loadPlayer(str?: string): Player | undefined {
  const sourceStr = str ?? loadPlayerDataFromLocalStorage();
  if (!sourceStr) return;

  return loadPlayerFromString(sourceStr);
}
