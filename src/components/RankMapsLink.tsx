"use client";

import { usePathname } from "next/navigation";

function rankLinkColorClass(pathname: string): string {
  if (!pathname.startsWith("/game/")) return "text-white/90 hover:text-white";

  // Special-case Verrückt: always white.
  if (pathname === "/game/waw/verruckt" || pathname.startsWith("/game/waw/verruckt/")) {
    return "text-white hover:text-gray-200";
  }
  // Special-case Shi No Numa: bright green.
  if (pathname === "/game/waw/shi-no-numa" || pathname.startsWith("/game/waw/shi-no-numa/")) {
    return "text-emerald-400 hover:text-emerald-300";
  }
  // Special-case Kino/Ascension: bright red.
  if (pathname === "/game/bo1/kino-der-toten" || pathname.startsWith("/game/bo1/kino-der-toten/")) {
    return "text-red-400 hover:text-red-300";
  }
  if (pathname === "/game/bo1/ascension" || pathname.startsWith("/game/bo1/ascension/")) {
    return "text-red-400 hover:text-red-300";
  }
  // Special-case Shangri-La: bright green.
  if (pathname === "/game/bo1/shangri-la" || pathname.startsWith("/game/bo1/shangri-la/")) {
    return "text-emerald-400 hover:text-emerald-300";
  }
  // Special-case Five: white.
  if (pathname === "/game/bo1/five" || pathname.startsWith("/game/bo1/five/")) {
    return "text-white hover:text-gray-200";
  }
  // Special-case Call of the Dead: blue.
  if (pathname === "/game/bo1/call-of-the-dead" || pathname.startsWith("/game/bo1/call-of-the-dead/")) {
    return "text-blue-400 hover:text-blue-300";
  }

  const gameId = pathname.split("/")[2] ?? "";
  switch (gameId) {
    case "waw":
      return "text-blue-400 hover:text-blue-300";
    case "bo1":
      return "text-white hover:text-gray-200";
    case "bo2":
    case "bo3":
    case "bo4":
    case "bo6":
    case "bo7":
      return "text-orange-400 hover:text-orange-300";
    case "infinite-warfare":
      return "text-yellow-400 hover:text-yellow-300";
    case "vanguard":
      return "text-red-400 hover:text-red-300";
    case "cold-war":
      return "text-white hover:text-gray-200";
    case "wwii":
    case "advanced-warfare":
    default:
      return "text-zombie-accent hover:text-zombie-perk";
  }
}

export function RankMapsLink() {
  const pathname = usePathname();
  const color = rankLinkColorClass(pathname);

  return (
    <a
      href="https://tiermaker.com/create/call-of-duty-zombies-maps-treyarch-only-362614"
      target="_blank"
      rel="noreferrer"
      className={`w-fit font-semibold underline underline-offset-4 transition ${color}`}
    >
      Rank your favorite maps →
    </a>
  );
}

