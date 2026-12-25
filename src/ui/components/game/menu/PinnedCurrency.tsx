import cn from "@core/utils/tailwind";
import {
  getCurrentPinnedCurrencyId,
  getPinnedCurrencyConfig,
} from "@game/currencies/utils/get";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import Container from "@ui/components/base/Container";
import Paragraph from "@ui/components/base/Paragraph";
import { useMenu } from "@ui/hooks/useMenu";
import { usePlayer } from "@ui/hooks/usePlayer";
import { useLayoutEffect, useState } from "react";

function PinnedCurrency() {
  const { id, pinnedCurrency } = usePlayer(({ mergedPlayer }) => ({
    id: getCurrentPinnedCurrencyId(mergedPlayer),
    pinnedCurrency: mergedPlayer.player.pinnedCurrency,
  }));

  const visibility = useMenu(({ pinnedCurrencyVisibility }) =>
    id === undefined ? undefined : pinnedCurrencyVisibility[id],
  );

  const isVisible = visibility?.isVisible ?? false;
  const shouldAnimate = visibility?.shouldAnimate ?? false;

  const [isMounted, setIsMounted] = useState(false);

  useLayoutEffect(() => {
    if (visibility === undefined || !visibility.shouldAnimate) {
      setIsMounted(isVisible);
    } else if (isVisible) {
      setIsMounted(true);
    }
  }, [id, visibility, isVisible]);

  if (
    id === undefined ||
    visibility === undefined ||
    !isMounted ||
    !pinnedCurrency
  )
    return null;

  const config = getPinnedCurrencyConfig(id);
  const { mergedPlayer } = getPlayerState();
  const label = config ? parseValueGetter(config.label, mergedPlayer) : null;

  return (
    <Container
      className={cn(
        "col-start-2 h-fit justify-self-center px-[0.8em] text-[1.5em]",
        shouldAnimate
          ? "transition-opacity duration-200 starting:opacity-0"
          : "transition-none",
        isVisible ? "opacity-100" : "opacity-0",
      )}
      onTransitionEnd={(event) => {
        if (
          !isVisible &&
          shouldAnimate &&
          event.target === event.currentTarget &&
          event.propertyName === "opacity" &&
          getComputedStyle(event.currentTarget).opacity === "0"
        ) {
          setIsMounted(false);
        }
      }}
    >
      <Paragraph
        className={cn(
          "m-0 before:pointer-events-none before:absolute before:z-[-1] before:content-['']",
          "before:bg-open-menu-container-bg before:rounded-br-[0.75em] before:rounded-bl-[0.75em]",
          "before:[place-self:anchor-center] before:[justify-self:unsafe_anchor-center] before:[position-anchor:--pinned-currency-text]",
          "before:h-[calc(anchor-size(height)+0.4em)] before:w-[calc(anchor-size(width)+1.6em)]",
        )}
      >
        <span className="[anchor-name:--pinned-currency-text]">{label}</span>
      </Paragraph>
    </Container>
  );
}

export default PinnedCurrency;
