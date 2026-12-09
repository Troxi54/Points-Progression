import type { ClassName } from "@core/types/react";
import type { CSSProperties, ReactNode } from "react";
import type { ContainerProps } from "../Container";
import { clamp } from "@core/utils/number";
import { mergeObjects } from "@core/utils/object";
import cn from "@core/utils/tailwind";
import { Fragment } from "react";
import Container from "../Container";
import Paragraph from "../Paragraph";
import progressBarConfig from "./config";

export interface AnimatedBarOptions {
  gradientStep: string;
  gradientAngle: string;
  animationDuration: string;
}

interface ProgressBarData {
  progress: number;
}

export interface ProgressBarOptions extends ContainerProps {
  mode?: "static" | "animated";
  glow?: boolean;
  containerClassName?: ClassName;
  progressBarClassName?: ClassName;
  progressFillClassName?: ClassName;
  backgroundClassName?: ClassName;
  animatedBarOptions?: Partial<AnimatedBarOptions>;
  labelParts?: ReactNode[] | null;
}

type ProgressBarProps = ProgressBarData & ProgressBarOptions;

function ProgressBar({
  progress,
  children,
  mode,
  glow,
  containerClassName,
  progressBarClassName,
  progressFillClassName,
  backgroundClassName,
  animatedBarOptions,
  labelParts,
  ...props
}: ProgressBarProps) {
  const barMode = mode ?? "static";
  const fullBarOptions = mergeObjects(
    progressBarConfig.defaultAnimatedBarOptions,
    animatedBarOptions,
  );
  const bgClassName = backgroundClassName ?? "bg-layer-inner-bg";

  const processedProgress = clamp(progress, 0, 1);

  const clipPathProgress = (1 - progress) * 100;

  const fillClassName = cn(
    "absolute size-full",
    barMode === "animated" && "animated-gradient",
    progressFillClassName,
  );
  const fillStyle = {
    clipPath: `inset(0 ${clipPathProgress}% 0 0)`,
    "--gradient-step": fullBarOptions.gradientStep,
    "--gradient-angle": fullBarOptions.gradientAngle,
  } as CSSProperties;

  return (
    <Container
      className={cn(
        "relative isolate w-full",
        barMode === "animated" && "gradient-animation",
        containerClassName,
      )}
      style={{
        animationDuration: fullBarOptions.animationDuration,
      }}
      {...props}
    >
      <Paragraph className="relative z-3 px-[0.5em]">
        {children}
        {labelParts?.map((part, index) => (
          <Fragment key={index}>
            {index > 0 && progressBarConfig.labelSeparator}
            {part}
          </Fragment>
        ))}
      </Paragraph>

      <div
        className={cn(
          "absolute inset-0 z-0",
          progressBarClassName,
          bgClassName,
        )}
      />

      {glow && (
        <div
          className={cn("blur-[10px]", fillClassName)}
          style={{
            ...fillStyle,
            ...{
              clipPath: `inset(-20px ${clipPathProgress}% -20px 0)`,
            },
          }}
        />
      )}
      <Container
        role="progressbar"
        aria-valuenow={processedProgress * 100}
        aria-valuemin={0}
        aria-valuemax={100}
        className={cn(
          "absolute inset-0 z-2 overflow-hidden",
          progressBarClassName,
        )}
      >
        <div className={fillClassName} style={fillStyle} />
      </Container>
    </Container>
  );
}

export default ProgressBar;
