import InfiniteModeLayer from "@ui/components/features/infiniteMode/InfiniteModeLayer";
import { usePlayer } from "@ui/hooks/usePlayer/main";

function InfiniteMode() {
  const { layersToRender } = usePlayer((state) => ({
    layersToRender: state.mergedPlayer.player.infiniteMode.layers.length,
  }));

  return Array.from({ length: layersToRender }, (_, i) => (
    <InfiniteModeLayer key={i} index={i} />
  ));
}

export default InfiniteMode;
