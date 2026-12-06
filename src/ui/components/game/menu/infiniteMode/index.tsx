import { integerCommaFormat } from "@core/format/number";
import { createColorGradient } from "@core/utils/color";
import cn from "@core/utils/tailwind";
import {
  createInfiniteModeLayerColors,
  createInfiniteModeMenuButtonColors,
} from "@game/infiniteMode/utils/color";
import { toggleInfiniteMode } from "@game/infiniteMode/utils/toggle";
import Button from "@ui/components/base/Button";
import InfiniteModeIcon from "@ui/components/base/icons/InfiniteMode";
import { usePlayer } from "@ui/hooks/usePlayer";

function InfiniteModeButton() {
  const {
    infiniteModeUnlocked,
    everEnteredInfiniteMode,
    highestResetLayerIndex,
  } = usePlayer(
    ({
      mergedPlayer: {
        cachedPlayer: { infiniteMode },
      },
    }) => ({
      infiniteModeUnlocked: infiniteMode.unlocked,
      everEnteredInfiniteMode: infiniteMode.everEntered,
      highestResetLayerIndex: infiniteMode.highestResetLayerIndex,
    }),
  );

  if (!infiniteModeUnlocked) return null;

  const performedReset = highestResetLayerIndex >= 0;

  return (
    <Button
      onClick={() => toggleInfiniteMode()}
      variant="menu-toggle"
      aria-label="Enter Infinite Mode"
      style={
        performedReset
          ? {
              backgroundImage: createColorGradient(
                createInfiniteModeMenuButtonColors(highestResetLayerIndex),
              ),
            }
          : {}
      }
    >
      {everEnteredInfiniteMode ? (
        <span
          className={cn(
            "text-[2.5em] font-semibold [text-box-trim:trim-start]",
            performedReset && "text-gradient",
          )}
          style={
            performedReset
              ? {
                  backgroundImage: createColorGradient(
                    createInfiniteModeLayerColors(highestResetLayerIndex),
                  ),
                }
              : {}
          }
        >
          {integerCommaFormat(highestResetLayerIndex + 1)}
        </span>
      ) : (
        <InfiniteModeIcon className="size-7/10" />
      )}
    </Button>
  );
}

export default InfiniteModeButton;
