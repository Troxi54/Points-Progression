import { formatTime } from "@core/format/time";
import { createColorGradient } from "@core/utils/color";
import { createInfiniteModeResetLayerShortNameGradientAngle } from "@game/infiniteMode/resetLayers/utils/style";
import { createInfiniteModeLayerColors } from "@game/infiniteMode/utils/color";
import { createInfiniteModeLayerShortName } from "@game/infiniteMode/utils/name";
import Container from "@ui/components/base/Container";
import Paragraph from "@ui/components/base/Paragraph";
import { usePlayer } from "@ui/hooks/usePlayer";

function InfiniteModeTimeSpent() {
  const state = usePlayer(({ mergedPlayer }) => ({
    highestResetDuration:
      mergedPlayer.cachedPlayer.infiniteMode.highestResetDuration,
    highestResetLayerIndex:
      mergedPlayer.cachedPlayer.infiniteMode.highestResetLayerIndex,
  }));

  const time = formatTime(state.highestResetDuration);

  const shouldShortNameRender = state.highestResetLayerIndex > 0;

  let shortName: string | null = null;
  let color: string | undefined = undefined;

  if (shouldShortNameRender) {
    shortName = createInfiniteModeLayerShortName(state.highestResetLayerIndex);

    const colors = createInfiniteModeLayerColors(state.highestResetLayerIndex);
    const angle = createInfiniteModeResetLayerShortNameGradientAngle(
      state.highestResetLayerIndex,
    );

    color = createColorGradient(colors, angle);
  }

  return (
    <Container>
      <Paragraph>
        Time spent this run: {time}
        {shouldShortNameRender && (
          <>
            {" "}
            <span className="text-gradient" style={{ backgroundImage: color }}>
              ({shortName})
            </span>
          </>
        )}
      </Paragraph>
    </Container>
  );
}

export default InfiniteModeTimeSpent;
