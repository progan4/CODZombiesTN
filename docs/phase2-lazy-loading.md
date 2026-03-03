# Phase 2 Lazy Loading Plan

This documents the second-phase optimization path after the structural split.

## Objective

Reduce route-level JS/data pressure by loading map-specific UI/data only when a matching route is requested.

## Component Lazy Loading

1. Convert the step dispatcher usage to dynamic imports in map routes:
   - `src/app/game/[gameId]/[mapId]/page.tsx`
   - `src/app/game/[gameId]/[mapId]/main/page.tsx`
2. Split `MainEeStepContent` into per-map modules:
   - `CotdMainStepContent`
   - `ShangMainStepContent`
   - `AscensionMainStepContent`
   - `DerRieseMainStepContent`
3. Use `next/dynamic` per map/EE id in the dispatcher so only one map module is loaded at runtime.

## Data Lazy Loading

1. Add async loaders in `src/data/easterEggs.ts` while preserving current sync API:
   - `getGameAsync(gameId)`
   - `getMapAsync(gameId, mapId)`
2. Internally use dynamic imports from `src/data/easterEggs/games/*`.
3. Keep existing `games/getGame/getMap/getEasterEgg` exports as compatibility layer during migration.

## Migration Sequence

1. Ship per-map step modules behind a feature flag.
2. Switch route pages to async map/game loaders.
3. Remove static eager imports and dead compatibility code once verified.

## Validation

- Run `npm run build` and compare route chunk outputs before/after.
- Smoke-check:
  - `/game/bo1/shangri-la`
  - `/game/bo1/shangri-la/main`
  - `/game/bo1/call-of-the-dead/main`
  - `/game/waw/der-riese/main`
