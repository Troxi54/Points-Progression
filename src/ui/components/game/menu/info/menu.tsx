import { objectEntries } from "@core/utils/object";
import { getPlayerState } from "@game/player/store";
import { parseValueGetter } from "@game/player/utils";
import Container from "@ui/components/base/Container";
import Stack from "@ui/components/base/Stack";
import UnderlineButton from "@ui/components/base/UnderlineButton";
import { useMenu } from "@ui/hooks/useMenu";
import { usePlayer } from "@ui/hooks/usePlayer";
import Overlay from "../overlay";
import { getMenu } from "../store";
import menuInfoPages from "./pages/data";

const InfoMenu = () => {
  usePlayer(({ mergedPlayer }) => ({
    infiniteModeUnlocked: mergedPlayer.cachedPlayer.infiniteMode.unlocked,
  }));

  const { infoMenuPage } = useMenu((state) => ({
    infoMenuPage: state.infoMenuPage,
  }));

  const { setInfoMenuPage } = getMenu();

  const CurrentContent = menuInfoPages[infoMenuPage].content;

  const { mergedPlayer } = getPlayerState();

  return (
    <Overlay
      menuId="info"
      menuClassName="w-1/2 h-[68%] p-0"
      containerClassName="w-full h-9/10 overflow-x-hidden overflow-y-auto px-[2em]"
      menuChildren={
        <Container
          role="tablist"
          className="bg-tab-container-bg absolute top-0 -translate-y-110/100 items-center gap-[0.75em] rounded-[0.5em] p-[0.4em]"
        >
          {objectEntries(menuInfoPages).map(([id, page]) => {
            const condition =
              page.condition === undefined
                ? true
                : parseValueGetter(page.condition, mergedPlayer);
            if (!condition) return null;

            const isCurrentPage = infoMenuPage === id;

            return (
              <UnderlineButton
                role="tab"
                aria-selected={isCurrentPage}
                aria-controls={`tabpanel-${infoMenuPage}`}
                variant="tab"
                size="xl"
                active={isCurrentPage}
                className={page.buttonClassName}
                onClick={() => setInfoMenuPage(id)}
                key={id}
                tabIndex={isCurrentPage ? 0 : -1}
              >
                {page.buttonContent}
              </UnderlineButton>
            );
          })}
        </Container>
      }
    >
      <Container
        id={`tabpanel-${infoMenuPage}`}
        role="tabpanel"
        className="min-h-full"
      >
        <Stack col className="my-auto">
          {<CurrentContent />}
        </Stack>
      </Container>
    </Overlay>
  );
};

export default InfoMenu;
