import type { FormatNumberType } from "@core/format/types";
import type { ClassName } from "@core/types/react";
import type { BooleanGetter, ValueGetter } from "@game/player/types";
import type Decimal from "break_eternity.js";
import type { ReactNode } from "react";
import { parseNumberFormat } from "@core/format/number";
import { arrayLastIndex, isEmpty } from "@core/utils/array";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import { plural } from "pluralize";

interface EffectNode {
  className?: string;
  works?: BooleanGetter;
  node: ValueGetter<ReactNode>;
}

interface CurrencyDisplayData {
  name: string;
  value: Decimal;
  gain: Decimal | undefined;
  passiveGain: Decimal | undefined;
  passiveGainWorks: ValueGetter<boolean>;
}

export interface CurrencyDisplayOptions {
  customGainNode?: ValueGetter<ReactNode, [Decimal]>;
  passiveGainPriority?: BooleanGetter;
  children?: ValueGetter<ReactNode>;
  effectClassName?: ClassName;
  effectNodes?: EffectNode[];
  preEffectChildren?: ValueGetter<ReactNode>;
  textClassName?: ClassName;
  mainTextClassName?: ClassName;
  formatType?: FormatNumberType;
  setMode?: boolean;
}

export interface CurrencyDisplayProps
  extends CurrencyDisplayOptions, CurrencyDisplayData {}

function CurrencyDisplay({
  name,
  value,
  gain,
  passiveGain,
  passiveGainWorks,
  passiveGainPriority,
  customGainNode,
  effectClassName,
  effectNodes,
  preEffectChildren,
  textClassName,
  mainTextClassName,
  children,
  formatType,
  setMode,
}: CurrencyDisplayProps) {
  const { mergedPlayer } = getPlayerState();

  passiveGainWorks = parseValueGetter(passiveGainWorks, mergedPlayer);

  const currencyNamePlural = plural(name);

  const formattedValue = parseNumberFormat(value, formatType);

  const passiveGainNodeCondition =
    passiveGainWorks && passiveGain && passiveGain.notEquals(0);
  const passiveGainNode =
    passiveGainNodeCondition &&
    ` (+${parseNumberFormat(passiveGain, formatType)}/s)`;

  const onlyPassiveGain =
    passiveGainPriority === undefined
      ? true
      : parseValueGetter(passiveGainPriority, mergedPlayer);

  const gainNodeCondition = !onlyPassiveGain && gain && gain.notEquals(0);
  const gainNode =
    gainNodeCondition &&
    (customGainNode !== undefined
      ? parseValueGetter(customGainNode, mergedPlayer, gain)
      : ` (${setMode ? "" : "+"}${parseNumberFormat(gain, formatType)})`);

  const filteredEffectNodes: EffectNode[] = [];
  if (effectNodes) {
    for (const effect of effectNodes) {
      if (effect.works !== undefined) {
        const works = parseValueGetter(effect.works, mergedPlayer);
        if (!works) continue;
      }

      filteredEffectNodes.push(effect);
    }
  }

  const thereAreEffects = !isEmpty(filteredEffectNodes);
  const processedEffectClassName = effectClassName ?? "text-effect";

  return (
    <span className={textClassName}>
      <span className={mainTextClassName}>
        {currencyNamePlural}: {formattedValue}
        {gainNode}
        {passiveGainNode}
        {parseValueGetter(preEffectChildren, mergedPlayer)}
        {thereAreEffects && " - "}
      </span>
      {thereAreEffects && (
        <span className={processedEffectClassName}>
          Effect:{" "}
          {filteredEffectNodes.map((effect, index) => {
            const node = parseValueGetter(effect.node, mergedPlayer);

            return (
              <span key={index} className={effect.className}>
                {node}
                {filteredEffectNodes.length > 1 &&
                  index < arrayLastIndex(filteredEffectNodes) &&
                  ", "}
              </span>
            );
          })}
        </span>
      )}
      {parseValueGetter(children, mergedPlayer)}
    </span>
  );
}

export default CurrencyDisplay;
