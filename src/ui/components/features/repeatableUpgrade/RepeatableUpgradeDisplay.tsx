import type { ClassName } from "@core/types/react";
import type { ValueGetter } from "@game/player/types";
import type Decimal from "break_eternity.js";
import type { ReactNode } from "react";
import { formatEffect } from "@core/format/effect";
import { integerFormat } from "@core/format/number";
import { formatWithPlural } from "@core/format/plural";
import cn from "@core/utils/tailwind";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import Button, { ButtonProps } from "../../base/Button";
import Text from "../../base/Text";

interface RepeatableUpgradeDisplayData {
  upgradeName: string;
  level: Decimal;
  bulk: Decimal;
  isMaxed: boolean;
  cost: Decimal;
  effect: Decimal;
  currencyName: string;
  affects: string;
}

export interface RepeatableUpgradeDisplayOptions extends ButtonProps {
  textClassName?: ClassName;
  textChildren?: ValueGetter<ReactNode>;
  effectClassName?: ClassName;
  effectChildren?: (effect: Decimal, affects: string) => ReactNode;
}

export interface RepeatableUpgradeDisplayProps
  extends RepeatableUpgradeDisplayOptions, RepeatableUpgradeDisplayData {}

function RepeatableUpgradeDisplay({
  upgradeName,
  level,
  bulk,
  isMaxed,
  cost,
  effect,
  currencyName,
  affects,
  className,
  textChildren,
  textClassName,
  effectClassName,
  effectChildren,
  ...props
}: RepeatableUpgradeDisplayProps) {
  const { mergedPlayer } = getPlayerState();

  const fullCost = formatWithPlural(cost, currencyName);

  const isThereABulk = bulk?.greaterThanOrEqualTo(1);
  const shouldLevelRender = level?.greaterThanOrEqualTo(1) || isThereABulk;

  const computedTextChildren = parseValueGetter(textChildren, mergedPlayer);

  const effectNode =
    effectChildren === undefined
      ? formatEffect(effect, affects)
      : effectChildren(effect, affects);

  return (
    <Button
      className={cn("transition-colors duration-250", className)}
      aria-label={`Buy ${upgradeName} Upgrade`}
      {...props}
    >
      <Text className={cn("transition-colors duration-250", textClassName)}>
        Upgrade: {isMaxed ? "Maxed" : fullCost}
        {shouldLevelRender && (
          <>
            {" "}
            ({integerFormat(level)}
            {isThereABulk && ` + ${integerFormat(bulk)}`})
          </>
        )}
        {computedTextChildren}
      </Text>
      <Text className={cn("mt-0", effectClassName)}>Effect: {effectNode}</Text>
    </Button>
  );
}

export default RepeatableUpgradeDisplay;
