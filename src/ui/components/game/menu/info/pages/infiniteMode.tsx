import Heading from "@ui/components/base/Heading";
import List from "@ui/components/base/List";
import Paragraph from "@ui/components/base/Paragraph";

function MenuInfoInfiniteModePage() {
  return (
    <>
      <Heading level={2} className="m-0">
        Infinite Mode
      </Heading>
      <Paragraph>
        This is an endless progression mode unlocked at Nullith. Everything here
        is procedurally generated, including unique names and colors, upgrades,
        and currency scalings. There's no end, and there's always something new
        to unlock. It's intended to be played when you hit long timewalls or
        reach the endgame.
      </Paragraph>
      <Paragraph>Some things you might want to know:</Paragraph>
      <List>
        <li className="text-important">
          Infinite Mode doesn't affect the main mode in any way, and vice versa.
        </li>
        <li>
          Both modes cannot run simultaneously, but they have separate offline
          progress slots. When you return to a mode, offline progress will be
          calculated based on how long you've been away from it.
        </li>
        <li>All players share the same gameplay seed.</li>
        <li>Infinite Mode does not use AI.</li>
      </List>
    </>
  );
}

export default MenuInfoInfiniteModePage;
