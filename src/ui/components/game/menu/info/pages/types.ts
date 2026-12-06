import type { ClassName } from "@core/types/react";
import type { ValueGetter } from "@game/player/types";
import type { ComponentType, ReactNode } from "react";

export type InfoMenuPageId = "main" | "notation" | "formulas" | "infiniteMode";

interface InfoMenuPage {
  condition?: ValueGetter<boolean>;
  buttonContent: ReactNode;
  buttonClassName?: ClassName;
  content: ComponentType;
}

export type InfoMenuPageContainer = Record<InfoMenuPageId, InfoMenuPage>;
