import InfiniteModeTimeSpent from "@ui/components/game/infiniteMode/InfiniteModeTimeSpent";
import Layer from "../Layer";
import InfiniteModeCurrency from "./InfiniteModeCurrency";
import InfiniteModeRepeatableUpgrade from "./InfiniteModeRepeatableUpgrade";
import InfiniteModeResetLayer from "./InfiniteModeResetLayer";
import InfiniteModeAutoResetToggle from "./InfiniteModeAutoResetToggle";

type Props = {
  index: number;
};

function InfiniteModeLayer({ index }: Props) {
  const currencyStuff = (
    <>
      <InfiniteModeCurrency index={index} />
      <InfiniteModeRepeatableUpgrade index={index} />
    </>
  );

  return (
    <Layer>
      {index === 0 && <InfiniteModeTimeSpent />}
      {index === 0 && currencyStuff}
      <InfiniteModeResetLayer index={index} />
      <InfiniteModeAutoResetToggle index={index} />
      {index !== 0 && currencyStuff}
    </Layer>
  );
}

export default InfiniteModeLayer;
