import type { ChildrenProps } from "@core/types/react";
import type { DimensionId } from "@game/dimensions/ids";
import type { ComponentType } from "react";
import { areDimensionsEqual } from "@game/dimensions/utils/is";
import { getPlayerState } from "@game/player/store";

interface Props extends ChildrenProps {
  dimensionId: DimensionId;
  layers?: ComponentType[];
}

function Dimension({ dimensionId, children, layers }: Props) {
  const { mergedPlayer } = getPlayerState();
  if (!areDimensionsEqual(dimensionId, mergedPlayer.player.dimensionId))
    return null;

  return (
    <>
      {layers?.map((Layer, index) => (
        <Layer key={index} />
      ))}
      {children}
    </>
  );
}

export default Dimension;
