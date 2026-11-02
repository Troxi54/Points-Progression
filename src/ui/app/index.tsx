import gameConfig from "@core/config/data";
import Container from "@ui/components/base/Container";
import Heading from "@ui/components/base/Heading";
import Menu from "@ui/components/game/menu";
import useDimensionScroll from "@ui/hooks/useDimensionScroll";
import useGlobalEvents from "@ui/hooks/useGlobalEvents";
import { usePlayerFields } from "@ui/hooks/usePlayer/main";
import NormalDimension from "./dimensions/normal";
import SliphDimension from "./dimensions/sliph";
import InfiniteMode from "./infiniteMode";

function App() {
  useGlobalEvents();

  const state = usePlayerFields(
    {
      player: ["dimensionId"],
    },
    {
      selector: (state) => ({
        enteredInfiniteMode: state.mergedPlayer.player.infiniteMode.entered,
      }),
    },
  );

  useDimensionScroll({ dimensionId: state.dimensionId });

  return (
    <>
      <Heading level={1} className="sr-only">
        {gameConfig.gameName}
      </Heading>
      <Menu />
      <Container
        asChild
        className="size-full flex-col gap-20 pt-[calc(max(0.75rem,1.6vmin)*5+1.5rem)] pb-12"
      >
        <main>
          {state.enteredInfiniteMode ? (
            <InfiniteMode />
          ) : (
            <>
              <NormalDimension />
              <SliphDimension />
            </>
          )}
        </main>
      </Container>
    </>
  );
}

export default App;
