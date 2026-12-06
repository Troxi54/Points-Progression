import type { MenuStore } from "@ui/components/game/menu/types";
import { useMenuStore } from "@ui/components/game/menu/store";
import { useStore } from "./useStore";

export const useMenu = <T>(selector: (state: MenuStore) => T) =>
  useStore(useMenuStore, selector);
