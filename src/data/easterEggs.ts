import type { EasterEgg, Game, Map } from "./easterEggs/types";
import { waw } from "./easterEggs/games/waw";
import { bo1 } from "./easterEggs/games/bo1";
import { bo2 } from "./easterEggs/games/bo2";
import { aw } from "./easterEggs/games/aw";
import { bo3 } from "./easterEggs/games/bo3";
import { infiniteWarfare } from "./easterEggs/games/infinite-warfare";
import { wwii } from "./easterEggs/games/wwii";
import { bo4 } from "./easterEggs/games/bo4";
import { bocw } from "./easterEggs/games/bocw";
import { vanguard } from "./easterEggs/games/vanguard";
import { bo6 } from "./easterEggs/games/bo6";
import { bo7 } from "./easterEggs/games/bo7";

export type { EasterEgg, Map, Game } from "./easterEggs/types";

export const games: Game[] = [
  waw,
  bo1,
  bo2,
  aw,
  bo3,
  infiniteWarfare,
  wwii,
  bo4,
  bocw,
  vanguard,
  bo6,
  bo7
];

export function getGame(id: string): Game | undefined {
  return games.find((g) => g.id === id);
}

const gameModuleLoaders: Record<string, () => Promise<Game>> = {
  waw: async () => (await import("./easterEggs/games/waw")).waw,
  bo1: async () => (await import("./easterEggs/games/bo1")).bo1,
  bo2: async () => (await import("./easterEggs/games/bo2")).bo2,
  "advanced-warfare": async () => (await import("./easterEggs/games/aw")).aw,
  bo3: async () => (await import("./easterEggs/games/bo3")).bo3,
  "infinite-warfare": async () =>
    (await import("./easterEggs/games/infinite-warfare")).infiniteWarfare,
  wwii: async () => (await import("./easterEggs/games/wwii")).wwii,
  bo4: async () => (await import("./easterEggs/games/bo4")).bo4,
  "cold-war": async () => (await import("./easterEggs/games/bocw")).bocw,
  vanguard: async () => (await import("./easterEggs/games/vanguard")).vanguard,
  bo6: async () => (await import("./easterEggs/games/bo6")).bo6,
  bo7: async () => (await import("./easterEggs/games/bo7")).bo7,
};

export async function getGameAsync(id: string): Promise<Game | undefined> {
  const loadGame = gameModuleLoaders[id];
  if (!loadGame) return undefined;
  return loadGame();
}

export function getMap(gameId: string, mapId: string): Map | undefined {
  const game = getGame(gameId);
  return game?.maps.find((m) => m.id === mapId);
}

export async function getMapAsync(
  gameId: string,
  mapId: string
): Promise<Map | undefined> {
  const game = await getGameAsync(gameId);
  return game?.maps.find((m) => m.id === mapId);
}

export function getEasterEgg(
  gameId: string,
  mapId: string,
  eeId: string
): EasterEgg | undefined {
  const map = getMap(gameId, mapId);
  if (!map) return undefined;
  if (map.mainEasterEgg.id === eeId) return map.mainEasterEgg;
  return map.sideEasterEggs.find((e) => e.id === eeId);
}
