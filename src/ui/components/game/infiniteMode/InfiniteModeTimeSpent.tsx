import { formatTime } from "@core/format/time";
import Container from "@ui/components/base/Container";
import Paragraph from "@ui/components/base/Paragraph";
import { usePlayer } from "@ui/hooks/usePlayer/main";

function InfiniteModeTimeSpent() {
  const state = usePlayer((state) => ({
    highestResetDuration:
      state.mergedPlayer.cachedPlayer.infiniteMode.highestResetDuration,
  }));

  const time = formatTime(state.highestResetDuration);

  return (
    <Container>
      <Paragraph>Time spent this run: {time} </Paragraph>
    </Container>
  );
}

export default InfiniteModeTimeSpent;
