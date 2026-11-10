import Layer from "../Layer";
import InfiniteModeCurrency from "./InfiniteModeCurrency";
import InfiniteModeRepeatableUpgrade from "./InfiniteModeRepeatableUpgrade";

type Props = {
  index: number;
};

function InfiniteModeLayer({ index }: Props) {
  return (
    <Layer>
      <InfiniteModeCurrency index={index} />
      <InfiniteModeRepeatableUpgrade index={index} />
    </Layer>
  );
}

export default InfiniteModeLayer;
