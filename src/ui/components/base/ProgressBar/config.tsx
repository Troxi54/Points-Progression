import type { AnimatedBarOptions } from ".";

const progressBarConfig = {
  labelSeparator: <>&emsp;|&emsp;</>,
  defaultAnimatedBarOptions: {
    gradientStep: "200px",
    gradientAngle: "90deg",
    animationDuration: "2s",
  } satisfies AnimatedBarOptions,
};

export default progressBarConfig;
