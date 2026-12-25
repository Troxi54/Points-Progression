import type { PinnedCurrencyId } from "@game/currencies/types";
import { getCurrentPinnedCurrencyId } from "@game/currencies/utils/get";
import { useMenuStore } from "@ui/components/game/menu/store";
import { useLayoutEffect, useRef } from "react";
import { usePlayer } from "./usePlayer";

export function usePinnedCurrencyVisibility(id?: PinnedCurrencyId) {
  const activeId = usePlayer(({ mergedPlayer }) =>
    getCurrentPinnedCurrencyId(mergedPlayer),
  );

  const setPinnedCurrencyVisibility = useMenuStore(
    (state) => state.setPinnedCurrencyVisibility,
  );

  const ref = useRef<HTMLDivElement>(null);
  const previousVisibilityRef = useRef<{
    id: PinnedCurrencyId | undefined;
    value: boolean | undefined;
  }>({ id: undefined, value: undefined });

  useLayoutEffect(() => {
    const element = ref.current;

    if (element === null || id === undefined || id !== activeId) return;

    if (previousVisibilityRef.current.id !== id) {
      previousVisibilityRef.current = { id, value: undefined };
    }

    setPinnedCurrencyVisibility(id, undefined);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return;

        const totalHeight = entry.boundingClientRect.height;
        const visibleHeight = entry.intersectionRect.height;
        const isVisible = totalHeight > 0 && visibleHeight / totalHeight < 0.5;

        const previous = previousVisibilityRef.current.value;

        if (isVisible === previous) return;

        previousVisibilityRef.current.value = isVisible;

        setPinnedCurrencyVisibility(id, {
          isVisible,
          shouldAnimate: previous !== undefined,
        });
      },
      { threshold: [0, 0.5, 1] },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, [id, activeId, setPinnedCurrencyVisibility]);

  return ref;
}
