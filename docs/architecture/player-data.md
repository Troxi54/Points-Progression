# Player Data

## Player

An object containing player data that persists between sessions. Its structure is defined by a Zod schema, which contains types, runtime validation, default values, and migrations in a single place.

It is recommended to add new fields at the top level to make subscriptions easier.

Examples include: `points`, `upgrades`, `dimensionId`.

## CachedPlayer

An object containing player data that is not persisted between sessions.

Examples include: `tierEffect`, `highestResetDuration`.

## MergedPlayer

An object combining `Player` and `CachedPlayer`. Used when both are needed.

## Save System

Serialized Player data is stored as a string.

Serialization starts by taking the actual Player data and removing fields whose values match their defaults. Then, the object is converted into an array using the indexes defined in `src/game/player/minifiedNames.ts`.

Next, the array is stringified using `JSON.stringify`. The resulting string has its surrounding array brackets removed and is then compressed using `lz-string`.
