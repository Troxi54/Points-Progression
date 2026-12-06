import type { CachedPlayer } from "@game/player/cached/types";
import type { Player } from "@game/player/schemas";
import type {
  PlayerSetterName,
  PlayerState,
  PlayerStoreSelectorGeneric,
} from "@game/player/store/types";
import type { UsePlayerFieldsReturn } from "@game/player/types";
import type {
  UsePlayerAdditionalSelector,
  UsePlayerFieldsOptions,
  UsePlayerOptions,
} from "./types";
import { assignKey, mergeObjects } from "@core/utils/object";
import { usePlayerStore } from "@game/player/store";
import { useStore } from "../useStore";

const usePlayerDefaultOptions: UsePlayerOptions = {
  useFormat: false,
};

export function usePlayer<T>(
  selector: PlayerStoreSelectorGeneric<T>,
  options?: Partial<UsePlayerOptions>,
): T {
  const fullOptions = mergeObjects(usePlayerDefaultOptions, options);

  const fullSelector: PlayerStoreSelectorGeneric<T> = (state) => {
    const baseSelector = selector(state);
    const additionalSelector: UsePlayerAdditionalSelector = {
      numberNotation: state.mergedPlayer.player.numberNotation,
    };

    return fullOptions.useFormat
      ? mergeObjects(baseSelector, additionalSelector)
      : baseSelector;
  };

  return useStore(usePlayerStore, fullSelector);
}

export function usePlayerFields<
  KP extends readonly (keyof Player)[] | undefined,
  KC extends readonly (keyof CachedPlayer)[] | undefined,
  S extends PlayerSetterName[] | undefined = undefined,
  O extends object = object,
>(
  fields: {
    player?: KP;
    cachedPlayer?: KC;
    setters?: S;
  },
  options?: UsePlayerFieldsOptions<O>,
): UsePlayerFieldsReturn<KP, KC, S> & O {
  const state = usePlayer((state) => {
    const playerState = {} as KP extends readonly (keyof Player)[]
      ? Pick<Player, KP[number]>
      : object;

    const cachedPlayerState = {} as KC extends readonly (keyof CachedPlayer)[]
      ? Pick<CachedPlayer, KC[number]>
      : object;

    fields.player?.forEach((field) => {
      assignKey(playerState, field, state.mergedPlayer.player[field]);
    });

    fields.cachedPlayer?.forEach((field) => {
      assignKey(
        cachedPlayerState,
        field,
        state.mergedPlayer.cachedPlayer[field],
      );
    });

    const mergedPlayer = mergeObjects(playerState, cachedPlayerState);

    const setterState = {} as S extends readonly PlayerSetterName[]
      ? { [K in S[number]]: PlayerState[K] }
      : object;
    fields.setters?.forEach((setter) =>
      assignKey(setterState, setter, state[setter]),
    );

    const baseState = mergeObjects(mergedPlayer, setterState);
    const fullState = mergeObjects(baseState, options?.selector?.(state));

    return fullState;
  }, options);

  return state;
}
