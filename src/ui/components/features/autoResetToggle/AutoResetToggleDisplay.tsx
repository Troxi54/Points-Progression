import type { ValueGetter } from "@game/player/types";
import type { ButtonProps } from "@ui/components/base/Button";
import type { ReactNode } from "react";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import Button from "@ui/components/base/Button";
import Paragraph from "@ui/components/base/Paragraph";
import StatusText from "@ui/components/base/StatusText";

interface AutoResetToggleDisplayData {
  autoEnabled: boolean;
}

export interface AutoResetToggleDisplayOptions extends ButtonProps {
  name: string;
  customChildren?: ValueGetter<ReactNode, [boolean]>;
}

export type AutoResetToggleDisplayProps = AutoResetToggleDisplayData &
  AutoResetToggleDisplayOptions;

function AutoResetToggleDisplay({
  autoEnabled,
  name,
  customChildren,
  ...props
}: AutoResetToggleDisplayProps) {
  const { mergedPlayer } = getPlayerState();

  const autoName = `Auto ${name}`;

  const text =
    customChildren !== undefined ? (
      parseValueGetter(customChildren, mergedPlayer, autoEnabled)
    ) : (
      <>
        {autoName}
        {": "}
        <StatusText active={autoEnabled}></StatusText>
      </>
    );

  return (
    <Button
      className="w-fit rounded-[0.25em] px-15"
      aria-label={`Toggle ${autoName}`}
      {...props}
    >
      <Paragraph className="my-2">{text}</Paragraph>
    </Button>
  );
}

export default AutoResetToggleDisplay;
