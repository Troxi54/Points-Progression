import Layer from "../Layer";
import InfiniteModeCurrency from "./InfiniteModeCurrency";

type Props = {
  index: number;
};

function InfiniteModeLayer({ index }: Props) {
  return (
    <Layer>
      <InfiniteModeCurrency index={index} />
    </Layer>
  );
}

export default InfiniteModeLayer;
