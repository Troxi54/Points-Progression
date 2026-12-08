import { formatEffectOnCurrency } from "@core/format/effect";
import { integerCommaFormat } from "@core/format/number";
import ResetLayer from "@ui/components/features/resetLayer/ResetLayer";

function LevelBar() {
  return (
    <ResetLayer
      resetLayerId="level"
      progressFillClassName="bg-level-bar"
      playerSelector={({ mergedPlayer: { cachedPlayer } }) => ({
        level: cachedPlayer.level,
        levelEffect: cachedPlayer.levelDertointEffect,
      })}
      labelParts={({ cachedPlayer }) => {
        return [
          <>
            Level: {integerCommaFormat(cachedPlayer.level)} -{" "}
            <span className="text-level-effect">
              Effect:{" "}
              {formatEffectOnCurrency(
                cachedPlayer.levelDertointEffect,
                "dertoints",
              )}
            </span>
          </>,
        ];
      }}
    />
  );
}

export default LevelBar;
