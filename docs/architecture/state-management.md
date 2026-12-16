# State Management

## Store Overview

The store uses Zustand and Immer. It contains `MergedPlayer` and setters for `Player`, `CachedPlayer`, and `MergedPlayer`.

## State Access

Use `getPlayerState` from `src/game/player/store` to access the current state.

## State Updates

Use `setPlayer` to modify `Player`, `setCachedPlayer` to modify `CachedPlayer`, and `setMergedPlayer` to modify both.

When passing a raw value, the source object must not be modified. When passing a callback, the source object provided to the callback can be modified directly.

## Subscriptions

Subscriptions compare the previous value with the new value and trigger a component re-render when they differ.

Primitive values are compared using `Object.is`.

To subscribe to multiple values, use an object. The store only compares the top-level properties of subscription objects. If a property contains a `Decimal`, it is compared using `Decimal.equals`.

It is recommended to use `usePlayerFields` for top-level fields and `usePlayer` for nested fields. Both are available from `src/ui/hooks/usePlayer`.
