import type { BooleanGetter } from "@game/player/types";
import type { ButtonProps } from "@ui/components/base/Button";
import type { DecimalSource } from "break_eternity.js";
import type { ReactNode } from "react";
import { formatNumber } from "@core/format/number";
import { formatWithPlural } from "@core/format/plural";
import cn from "@core/utils/tailwind";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import Button from "@ui/components/base/Button";
import Paragraph from "@ui/components/base/Paragraph";
import StatusText from "@ui/components/base/StatusText";

interface UpgradeDisplayData {
  name: string;
  description: ReactNode;
  cost: DecimalSource;
  currencyName: string;
  purchased: boolean;
  canBuy: boolean;
  hasPreviousUpgrade: boolean;
  forceShow?: BooleanGetter;
  costInactive?: boolean;
}

export type UpgradeDisplayOptions = ButtonProps;

export type UpgradeDisplayProps = UpgradeDisplayOptions & UpgradeDisplayData;

function UpgradeDisplay({
  name,
  description,
  cost,
  currencyName,
  canBuy,
  purchased,
  hasPreviousUpgrade,
  forceShow,
  costInactive,
  className,
  children,
  ...props
}: UpgradeDisplayProps) {
  const { player, mergedPlayer } = getPlayerState();

  const fullCost = currencyName
    ? formatWithPlural(cost, currencyName)
    : `${formatNumber(cost)}`;

  const shouldForceShow = parseValueGetter(forceShow, mergedPlayer);

  const shouldShow = shouldForceShow || hasPreviousUpgrade;
  const shouldRender = shouldShow && !(purchased && player.hideBoughtUpgrades);

  const computedCostInactive = costInactive ?? purchased;
  const costSuccess = canBuy || computedCostInactive;

  if (!shouldRender) return null;

  return (
    <Button
      className={cn(
        "bg-button-bg max-w-[50em] min-w-[15em] flex-1 rounded-[0.25em] transition-[border-color,background-color]",
        purchased &&
          "bg-button-bought cursor-auto select-text hover:border-transparent",
        className,
      )}
      disabled={purchased}
      aria-label={`Buy ${name}`}
      {...props}
    >
      <Paragraph className="my-2">
        {name}:{" "}
        <StatusText
          active={costSuccess}
          customEnabledClassName={computedCostInactive ? "" : undefined}
          customNode={fullCost}
        />{" "}
        - <span className="text-upgrade-description">{description}</span>
      </Paragraph>
      {children}
    </Button>
  );
}

export default UpgradeDisplay;
