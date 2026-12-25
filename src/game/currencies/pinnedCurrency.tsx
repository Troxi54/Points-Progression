import { isInInfiniteMode } from "@game/infiniteMode/utils/is";
import { PinnedCurrencyConfigs } from "./types";
import InfiniteModeCurrencyContent from "@ui/components/features/infiniteMode/InfiniteModeCurrencyContent";
import { isInDimension } from "@game/dimensions/utils/is";
import CurrencyContent from "@ui/components/features/currency/CurrencyContent";
import { createPinnedCurrencyConfigsById } from "./utils/create";

export const pinnedCurrencyConfigs: PinnedCurrencyConfigs = [
  {
    id: "pints",
    condition: ({ player }) => isInInfiniteMode(player),
    label: <InfiniteModeCurrencyContent index={0} />,
  },
  {
    id: "dertoints",
    condition: ({ player }) => isInDimension(player, "sliph"),
    label: <CurrencyContent currencyId="dertoints" />,
  },
  {
    id: "points",
    condition: ({ player }) => isInDimension(player, "normal"),
    label: <CurrencyContent currencyId="points" />,
  },
];

export const pinnedCurrencyConfigsById = createPinnedCurrencyConfigsById(
  pinnedCurrencyConfigs,
);
