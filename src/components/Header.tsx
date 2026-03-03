"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useEffect, useState } from "react";
import { games } from "@/data/easterEggs";

type MapTheme = "blue" | "white" | "green" | "red";

function mapThemeFromPathname(pathname: string): MapTheme | null {
  if (!pathname.startsWith("/game/")) return null;
  const parts = pathname.split("/").filter(Boolean);
  const gameId = parts[1] ?? "";
  const mapId = parts[2] ?? "";

  if (gameId === "waw" && mapId === "nacht-der-untoten") return "blue";
  if (gameId === "waw" && mapId === "der-riese") return "blue";
  if (gameId === "waw" && mapId === "verruckt") return "white";
  if (gameId === "waw" && mapId === "shi-no-numa") return "green";
  if (gameId === "bo1" && (mapId === "kino-der-toten" || mapId === "ascension")) return "red";
  if (gameId === "bo1" && mapId === "shangri-la") return "green";
  if (gameId === "bo1" && mapId === "five") return "white";
  if (gameId === "bo1" && mapId === "call-of-the-dead") return "blue";
  if (gameId === "bo1" && mapId === "moon") return "white";
  return null;
}

function navOverrideClass(theme: MapTheme): string {
  switch (theme) {
    case "blue":
      return "font-display text-2xl tracking-[0.2em] text-blue-400 hover:text-blue-300 drop-shadow-[0_0_8px_rgba(96,165,250,0.6)] transition md:text-3xl";
    case "white":
      return "font-display text-2xl tracking-[0.2em] text-white hover:text-gray-200 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)] transition md:text-3xl";
    case "green":
      return "font-display text-2xl tracking-[0.2em] text-emerald-400 hover:text-emerald-300 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)] transition md:text-3xl";
    case "red":
      return "font-display text-2xl tracking-[0.2em] text-red-400 hover:text-red-300 drop-shadow-[0_0_8px_rgba(248,113,113,0.6)] transition md:text-3xl";
  }
}

const linkStyles = (
  isWaw: boolean,
  isBo2: boolean,
  isBo3: boolean,
  isBo4: boolean,
  isIw: boolean,
  isColdWar: boolean,
  isVanguard: boolean,
  isHomeOrBo1: boolean
) =>
  `font-display text-2xl tracking-[0.2em] transition md:text-3xl ${
    isWaw
      ? "text-blue-400 hover:text-blue-300 drop-shadow-[0_0_8px_rgba(96,165,250,0.6)]"
      : isBo2 || isBo3 || isBo4
        ? "text-orange-400 hover:text-orange-300 drop-shadow-[0_0_8px_rgba(251,146,60,0.6)]"
        : isIw
          ? "text-yellow-400 hover:text-yellow-300 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]"
          : isVanguard
            ? "text-red-400 hover:text-red-300 drop-shadow-[0_0_8px_rgba(248,113,113,0.6)]"
            : isColdWar || isHomeOrBo1
              ? "text-white hover:text-gray-200 drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]"
              : "text-zombie-accent hover:text-zombie-perk drop-shadow-[0_0_8px_rgba(201,162,39,0.6)]"
  }`;

function dropdownHoverClass(gameId: string): string {
  switch (gameId) {
    case "waw":
      return "hover:text-blue-400";
    case "bo1":
      return "hover:text-white";
    case "bo2":
    case "bo3":
    case "bo4":
    case "bo6":
    case "bo7":
      return "hover:text-orange-400";
    case "wwii":
      return "hover:text-zombie-accent";
    case "advanced-warfare":
      return "hover:text-zombie-accent";
    case "cold-war":
      return "hover:text-white";
    case "infinite-warfare":
      return "hover:text-yellow-400";
    case "vanguard":
      return "hover:text-red-400";
    default:
      return "hover:text-zombie-accent";
  }
}

export function Header() {
  const pathname = usePathname();
  const mapTheme = mapThemeFromPathname(pathname);
  const isWawPage =
    (pathname === "/game/waw" || pathname.startsWith("/game/waw/")) &&
    mapTheme !== "white" &&
    mapTheme !== "green";
  const isHomePage = pathname === "/";
  const isBo1Page = pathname === "/game/bo1";
  const isBo2Page = pathname === "/game/bo2";
  const isBo3Page = pathname === "/game/bo3";
  const isBo4Page = pathname === "/game/bo4";
  const isBo6Page = pathname === "/game/bo6";
  const isBo7Page = pathname === "/game/bo7";
  const isVanguardPage = pathname === "/game/vanguard";
  const isColdWarPage = pathname === "/game/cold-war";
  const isIwPage = pathname === "/game/infinite-warfare";
  const isWwiiPage = pathname === "/game/wwii";
  const isAwPage = pathname === "/game/advanced-warfare";
  const [gamesOpen, setGamesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setGamesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isHomeOrBo1 = isHomePage || isBo1Page;

  return (
    <header className="relative z-20 border-b-2 border-zombie-border bg-zombie-panel/95 backdrop-blur-sm">
      <div className="relative mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link
          href="/"
          className={
            mapTheme
              ? navOverrideClass(mapTheme)
              : linkStyles(
                  isWawPage,
                  isBo2Page || isBo6Page || isBo7Page,
                  isBo3Page,
                  isBo4Page,
                  isIwPage,
                  isColdWarPage,
                  isVanguardPage,
                  isHomeOrBo1
                )
          }
        >
          Home
        </Link>
        <Link
          href="/"
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-label="Zombies home"
        >
          <Image
            src={require("../app/photos/CodZombiesLogo.png")}
            alt="Call of Duty Zombies"
            className="h-10 w-auto drop-shadow-[0_0_12px_rgba(0,0,0,0.9)]"
            priority
          />
        </Link>
        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setGamesOpen((o) => !o)}
            className={
              mapTheme
                ? navOverrideClass(mapTheme)
                : linkStyles(
                    isWawPage,
                    isBo2Page || isBo6Page || isBo7Page,
                    isBo3Page,
                    isBo4Page,
                    isIwPage,
                    isColdWarPage,
                    isVanguardPage,
                    isHomeOrBo1
                  )
            }
            aria-expanded={gamesOpen}
            aria-haspopup="true"
          >
            Games
          </button>
          {gamesOpen && (
            <div className="absolute left-1/2 top-full z-30 mt-1 min-w-[180px] -translate-x-1/2 rounded border-2 border-zombie-border bg-zombie-panel py-1 shadow-lg">
              {games.map((game) => {
                const colonIndex = game.name.indexOf(": ");
                const firstLine = colonIndex >= 0 ? game.name.slice(0, colonIndex + 1) : game.name;
                const secondLine = colonIndex >= 0 ? game.name.slice(colonIndex + 2) : null;
                return (
                  <Link
                    key={game.id}
                    href={`/game/${game.id}`}
                    onClick={() => setGamesOpen(false)}
                    className={`block px-2 py-2 text-center text-sm text-zombie-mute transition hover:bg-zombie-border ${dropdownHoverClass(game.id)}`}
                  >
                    <span className="block leading-tight">{firstLine}</span>
                    {secondLine != null && (
                      <span className="block leading-tight">{secondLine}</span>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
      <div
        className={`h-0.5 bg-gradient-to-r from-transparent to-transparent ${
          mapTheme === "blue"
            ? "via-blue-400/60"
            : mapTheme === "white"
            ? "via-white/60"
            : mapTheme === "green"
              ? "via-emerald-400/60"
          : mapTheme === "red"
            ? "via-red-400/60"
              : isWawPage
                ? "via-blue-400"
                : isBo2Page || isBo3Page || isBo4Page || isBo6Page || isBo7Page
                  ? "via-orange-400/60"
                  : isIwPage
                    ? "via-yellow-400/60"
                    : isVanguardPage
                      ? "via-red-500/60"
                      : isAwPage || isWwiiPage
                        ? "via-zombie-accent/60"
                        : "via-white/60"
        }`}
        aria-hidden
      />
    </header>
  );
}
