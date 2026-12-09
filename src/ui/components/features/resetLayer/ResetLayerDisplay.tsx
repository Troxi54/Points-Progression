import type { ValueGetter } from "@game/player/types";
import type {
  ProgressBarOptions,
} from "@ui/components/base/ProgressBar";
import type Decimal from "break_eternity.js";
import type { ReactNode } from "react";
import { formatWithPlural } from "@core/format/plural";
import { formatLeftTime } from "@core/format/time";
import { calculateTimeForRequirement } from "@core/utils/gameTime";
import { calculateProgress } from "@core/utils/progress";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import ProgressBar from "@ui/components/base/ProgressBar";
import progressBarConfig from "@ui/components/base/ProgressBar/config";

interface ResetLayerDisplayData {
  currencyValue: Decimal;
  currencyPassiveGain: Decimal;
  currencyName: string;
  goal: Decimal;
  everPerformed: boolean;
  isLocked: boolean;
}

export interface ResetLayerDisplayOptions extends Omit<
  ProgressBarOptions,
  "labelParts"
> {
  customProgress?: ValueGetter<number, [Decimal]>;
  labelParts?: ValueGetter<ReactNode[] | null | undefined, [boolean]>;
}

export type ResetLayerDisplayProps = ResetLayerDisplayData &
  ResetLayerDisplayOptions;

function ResetLayerDisplay({
  currencyValue,
  currencyPassiveGain,
  currencyName,
  goal,
  everPerformed,
  isLocked,
  labelParts,
  customProgress,
  ...props
}: ResetLayerDisplayProps) {
  const { mergedPlayer } = getPlayerState();

  const calculatedProgress =
    parseValueGetter(customProgress, mergedPlayer, currencyValue) ??
    calculateProgress(currencyValue, goal);
  const progress = isLocked ? 1 : calculatedProgress;

  const timeLeft = calculateTimeForRequirement(
    currencyValue,
    currencyPassiveGain,
    goal,
  );

  const parsedLabelParts = parseValueGetter(labelParts, mergedPlayer, isLocked);
  const labelPartCondition =
    everPerformed && parsedLabelParts != null && parsedLabelParts.length > 0;

  return (
    <ProgressBar
      progress={progress}
      {...(labelPartCondition && { labelParts: parsedLabelParts })}
      {...props}
    >
      Goal: {formatWithPlural(goal, currencyName)} -{" "}
      <span className="text-time">
        {isLocked ? "Ready" : formatLeftTime(timeLeft)}
      </span>
      {labelPartCondition && progressBarConfig.labelSeparator}
    </ProgressBar>
  );
}

export default ResetLayerDisplay;
