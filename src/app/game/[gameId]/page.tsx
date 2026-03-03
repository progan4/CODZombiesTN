import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGameAsync } from "@/data/easterEggs";
import bo4Cover from "../../photos/BO4.jpg";
import bo6Cover from "../../photos/BO6.png";
import dereisentext from "../../photos/dereisentext.png";
import znsText from "../../photos/ZNStext.png";
import gkText from "../../photos/GKText.png";
import revText from "../../photos/RevText.png";
import soeText from "../../photos/SoEText.png";
import theGiantText from "../../photos/TheGiantText.png";
import vodText from "../../photos/VODText.png";
import classifiedText from "../../photos/classifiedtext.png";
import botdText from "../../photos/BOTDText.png";
import ixText from "../../photos/IXText.png";
import ancientEvilText from "../../photos/AncientEvilText.png";
import alphaOmegaText from "../../photos/AlphaOmegaText.png";
import dotnText from "../../photos/DOTNText.png";
import tdtText from "../../photos/TDTNewText.png";
import exoDescentText from "../../photos/ExoDescentText.png";
import exoInfectionText from "../../photos/ExoInfectionText.png";
import exoCarrierText from "../../photos/ExoCarrierNewText.png";
import aotrtText from "../../photos/AOTRTText.png";
import zisText from "../../photos/ZISText.png";
import ssText from "../../photos/SSText.png";
import ritrText from "../../photos/RITRText.png";
import tbfbText from "../../photos/TBFBNewText.png";
import originsText from "../../photos/OriginsText.png";
import buriedText from "../../photos/BuriedText.png";
import tranzitText from "../../photos/TranzitText.png";
import motdText from "../../photos/MOTDText.png";
import dieRiseText from "../../photos/DieRiseText.png";
import dmText from "../../photos/DMText.webp";
import forsakenText from "../../photos/forsakentext.png";
import fbzText from "../../photos/FBZText.png";
import mdtText from "../../photos/MDTText.png";
import lfText from "../../photos/LFText.png";
import cdmText from "../../photos/CDMText.png";
import cdmBackground from "../../photos/CDMBackground.webp";
import svBackground from "../../photos/SVBackground.webp";
import terraMaledictaImage from "../../photos/TMBG.jpg";
import shiNoNumaVanguardImage from "../../photos/SNNVBG.jpg";
import archonImage from "../../photos/ArchonBG.webp";
import derAnfangImage from "../../photos/DerAnfangBG.jpeg";
import ascMap from "../../photos/AscMap.webp";
import ascbo3BG from "../../photos/Ascbo3BG.webp";
import wawNewBackground from "../../photos/WawNewBackground.jpg";
import bo1Background from "../../photos/BO1Background.jpg";
import bo3Background from "../../photos/BO3Background.webp";
import awBackground from "../../photos/AWBackground.jpg";
import ww2Background from "../../photos/WW2Background.jpg";
import bo6Background from "../../photos/BO6Background.jpg";
import vanguardBackground from "../../photos/VanguardBG.jpg";
import bo7Background from "../../photos/Bo7BG.jpg";
import terminusText from "../../photos/TerminusText.png";
import theTombText from "../../photos/TheTombText.png";
import svText from "../../photos/SVText.png";
import reckoningText from "../../photos/ReckoningText.png";
import shiNoNumaVanguardLogo from "../../photos/SNNLogo-removebg-preview.png";
import archonLogo from "../../photos/ArchonLogo-removebg-preview.png";
import terraMaledictaLogo from "../../photos/TMMapLogo-removebg-preview.png";
import derAnfangLogo from "../../photos/DerAnfangLogo.webp";
import astraMalorumImage from "../../photos/AMBG.webp";
import ashesOfTheDamnedImage from "../../photos/AOTDBG.webp";
import ashesOfTheDamnedLogo from "../../photos/AOTDLogo.png";
import astraMalorumLogo from "../../photos/AMLogo.png";
import paradoxJunctionImage from "../../photos/PJBG.jpg";
import paradoxJunctionLogo from "../../photos/Bo7PJLogo.png";

const mapTextBoxSizes: Record<string, string> = {
  "voyage-of-despair": "h-32 md:h-40",
  classified: "h-24 md:h-28",
  ix: "h-28 md:h-32",
  "ancient-evil": "h-24 md:h-28",
  "alpha-omega": "h-32 md:h-40",
  "dead-of-the-night": "h-32 md:h-40",
  "tag-der-toten": "h-24 md:h-28",
  "blood-of-the-dead": "h-32 md:h-40",
  "shadows-of-evil": "h-28 md:h-32",
  "der-eisendrache": "h-36 md:h-40",
  "zetsubou-no-shima": "h-32 md:h-36",
  "gorod-krovi": "h-20 md:h-24",
  revelations: "h-20 md:h-24",
  "the-giant": "h-20 md:h-24",
  descent: "h-14 md:h-16",
  infection: "h-14 md:h-16",
  carrier: "h-14 md:h-16",
  "attack-of-the-radioactive-thing": "h-24 md:h-28",
  "zombies-in-spaceland": "h-24 md:h-28",
  "shaolin-shuffle": "h-32 md:h-40",
  "rave-in-the-redwoods": "h-32 md:h-40",
  "the-beast-from-beyond": "h-28 md:h-36",
  origins: "h-28 md:h-32",
  buried: "h-12 md:h-16",
  tranzit: "h-16 md:h-20",
  "mob-of-the-dead": "h-12 md:h-16",
  "die-rise": "h-24 md:h-28",
  "die-maschine": "h-28 md:h-36",
  "firebase-z": "h-24 md:h-28",
  "mauer-der-toten": "h-36 md:h-44",
  "liberty-falls": "h-16 md:h-20",
  "citadelle-des-morts": "h-32 md:h-40 w-64 md:w-80",
  terminus: "h-24 md:h-28",
  "the-tomb": "h-32 md:h-40 w-52 md:w-64",
  "shattered-veil": "h-32 md:h-40 w-64 md:w-80",
  reckoning: "h-28 md:h-32",
  forsaken: "h-28 md:h-32",
  "ashes-of-the-damned": "h-40 md:h-48 w-40 md:w-56",
  "astra-malorum": "h-auto w-auto",
  "shi-no-numa-vanguard": "h-32 md:h-36 w-72 md:w-96",
  "the-archon": "h-32 md:h-40 w-64 md:w-80",
  "terra-maledicta": "h-32 md:h-36 w-72 md:w-96",
  "der-anfang": "h-28 md:h-32 w-72 md:w-96",
  "paradox-junction": "h-40 md:h-48 w-40 md:w-56",
};

const CHRONICLES_MAP_IDS = new Set([
  "nacht-der-untoten-chronicles",
  "verruckt-chronicles",
  "shi-no-numa-chronicles",
  "kino-der-toten-chronicles",
  "ascension-chronicles",
  "shangri-la-chronicles",
  "moon-chronicles",
  "origins-chronicles",
]);

function getGameTitleGlow(gameId: string) {
  switch (gameId) {
    case "waw":
      return "drop-shadow-[0_0_12px_rgba(96,165,250,0.35)]"; // blue-400
    case "bo1":
      return "drop-shadow-[0_0_12px_rgba(255,255,255,0.28)]"; // white
    case "bo2":
    case "bo3":
    case "bo4":
    case "bo6":
    case "bo7":
      return "drop-shadow-[0_0_12px_rgba(251,146,60,0.35)]"; // orange-400
    case "infinite-warfare":
      return "drop-shadow-[0_0_12px_rgba(250,204,21,0.35)]"; // yellow-400
    case "cold-war":
      return "drop-shadow-[0_0_12px_rgba(255,255,255,0.22)]"; // subtle white
    case "vanguard":
      return "drop-shadow-[0_0_12px_rgba(248,113,113,0.35)]"; // red-400
    case "wwii":
      return "drop-shadow-[0_0_12px_rgba(201,162,39,0.28)]"; // zombie-accent-ish gold
    default:
      return "drop-shadow-[0_0_12px_rgba(201,162,39,0.22)]";
  }
}

function getMapImageUrl(map: { id?: string; name: string; image?: string }) {
  if (map.id === "ascension-chronicles") {
    return ascbo3BG;
  }
  return (
    map.image ||
    `https://placehold.co/600x200/161a18/c9a227?text=${encodeURIComponent(map.name)}`
  );
}

function abbreviateCallOfDuty(name: string) {
  return name.replace("Call of Duty", "COD");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gameId: string }>;
}): Promise<Metadata> {
  const { gameId } = await params;
  const game = await getGameAsync(gameId);
  return {
    title: game ? abbreviateCallOfDuty(game.name) : "Game",
  };
}

export default async function GamePage({
  params,
}: {
  params: Promise<{ gameId: string }>;
}) {
  const { gameId } = await params;
  const game = await getGameAsync(gameId);
  if (!game) notFound();

  return (
    <div
      className={
        game.id === "waw" ||
        game.id === "bo1" ||
        game.id === "bo2" ||
        game.id === "bo3" ||
        game.id === "bo4" ||
        game.id === "bo6" ||
        game.id === "advanced-warfare" ||
        game.id === "infinite-warfare" ||
        game.id === "cold-war" ||
        game.id === "vanguard" ||
        game.id === "wwii"
          ? "relative min-h-screen"
          : ""
      }
    >
      {game.id === "waw" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={wawNewBackground}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-zombie-dark/75"
              aria-hidden
            />
          </div>
        </>
      )}
      {game.id === "bo1" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={bo1Background}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-zombie-dark/75"
              aria-hidden
            />
          </div>
        </>
      )}
      {game.id === "bo2" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src="/BO2Background.avif"
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-zombie-dark/75"
              aria-hidden
            />
          </div>
        </>
      )}
      {game.id === "infinite-warfare" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src="/IWBackground.avif"
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "bo3" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={bo3Background}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-zombie-dark/75"
              aria-hidden
            />
          </div>
        </>
      )}
      {game.id === "bo4" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src="/BO4NewBackground.avif"
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "bo6" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={bo6Background}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "advanced-warfare" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={awBackground}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div
              className="absolute inset-0 bg-zombie-dark/75"
              aria-hidden
            />
          </div>
        </>
      )}
      {game.id === "wwii" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={ww2Background}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "cold-war" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src="/BOCWBackground.avif"
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "vanguard" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={vanguardBackground}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      {game.id === "bo7" && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={bo7Background}
              alt=""
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      <div
        className={`relative z-10 space-y-8 ${game.id === "bo1" ? "font-escom-bold" : ""}`}
      >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="/"
            className={`uppercase tracking-wider text-zombie-mute ${
              game.id === "waw"
                ? "hover:text-blue-400"
                : game.id === "bo1"
                  ? "hover:text-white"
                  : game.id === "bo2" || game.id === "bo3" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                    ? "hover:text-orange-400"
                    : game.id === "infinite-warfare"
                      ? "hover:text-yellow-400"
                      : game.id === "cold-war"
                        ? "hover:text-white"
                        : game.id === "vanguard"
                          ? "hover:text-red-400"
                          : "hover:text-zombie-accent"
            } ${game.id === "bo1" ? "text-base" : "text-sm"}`}
          >
            ← All games
          </Link>
          <h1
            className={`mt-2 font-display tracking-widest ${getGameTitleGlow(game.id)} ${
              game.id === "bo1"
                ? "text-5xl md:text-6xl text-white"
                : game.id === "waw"
                  ? "text-4xl md:text-5xl text-blue-400"
                  : game.id === "bo2" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                    ? "text-4xl md:text-5xl text-orange-400"
                    : game.id === "bo3"
                      ? "text-4xl md:text-5xl text-orange-400"
                      : game.id === "wwii"
                        ? "text-4xl md:text-5xl text-zombie-accent"
                        : game.id === "infinite-warfare"
                          ? "text-4xl md:text-5xl text-yellow-400"
                          : game.id === "cold-war"
                            ? "text-4xl md:text-5xl text-white"
                            : game.id === "vanguard"
                              ? "text-4xl md:text-5xl text-red-400"
                              : "text-4xl md:text-5xl text-zombie-accent"
            }`}
          >
            {game.name}
          </h1>
          <p
            className={`mt-1 ${game.id === "bo1" ? "text-base text-zombie-mute" : game.id === "wwii" || game.id === "bo3" ? "text-sm text-white" : "text-sm text-zombie-mute"}`}
          >
            {game.year} · {game.developer}
          </p>
        </div>
        {(game.coverImage || game.id === "bo4" || game.id === "bo6") && (
          <div className="hidden h-24 w-[72px] shrink-0 overflow-hidden rounded border border-zombie-border sm:block">
            <Image
              src={game.id === "bo4" ? bo4Cover : game.id === "bo6" ? bo6Cover : game.coverImage!}
              alt=""
              width={72}
              height={96}
              className="h-full w-full object-cover"
            />
          </div>
        )}
      </div>

      <section>
        <h2
          className={`mb-4 font-body font-semibold uppercase tracking-wider ${
            game.id === "bo1"
              ? "text-2xl text-gray-300"
              : game.id === "waw"
                ? "text-xl text-blue-400"
                : game.id === "bo2" || game.id === "bo3" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                  ? "text-xl text-orange-400"
                  : game.id === "advanced-warfare" || game.id === "wwii"
                    ? "text-xl text-zombie-accent"
                    : game.id === "infinite-warfare"
                      ? "text-xl text-yellow-400"
                      : game.id === "cold-war"
                      ? "text-xl text-white"
                      : game.id === "vanguard"
                        ? "text-xl text-red-400"
                        : "text-xl text-gray-300"
          }`}
        >
          Maps
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {game.maps.map((map) => (
            <li key={map.id}>
              <Link
                href={game.id === "waw" || game.id === "bo1" ? `/game/${gameId}/${map.id}` : "#"}
                className={`group relative block aspect-video w-full overflow-hidden rounded-xl border-2 border-zombie-border bg-zombie-dark transition ${
                  game.id === "waw"
                    ? "hover:border-blue-400/60"
                    : game.id === "bo1"
                      ? "hover:border-white/60"
                      : game.id === "bo2" || game.id === "bo3" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                        ? "hover:border-orange-400/60"
                        : game.id === "infinite-warfare"
                          ? "hover:border-yellow-400/60"
                          : game.id === "cold-war"
                            ? "hover:border-white/60"
                            : game.id === "vanguard"
                              ? "hover:border-red-500/60"
                              : "hover:border-zombie-accent/60"
                }`}
              >
                <Image
                  src={
                    map.id === "citadelle-des-morts"
                      ? cdmBackground
                      : map.id === "shattered-veil"
                        ? svBackground
                        : map.id === "ashes-of-the-damned"
                          ? ashesOfTheDamnedImage
                          : map.id === "terra-maledicta"
                            ? terraMaledictaImage
                            : map.id === "paradox-junction"
                              ? paradoxJunctionImage
                          : map.id === "shi-no-numa-vanguard"
                            ? shiNoNumaVanguardImage
                            : map.id === "the-archon"
                              ? archonImage
                              : map.id === "der-anfang"
                                ? derAnfangImage
                                : map.id === "astra-malorum"
                                  ? astraMalorumImage
                                  : getMapImageUrl(map)
                  }
                  alt=""
                  fill
                  className="object-cover transition duration-300 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  {map.id === "voyage-of-despair" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={vodText}
                        alt="Voyage of Despair"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "ix" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={ixText}
                        alt="IX"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "ancient-evil" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={ancientEvilText}
                        alt="Ancient Evil"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "alpha-omega" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={alphaOmegaText}
                        alt="Alpha Omega"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "classified" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={classifiedText}
                        alt="Classified"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "dead-of-the-night" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={dotnText}
                        alt="Dead of the Night"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "tag-der-toten" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-0 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={tdtText}
                        alt="Tag der Toten"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "descent" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-px backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={exoDescentText}
                        alt="Descent"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "infection" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-px backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={exoInfectionText}
                        alt="Infection"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "carrier" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-px backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={exoCarrierText}
                        alt="Carrier"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "blood-of-the-dead" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center px-2 py-1 ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={botdText}
                        alt="Blood of the Dead"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "shadows-of-evil" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={soeText}
                        alt="Shadows of Evil"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "der-eisendrache" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={dereisentext}
                        alt="Der Eisendrache"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "zetsubou-no-shima" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={znsText}
                        alt="Zetsubou no Shima"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "gorod-krovi" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={gkText}
                        alt="Gorod Krovi"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "revelations" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={revText}
                        alt="Revelations"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "the-giant" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={theGiantText}
                        alt="The Giant"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "attack-of-the-radioactive-thing" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={aotrtText}
                        alt="Attack of the Radioactive Thing"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "zombies-in-spaceland" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={zisText}
                        alt="Zombies in Spaceland"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "shaolin-shuffle" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={ssText}
                        alt="Shaolin Shuffle"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "rave-in-the-redwoods" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={ritrText}
                        alt="Rave in the Redwoods"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "the-beast-from-beyond" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center px-2 py-1 ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={tbfbText}
                        alt="The Beast from Beyond"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "die-rise" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={dieRiseText}
                        alt="Die Rise"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "mob-of-the-dead" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={motdText}
                        alt="Mob of the Dead"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "tranzit" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={tranzitText}
                        alt="Tranzit"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "buried" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={buriedText}
                        alt="Buried"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "origins" ? (
                    <span
                      className={`relative flex max-w-[90%] items-center justify-center rounded-xl bg-black/40 px-2 py-1 backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={originsText}
                        alt="Origins"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "firebase-z" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={fbzText}
                        alt="Firebase Z"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "die-maschine" ? (
                    <span
                      className={`flex w-72 items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm md:w-80 ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={dmText}
                        alt="Die Maschine"
                        className="max-h-[70%] h-auto w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "mauer-der-toten" ? (
                    <span
                      className={`flex max-w-56 items-center justify-center rounded-xl bg-black/40 object-contain px-2 py-2 backdrop-blur-sm md:max-w-64 md:px-3 md:py-3 ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={mdtText}
                        alt="Mauer der Toten"
                        className="h-full w-auto max-h-full object-contain p-0"
                      />
                    </span>
                  ) : map.id === "liberty-falls" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={lfText}
                        alt="Liberty Falls"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "citadelle-des-morts" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={cdmText}
                        alt="Citadelle des Morts"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "terminus" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/85 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={terminusText}
                        alt="Terminus"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "the-tomb" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={theTombText}
                        alt="The Tomb"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "shattered-veil" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={svText}
                        alt="Shattered Veil"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "reckoning" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={reckoningText}
                        alt="Reckoning"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "forsaken" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={forsakenText}
                        alt="Forsaken"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "ashes-of-the-damned" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={ashesOfTheDamnedLogo}
                        alt="Ashes of the Damned"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "astra-malorum" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={astraMalorumLogo}
                        alt="Astra Malorum"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "paradox-junction" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={paradoxJunctionLogo}
                        alt="Paradox Junction"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "terra-maledicta" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={terraMaledictaLogo}
                        alt="Terra Maledicta"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "shi-no-numa-vanguard" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={shiNoNumaVanguardLogo}
                        alt="Shi No Numa (Vanguard)"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "the-archon" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"}`}
                    >
                      <Image
                        src={archonLogo}
                        alt="The Archon"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "der-anfang" ? (
                    <span
                      className={`flex items-center justify-center rounded-xl bg-black/40 object-contain backdrop-blur-sm ${
                        mapTextBoxSizes[map.id] ?? "h-14 w-64 md:h-16 md:w-72"
                      }`}
                    >
                      <Image
                        src={derAnfangLogo}
                        alt="Der Anfang"
                        className="h-full w-auto object-contain p-0"
                      />
                    </span>
                  ) : map.id === "outbreak-aw" ? (
                    <span className="rounded-xl bg-black/40 px-8 py-4 backdrop-blur-sm">
                      <span
                        className="inline-block text-center font-display text-4xl leading-tight tracking-wider md:text-5xl"
                        style={{ transform: "scaleX(1.12)" }}
                      >
                        <span className="text-red-500 group-hover:text-red-400">Exo Zombies</span>
                        <span className="text-gray-200 group-hover:text-zombie-accent">&nbsp;&nbsp;Outbreak</span>
                      </span>
                    </span>
                  ) : map.id === "nuketown" ? (
                    <span
                      className="rounded-lg bg-black/40 px-3 py-1.5 text-5xl font-bold text-white backdrop-blur-sm group-hover:text-gray-200 md:text-6xl font-display"
                    >
                      {map.name}
                    </span>
                  ) : (
                    <span
                      className={`rounded-xl font-medium backdrop-blur-sm ${
                        map.id === "five" ? "bg-black/65" : "bg-black/40"
                      } ${
                        game.id === "waw"
                          ? "px-5 py-3 text-3xl md:text-4xl text-gray-200 group-hover:text-blue-400"
                          : game.id === "bo3" && map.id === "nacht-der-untoten-chronicles"
                            ? "inline-block max-w-[55%] px-0.5 py-px text-center text-4xl font-display text-white group-hover:text-orange-400 md:text-5xl"
                            : game.id === "bo3" && CHRONICLES_MAP_IDS.has(map.id)
                              ? "inline-block max-w-[85%] px-2 py-1 text-center text-4xl font-display text-white group-hover:text-orange-400 md:text-5xl"
                              : game.id === "bo3"
                                ? "w-full max-w-[90%] px-3 py-2 text-center text-2xl font-display text-white group-hover:text-orange-400 md:text-3xl"
                                : game.id === "bo1"
                                  ? "px-3 py-2 text-5xl md:text-6xl font-display text-white group-hover:text-white"
                                  : game.id === "bo2" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                                    ? "px-3 py-2 text-5xl md:text-6xl font-display text-orange-400 group-hover:text-orange-300"
                                    : game.id === "wwii"
                                      ? "px-3 py-2 text-5xl md:text-6xl font-display text-white group-hover:text-zombie-accent"
                                      : game.id === "infinite-warfare"
                                        ? "px-3 py-2 text-5xl md:text-6xl font-display text-yellow-400 group-hover:text-yellow-300"
                                        : game.id === "cold-war"
                                      ? "px-3 py-2 text-5xl md:text-6xl font-display text-white group-hover:text-gray-200"
                                      : game.id === "vanguard"
                                        ? "px-3 py-2 text-5xl md:text-6xl font-display text-red-400 group-hover:text-red-300"
                                        : "px-5 py-3 text-2xl md:text-3xl text-red-500 group-hover:text-red-400"
                      }`}
                      style={
                        game.id === "waw"
                          ? { fontFamily: "Optima, system-ui, sans-serif" }
                          : undefined
                      }
                    >
                      {map.id === "nacht-der-untoten-chronicles" ? (
                        <>
                          <span className="block leading-tight whitespace-nowrap">Nacht der Untoten</span>
                          <span className="block leading-tight">(Chronicles)</span>
                        </>
                      ) : (
                        map.name
                      )}
                    </span>
                  )}
                </div>
                <span
                  className={`absolute bottom-3 right-3 rounded-xl bg-black/40 px-3 py-2 opacity-90 backdrop-blur-sm transition group-hover:opacity-100 ${
                    game.id === "waw"
                      ? "text-blue-400"
                      : game.id === "bo1"
                        ? "text-white"
                        : game.id === "bo2" || game.id === "bo3" || game.id === "bo4" || game.id === "bo6" || game.id === "bo7"
                          ? "text-orange-400"
                          : game.id === "infinite-warfare"
                            ? "text-yellow-400"
                            : game.id === "cold-war"
                              ? "text-white"
                              : game.id === "vanguard"
                                ? "text-red-400"
                                : "text-zombie-accent"
                  }`}
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      </div>
    </div>
  );
}
