import Container from "@ui/components/base/Container";
import InfiniteModeButton from "./infiniteMode";
import InfoButton from "./info";
import InfoMenu from "./info/menu";
import OfflineMenu from "./offline";
import PromptRoot from "./prompt";
import SettingsButton from "./settings";
import ExportMenu from "./settings/export";
import ImportMenu from "./settings/import";
import SettingsMenu from "./settings/menu";
import PinnedCurrency from "./PinnedCurrency";

function Menu() {
  return (
    <>
      <Container className="pointer-events-none fixed inset-x-0 top-0 z-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(min-content,1fr)] gap-[0.5em] text-[max(0.75rem,1.6vmin)]">
        <PinnedCurrency />

        <Container
          asChild
          className="bg-open-menu-container-bg pointer-events-auto z-10 col-start-3 h-[5em] w-fit flex-row-reverse justify-start gap-[0.5em] justify-self-end rounded-bl-[1em] p-[0.6em] select-text"
        >
          <nav>
            <SettingsButton />
            <InfoButton />

            <PromptRoot />

            <SettingsMenu />
            <InfoMenu />

            <ImportMenu />
            <ExportMenu />

            <InfiniteModeButton />
          </nav>
        </Container>
      </Container>

      <OfflineMenu />
    </>
  );
}

export default Menu;
