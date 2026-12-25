import type {
  PinnedCurrencyId,
  PinnedCurrencyVisibility,
} from "@game/currencies/types";
import type { InfoMenuPageId } from "./info/pages/types";

export type MenuId =
  | "offline"
  | "prompt"
  | "info"
  | "settings"
  | "settings/import"
  | "settings/export";

export interface MenuStore {
  stack: MenuId[];
  open: (menu: MenuId) => void;
  close: (menu: MenuId) => void;
  isOpen: (menu: MenuId) => boolean;
  isTop: (menu: MenuId) => boolean;
  closeAll: () => void;
  closeAllExcept: (menu: MenuId) => void;
  openExclusive: (menu: MenuId) => void;
  infoMenuPage: InfoMenuPageId;
  setInfoMenuPage: (page: InfoMenuPageId) => void;
  pinnedCurrencyVisibility: Partial<
    Record<PinnedCurrencyId, PinnedCurrencyVisibility>
  >;

  setPinnedCurrencyVisibility: (
    id: PinnedCurrencyId,
    visibility: PinnedCurrencyVisibility | undefined,
  ) => void;
}
