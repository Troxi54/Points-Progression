import type { FormatNumberType } from "@core/format/types";
import type { ClassName } from "@core/types/react";
import type { BooleanGetter, ValueGetter } from "@game/player/types";
import type Decimal from "break_eternity.js";
import type { ComponentProps, ReactNode } from "react";
import {
  formatNumberGenerationText,
  parseNumberFormat,
} from "@core/format/number";
import { arrayLastIndex, isEmpty } from "@core/utils/array";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";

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

export interface CurrencyDisplayOptions extends ComponentProps<"span"> {
  customGainNode?: ValueGetter<ReactNode, [Decimal]>;
  passiveGainPriority?: BooleanGetter;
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
  formatType,
  setMode,
  children,
  ...props
}: CurrencyDisplayProps) {
  const { mergedPlayer } = getPlayerState();

  passiveGainWorks = parseValueGetter(passiveGainWorks, mergedPlayer);

  const formattedValue = parseNumberFormat(value, formatType);

  const passiveGainNodeCondition =
    passiveGainWorks && passiveGain && passiveGain.notEquals(0);
  const passiveGainNode =
    passiveGainNodeCondition &&
    ` (${formatNumberGenerationText(parseNumberFormat(passiveGain, formatType), passiveGain)})`;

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
    <span className={textClassName} {...props}>
      <span className={mainTextClassName}>
        {name}: {formattedValue}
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
      {children}
    </span>
  );
}

export default CurrencyDisplay;
