import { getPlayerState } from "@game/player/store";
import { refreshGame } from "@main/update";
import { loadPlayer } from "./load";

export function importPlayer(str?: string) {
  const loaded = loadPlayer(str);
  if (!loaded) return;

  const { setPlayer } = getPlayerState();
  setPlayer(loaded);

  refreshGame();
}
