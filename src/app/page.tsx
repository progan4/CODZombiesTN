import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { games } from "@/data/easterEggs";
import bo4Cover from "./photos/BO4.jpg";
import bo6Cover from "./photos/BO6.png";
import primisBackground from "./photos/PrimisBackground.jpg";

export const metadata: Metadata = {
  title: "Home | COD Zombies EE Guides & Tutorials",
};

function getGameCoverUrl(game: (typeof games)[0]) {
  if (game.id === "bo4") return bo4Cover;
  if (game.id === "bo6") return bo6Cover;
  return (
    game.coverImage ||
    `https://placehold.co/400x560/1a1d1a/c9a227?text=${encodeURIComponent(game.shortName)}`
  );
}

export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0">
        <Image
          src={primisBackground}
          alt=""
          fill
          className="object-cover object-top opacity-50"
          sizes="100vw"
          priority
        />
        <div
          className="absolute inset-0 bg-zombie-dark/65"
          aria-hidden
        />
      </div>
      <div className="relative z-10 space-y-10">
      <section className="text-center">
        <h1 className="font-display text-4xl tracking-widest text-white drop-shadow-[0_0_12px_rgba(255,255,255,0.3)] md:text-6xl">
          EASTER EGGS
        </h1>
        <div className="mx-auto mt-3 w-fit">
          <p className="max-w-2xl text-sm uppercase tracking-wider text-zombie-mute">
            Pick a game, then a map. Main quest + side eggs with full tutorials.
          </p>
          <div className="mt-2 h-px w-full bg-white" aria-hidden />
        </div>
      </section>

      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {games.map((game) => {
          const isInDevelopment = game.id !== "waw" && game.id !== "bo1";

          return (
          <li key={game.id}>
            <Link
              href={`/game/${game.id}`}
              className="group block overflow-hidden rounded border-2 border-zombie-border bg-zombie-panel shadow-lg transition hover:border-white/70 hover:shadow-[0_0_24px_rgba(255,255,255,0.15)]"
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-zombie-dark">
                <Image
                  src={getGameCoverUrl(game)}
                  alt={`${game.name} cover`}
                  fill
                  className={`object-cover transition duration-300 group-hover:scale-105 ${game.id === "advanced-warfare" ? "object-[center_58%]" : ""}`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                {isInDevelopment && (
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center pt-32 p-4">
                    <span className="rounded-md border border-amber-300/60 bg-black/75 px-3 py-2 text-center text-sm font-semibold tracking-wide text-amber-200 shadow-[0_0_18px_rgba(251,191,36,0.25)]">
                      Still in Development
                    </span>
                  </div>
                )}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span
                    className={`inline-block rounded-lg bg-black/80 px-3 py-1.5 text-white whitespace-nowrap ${
                      game.id === "infinite-warfare" ? "text-[10px]" : "text-xs"
                    }`}
                  >
                    {game.maps.length} map{game.maps.length !== 1 ? "s" : ""} · {game.year} · {game.developer}
                  </span>
                </div>
              </div>
            </Link>
          </li>
        )})}
      </ul>
      </div>
    </div>
  );
}
