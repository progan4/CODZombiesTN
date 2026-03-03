# Zombies Easter Eggs

A website that lists and gives tutorials for all Call of Duty Zombies Easter eggs.

**Structure:** Games → Maps → Main Easter Egg (with steps) and Side Easter Eggs listed underneath.

## Stack

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Data

Easter egg data lives in `src/data/easterEggs.ts`. You can:

- Add more games, maps, or Easter eggs
- Add `steps` and `videoUrl` for full tutorials
- Extend the `EasterEgg` type (e.g. `videoUrl`, `prerequisites`)

## Routes

- `/` — List all games
- `/game/[gameId]` — List maps for that game
- `/game/[gameId]/[mapId]` — Map page: main EE + side EEs with steps/tutorials
