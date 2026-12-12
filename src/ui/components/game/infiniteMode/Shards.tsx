import { formatEffect } from "@core/format/effect";
import { getCurrencyEffectOn } from "@game/currencies/utils/get";
import { formatInfiniteModeCurrencyName } from "@game/infiniteMode/currencies/utils/format";
import Currency from "@ui/components/features/currency/Currency";

function Shards() {
  return (
    <Currency
      currencyId="shards"
      containerClassName="[background-image:var(--shard-gradient-bg)]"
      mainTextClassName="shard"
      effectClassName="shard-effect"
      effectNodes={[
        {
          node: ({ cachedPlayer }) =>
            formatEffect(
              getCurrencyEffectOn(cachedPlayer, "shards", "pints"),
              formatInfiniteModeCurrencyName(0),
            ),
        },
      ]}
    />
  );
}

export default Shards;
