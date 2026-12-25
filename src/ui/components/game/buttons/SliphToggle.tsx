import cn from "@core/utils/tailwind";
import { areDimensionsEqual } from "@game/dimensions/utils/is";
import { toggleSliph } from "@game/features/sliph/utils";
import Button from "@ui/components/base/Button";
import { usePlayerFields } from "@ui/hooks/usePlayer";
import Paragraph from "../../base/Paragraph";

function SliphToggle() {
  const state = usePlayerFields({
    player: ["dimensionId"],
  });

  const isSliph = areDimensionsEqual(state.dimensionId, "sliph");

  return (
    <Button
      className={cn(
        "[background:var(--sliph-gradient-bg)]",
        "before:border-image-gradient before:[border-image:var(--sliph-gradient)]",
      )}
      onClick={toggleSliph}
      aria-label="Toggle Sliph"
    >
      <Paragraph>
        <span className="sliph">Sliph - </span>
        <span className="sliph-description">
          {isSliph ? "exit" : "enter"} the more challenging dimension. Only one
          dimension can be active at a time
        </span>
      </Paragraph>
    </Button>
  );
}

export default SliphToggle;
