import type { InfoMenuPageContainer } from "./types";
import InfiniteModeIcon from "@ui/components/base/icons/InfiniteMode";
import StarIcon from "@ui/components/base/icons/Star";
import MenuInfoFormulaPage from "./formulas";
import MenuInfoInfiniteModePage from "./infiniteMode";
import MenuInfoMainPage from "./main";
import MenuInfoNotationPage from "./notation";

const menuInfoPages: InfoMenuPageContainer = {
  main: {
    buttonContent: <StarIcon className="size-7/10" />,
    buttonClassName: "p-0 size-[3.25em]",
    content: MenuInfoMainPage,
  },
  notation: {
    buttonContent: <>Notation</>,
    content: MenuInfoNotationPage,
  },
  formulas: {
    buttonContent: <>Formulas</>,
    content: MenuInfoFormulaPage,
  },
  infiniteMode: {
    condition: ({ cachedPlayer }) => cachedPlayer.infiniteMode.unlocked,
    buttonContent: <InfiniteModeIcon className="size-7/10" />,
    buttonClassName: "p-0 size-[3.25em]",
    content: MenuInfoInfiniteModePage,
  },
};

export default menuInfoPages;
