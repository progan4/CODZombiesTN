import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGameAsync, getMapAsync } from "@/data/easterEggs";
import type { EasterEgg } from "@/data/easterEggs";
import derRieseMap from "../../../photos/DerRieseNewMap.png";
import shiNoNumaMap from "../../../photos/SNNMap.webp";
import dmMap from "../../../photos/DMMap.webp";
import verrucktMap from "../../../photos/VerrucktMap.jpg";
import kinoMap from "../../../photos/KinoMap.webp";
import ascMap from "../../../photos/AscMap.webp";
import cotdMap from "../../../photos/COTDMap.jpg";
import moonMap from "../../../photos/MoonMap.jpg";
import ascbo3BG from "../../../photos/Ascbo3BG.webp";
import nachtWaWEE from "../../../photos/NachtWaWEE.jpg";
import verrucktChairEE from "../../../photos/VerrucktChairEE.webp";
import verrucktMusicEE from "../../../photos/VerrucktMusicEE.webp";
import shinoMusicalEE from "../../../photos/SNNMusical.jpg";
import shinoPeterEE from "../../../photos/PMccain.webp";
import fiveMusicImage from "../../../EESteps/FiveNewMusicEE.png";
import ascMusicEE1 from "../../../EESteps/AscMusicEE1.jpg";
import ascMusicEE2 from "../../../EESteps/AscMusicEE2.jpg";
import ascMusicEE3 from "../../../EESteps/AscMusicEE3.jpg";
import cotdMusic1 from "../../../EESteps/COTDMusic1.jpg";
import cotdMusic2 from "../../../EESteps/COTDMusic2.jpg";
import cotdMusic3 from "../../../EESteps/COTDMusic3.jpg";
import cdmBackground from "../../../photos/CDMBackground.webp";
import svBackground from "../../../photos/SVBackground.webp";
import nachtBackground from "../../../photos/NachtBG.jpg";
import verrucktBackground from "../../../photos/VerrucktBG.webp";
import derRieseBackground from "../../../photos/DerRieseBG.webp";
import shinoBackground from "../../../photos/SNNBG.webp";
import kinoBackground from "../../../photos/KinoBG.webp";
import fiveBackground from "../../../photos/FiveBG.webp";
import ascensionBackground from "../../../photos/AscensionBG.webp";
import ascensionChroniclesBackground from "../../../photos/Ascbo3BG.webp";
import shangBackground from "../../../photos/SLBG.webp";
import callOfTheDeadBackground from "../../../photos/COTDBG.jpg";
import moonBackground from "../../../photos/MoonBG.webp";
import hackerImg from "../../../photos/hackerimg.webp";
import shangMap from "../../../photos/SLMap.webp";
import ExpandableImage from "@/components/ExpandableImage";
import loadMainEeStepRenderer from "@/components/easterEggSteps/main/loadMainEeStepRenderer";

const MAPS_WITH_INLINE_MAIN_EE = new Set([
  "nacht-der-untoten",
  "verruckt",
  "shi-no-numa",
  "kino-der-toten",
  "five",
  "nuketown",
  "nacht-der-untoten-chronicles",
  "verruckt-chronicles",
  "shi-no-numa-chronicles",
  "kino-der-toten-chronicles",
]);

function getMapImageUrl(map: { id?: string; name: string; image?: string }) {
  if (map.id === "ascension-chronicles") {
    return ascbo3BG;
  }
  return (
    map.image ||
    `https://placehold.co/1200x320/161a18/c9a227?text=${encodeURIComponent(map.name)}`
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ gameId: string; mapId: string }>;
}): Promise<Metadata> {
  const { gameId, mapId } = await params;
  const map = await getMapAsync(gameId, mapId);
  return {
    title: map?.name ?? "Map",
  };
}

async function EasterEggCard({
  ee,
  isMain,
  largeText,
  whiteText,
  mainColor,
}: {
  ee: EasterEgg;
  isMain: boolean;
  largeText?: boolean;
  whiteText?: boolean;
  mainColor?: "blue" | "white" | "green" | "red";
}) {
  const isBlue = mainColor === "blue";
  const isWhite = mainColor === "white";
  const isGreen = mainColor === "green";
  const isRed = mainColor === "red";
  const isBlueMain = isMain && isBlue;
  const isWhiteMain = isMain && isWhite;
  const isGreenMain = isMain && isGreen;
  const isRedMain = isMain && isRed;
  const isNachtMusical = ee.id === "nacht-musical-ee";
  const isVerrucktDentist = ee.id === "verruckt-dentist-chair";
  const isVerrucktMusic = ee.id === "verruckt-musical-ee";
  const isShinoMusical = ee.id === "shi-no-numa-musical-ee";
  const isShinoPeter = ee.id === "shi-no-numa-peter-mccain";
  const isDerRieseMusic = ee.id === "der-riese-musical-ee";
  const isKinoReels = ee.id === "kino-radio";
  const isKinoMusic = ee.id === "kino-musical-ee";
  const isFiveMusic = ee.id === "five-musical-ee";
  const isAscensionMusic = ee.id === "ascension-musical-ee";
  const isCotdMusic = ee.id === "cotd-musical-ee";
  const isCotdMain = ee.id === "cotd-main";
  const isDerRieseMain = ee.id === "der-riese-main";
  const isAscensionMain = ee.id === "ascension-main";
  const isShangMain =
    ee.id === "shangri-la-main" || ee.id === "shangri-la-chronicles-main";
  const renderMainEeStep = await loadMainEeStepRenderer(ee.id);

  return (
    <article
      className={`rounded border-2 p-4 ${
        mainColor
          ? isBlue
            ? "border-blue-400/60 bg-blue-400/5"
            : isWhite
              ? "border-white/60 bg-white/5"
              : isGreen
                ? "border-emerald-400/60 bg-emerald-400/5"
                : isRed
                  ? "border-red-400/60 bg-red-400/5"
                  : "border-zombie-accent/60 bg-zombie-accent/5"
          : isMain
            ? "border-zombie-accent/60 bg-zombie-accent/5"
            : "border-zombie-border bg-zombie-panel"
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`rounded px-2 py-0.5 font-medium ${
            largeText ? "text-sm" : "text-xs"
          } ${
            mainColor
              ? isBlue
                ? "bg-blue-400/20 text-blue-300"
                : isWhite
                  ? "bg-white/10 text-white"
                  : isGreen
                    ? "bg-emerald-400/20 text-emerald-300"
                    : isRed
                      ? "bg-red-400/20 text-red-300"
                      : "bg-zombie-accent/20 text-zombie-accent"
              : isMain
                ? "bg-zombie-accent/20 text-zombie-accent"
                : "bg-zombie-border text-zombie-mute"
          }`}
        >
          {isMain ? "Main EE" : "Side EE"}
        </span>
        <h3
          className={`font-body font-medium ${whiteText ? "text-white" : "text-gray-100"} ${largeText ? "text-xl" : "text-lg"}`}
        >
          {isMain && isCotdMain ? "Ensemble Cast" : ee.name}
        </h3>
      </div>
      {!isNachtMusical &&
        !isVerrucktDentist &&
        !isVerrucktMusic &&
        !isShinoMusical &&
        !isShinoPeter &&
        !isDerRieseMusic &&
        !isKinoReels &&
        !isKinoMusic &&
        !isFiveMusic &&
        !isAscensionMusic &&
        ee.description.trim().length > 0 && (
        <p
          className={`mt-2 whitespace-pre-line text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
        >
          {isShangMain ? (
            (() => {
              const [beforeMines, afterMines] = ee.description.split("Terrestrial Mines");
              if (afterMines === undefined) return ee.description;
              const [betweenItems, afterBabyGun] = afterMines.split("31-79 JGb215");
              if (afterBabyGun === undefined) return ee.description;
              return (
                <>
                  {beforeMines}
                  <span className="font-semibold text-emerald-200">Terrestrial Mines</span>
                  {betweenItems}
                  <span className="font-semibold text-emerald-200">31-79 JGb215</span>
                  {afterBabyGun}
                </>
              );
            })()
          ) : (
            ee.description
          )}
        </p>
      )}
      {isAscensionMusic && (
        <div
          className={`mt-2 space-y-2 text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
        >
          <p>
            Ascension&apos;s hidden song{" "}
            <span className="font-semibold text-gray-100">Abracadavre</span> starts after
            you interact with three teddy bears holding a sickle placed around the map.
          </p>
          <ol className="list-inside list-decimal space-y-1">
            <li>
              <span className="font-semibold text-gray-100">Centrifuge room</span>: at the
              top of the stairs, turn right; the first bear is at the end of that walkway.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Stamin-Up lander</span>: go to
              the gate near the Lunar Lander closest to Stamin-Up; the bear is under the
              red star.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Speed Cola lander</span>: past
              the Lunar Lander near Speed Cola, the third bear sits on top of a wall.
            </li>
          </ol>
          <div className="overflow-hidden rounded-xl border border-red-400/50 bg-red-400/10 p-2">
            <div className="flex items-stretch">
              {[
                {
                  src: ascMusicEE1,
                  alt: "Ascension musical Easter Egg teddy bear location 1",
                },
                {
                  src: ascMusicEE2,
                  alt: "Ascension musical Easter Egg teddy bear location 2",
                },
                {
                  src: ascMusicEE3,
                  alt: "Ascension musical Easter Egg teddy bear location 3",
                },
              ].map((img, index) => (
                <div key={img.alt} className="flex flex-1 items-stretch">
                  {index > 0 && <div className="mx-2 w-px bg-red-400/50" aria-hidden />}
                  <div className="flex-1">
                    <ExpandableImage
                      src={img.src}
                      alt={img.alt}
                      sizes="(max-width: 1024px) 33vw, 320px"
                      quality={100}
                      unoptimized
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      {isKinoReels && (
        <div
          className={`mt-2 space-y-2 text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
        >
          <p>
            While using the teleporter to reach Pack-a-Punch, you&apos;ll occasionally be
            routed through small, random rooms. Hidden in these rooms are film reels marked
            with the Group 935 logo. There are four possible rooms, and in any given game
            you can collect up to three different reels that spawn in a mix of these spots:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              <span className="font-semibold text-gray-100">Samantha&apos;s room</span> –
              can appear on the table, on the bed, or propped against the rocking chair.
            </li>
            <li>
              <span className="font-semibold text-gray-100">
                Samantha&apos;s room (destroyed / zombified)
              </span>{" "}
              – may show up on the bed, leaning against the overturned table, or close to
              the window.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Dentist&apos;s Office</span> –
              look on the cart beside the chair or on either of the two counters.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Conference Room</span> – can be
              on top of the TV, under the projector, or on the table directly in front of
              you.
            </li>
          </ul>
          <p>
            Grab a reel by pressing the interact button when you&apos;re close to it. The
            next time that player teleports into the projector room, face the projector and
            interact again to load the reel and play its film.
          </p>
        </div>
      )}
      {isKinoMusic && (
        <div
          className={`mt-2 space-y-2 text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
        >
          <p>
            Activate Kino&apos;s hidden song <span className="font-semibold text-gray-100">115</span>{" "}
            by interacting with <span className="font-semibold text-gray-100">three meteors</span>{" "}
            around the map (hold interact until you hear the confirmation quote).
          </p>
          <ol className="list-inside list-decimal space-y-1">
            <li>
              <span className="font-semibold text-gray-100">Spawn room</span>: under the stairs, on the
              other side of the small wall, sitting in a small container/stand by the window.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Dressing Room</span>: enter via the right
              upstairs door and progress until the small dressing room; the meteor is in the tiny
              nook by the corner window, on a small table.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Stage / back room</span>: open the door on
              the far side of the stage and go upstairs; at the far window, check the shelving—one
              meteor sits on a lower shelf near the Mystery Box area.
            </li>
          </ol>
          <p>
            After the third meteor, the song starts automatically.
          </p>
        </div>
      )}
      {isFiveMusic && (
        <div
          className={`mt-2 space-y-2 text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
        >
          <p>
            Five&apos;s hidden track{" "}
            <span className="font-semibold text-gray-100">Won&apos;t Back Down</span> by{" "}
            <span className="font-semibold text-gray-100">Eminem</span> plays after you
            interact with three ringing red telephones scattered around the Pentagon.
          </p>
          <ol className="list-inside list-decimal space-y-1">
            <li>
              <span className="font-semibold text-gray-100">Spawn room</span>: the phone on
              the desk next to Quick Revive.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Pack-a-Punch room</span>: a red
              phone sitting on the small table to the left of the teleporter exit.
            </li>
            <li>
              <span className="font-semibold text-gray-100">Labs / basement</span>: the
              telephone mounted beside the power switch.
            </li>
          </ol>
          <p>
            Hit all three phones in any order (press interact on each one) and the song will
            start. The Easter Egg can only be triggered once per match.
          </p>
        </div>
      )}
      {isCotdMusic && (
        <div className="mt-3 overflow-hidden rounded-xl border border-blue-400/50 bg-blue-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: cotdMusic1, alt: "Call of the Dead musical fragment location 1" },
              { src: cotdMusic2, alt: "Call of the Dead musical fragment location 2" },
              { src: cotdMusic3, alt: "Call of the Dead musical fragment location 3" },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-blue-400/50" aria-hidden />}
                <div className="flex-1">
                  <ExpandableImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 1024px) 33vw, 260px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      {!isNachtMusical &&
        !isVerrucktDentist &&
        !isVerrucktMusic &&
        !isShinoMusical &&
        !isShinoPeter &&
        !isDerRieseMusic &&
        ee.reward && (
        <p
          className={`mt-2 text-zombie-perk ${largeText ? "text-sm" : "text-xs"}`}
        >
          Reward: {ee.reward}
        </p>
      )}
      {!isNachtMusical &&
        !isVerrucktDentist &&
        !isVerrucktMusic &&
        !isShinoMusical &&
        !isShinoPeter &&
        !isDerRieseMusic &&
        ee.steps &&
        ee.steps.length > 0 && (
        <div className="mt-4">
          <ol
            className={`${isAscensionMain || isCotdMain || isDerRieseMain || isShangMain ? "" : "list-inside list-decimal"} ${isAscensionMain || isCotdMain || isDerRieseMain || isShangMain ? "space-y-6" : "space-y-1"} text-gray-300 ${
              largeText ? "text-base" : "text-sm"
            }`}
          >
            {ee.steps.map((step, i) => (
              <li
                key={i}
                className={
                  isAscensionMain
                    ? "mt-3"
                    : isShangMain && i > 0
                      ? "mt-3"
                      : undefined
                }
              >
                {(isCotdMain || isAscensionMain || isDerRieseMain || isShangMain) && (
                  <p
                    className={`mb-2 font-body text-2xl font-semibold tracking-wide underline underline-offset-4 ${
                      isCotdMain || isDerRieseMain
                        ? "text-blue-200 decoration-blue-300/80"
                        : isShangMain
                          ? "text-emerald-200 decoration-emerald-300/80"
                        : "text-red-200 decoration-red-300/80"
                    }`}
                  >
                    Step {i + 1}
                  </p>
                )}
                {(() => {
                  const extracted = renderMainEeStep?.(step, i);

                  return extracted ?? step;
                })()}
              </li>
            ))}
          </ol>
        </div>
      )}
      {(isNachtMusical ||
        isVerrucktDentist ||
        isVerrucktMusic ||
        isShinoMusical ||
        isShinoPeter ||
        isDerRieseMusic ||
        isFiveMusic) && (
        <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex-1">
            {ee.description.trim().length > 0 && (
              <p
                className={`text-zombie-mute ${largeText ? "text-base" : "text-sm"}`}
              >
                {ee.description}
              </p>
            )}
            {ee.reward && (
              <p
                className={`mt-2 text-zombie-perk ${largeText ? "text-sm" : "text-xs"}`}
              >
                Reward: {ee.reward}
              </p>
            )}
            {ee.steps && ee.steps.length > 0 && (
              <div className="mt-4">
                <h4
                  className={`font-medium uppercase tracking-wider text-zombie-mute ${
                    largeText ? "text-sm" : "text-xs"
                  }`}
                >
                  Steps
                </h4>
                <ol
                  className={`mt-2 list-inside list-decimal space-y-1 text-gray-300 ${
                    largeText ? "text-base" : "text-sm"
                  }`}
                >
                  {ee.steps.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}

            {isDerRieseMusic && (
              <div className="mt-4">
                <div className="overflow-hidden rounded-xl border border-blue-400/50 bg-blue-400/10 p-2">
                  <div className="flex items-stretch">
                    {[
                      { src: "/DRMusicEE1.jpg", alt: "Der Riese musical Easter Egg location 1" },
                      { src: "/DRMusicEE2.jpg", alt: "Der Riese musical Easter Egg location 2" },
                      { src: "/DRMusicEE3.jpg", alt: "Der Riese musical Easter Egg location 3" },
                    ].map((img, index) => (
                      <div key={img.src} className="flex flex-1 items-stretch">
                        {index > 0 && (
                          <div className="mx-2 w-px bg-blue-400/50" aria-hidden />
                        )}
                        <div className="flex-1">
                          <ExpandableImage
                            src={img.src}
                            alt={img.alt}
                            sizes="(max-width: 1024px) 25vw, 200px"
                            quality={100}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
          {!isDerRieseMusic && (
            <div className="sm:w-64 md:w-72 lg:w-80">
              <div
                className={
                  isNachtMusical
                    ? "overflow-hidden rounded-xl border border-blue-400/50 bg-blue-400/10 shadow-lg shadow-blue-500/20 ring-1 ring-blue-400/30"
                    : isShinoMusical || isShinoPeter
                      ? "overflow-hidden rounded-xl border border-emerald-400/60 bg-emerald-400/10 shadow-lg shadow-emerald-500/20 ring-1 ring-emerald-400/40"
                      : "overflow-hidden rounded-xl border border-white/50 bg-white/5 shadow-lg shadow-black/20 ring-1 ring-white/10"
                }
              >
                <div className="p-2">
                  <ExpandableImage
                    src={
                      isNachtMusical
                        ? nachtWaWEE
                        : isVerrucktDentist
                          ? verrucktChairEE
                          : isVerrucktMusic
                            ? verrucktMusicEE
                            : isShinoMusical
                              ? shinoMusicalEE
                              : isShinoPeter
                                ? shinoPeterEE
                                : fiveMusicImage
                    }
                    alt={
                      isNachtMusical
                        ? "Nacht der Untoten musical Easter Egg location"
                        : isVerrucktDentist
                          ? "Verrückt dentist chair Easter Egg location"
                          : isVerrucktMusic
                            ? "Verrückt musical Easter Egg location"
                            : isShinoMusical
                              ? "Shi No Numa musical Easter Egg location"
                              : isShinoPeter
                                ? "Shi No Numa Peter McCain location"
                                : "Five musical Easter Egg phone locations"
                    }
                    sizes="(max-width: 1024px) 240px, 320px"
                    quality={isNachtMusical || isShinoMusical || isShinoPeter ? 100 : 95}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
      {ee.videoUrl &&
        !isNachtMusical &&
        !isVerrucktDentist &&
        !isVerrucktMusic &&
        !isShinoMusical &&
        !isShinoPeter && (
        <a
          href={ee.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-3 inline-block hover:underline ${
            isBlueMain
              ? "text-blue-400 hover:text-blue-300"
              : isWhiteMain
                ? "text-white hover:text-gray-200"
                : isGreenMain
                  ? "text-emerald-400 hover:text-emerald-300"
                  : isRedMain
                    ? "text-red-400 hover:text-red-300"
                    : "text-zombie-accent"
          } ${largeText ? "text-base" : "text-sm"}`}
        >
          Watch tutorial video →
        </a>
      )}
    </article>
  );
}

export default async function MapPage({
  params,
}: {
  params: Promise<{ gameId: string; mapId: string }>;
}) {
  const { gameId, mapId } = await params;
  const game = await getGameAsync(gameId);
  const map = await getMapAsync(gameId, mapId);
  if (!game || !map) notFound();
  const isBo1 = game.id === "bo1";
  const isWwii = game.id === "wwii";
  const isBo3 = game.id === "bo3";
  const isNacht = game.id === "waw" && mapId === "nacht-der-untoten";
  const isVerruckt = game.id === "waw" && mapId === "verruckt";
  const isShino = game.id === "waw" && mapId === "shi-no-numa";
  const isDerRiese = game.id === "waw" && mapId === "der-riese";
  const isKino = game.id === "bo1" && mapId === "kino-der-toten";
  const isFive = game.id === "bo1" && mapId === "five";
  const isAscension = game.id === "bo1" && mapId === "ascension";
  const isAscensionChronicles = game.id === "bo3" && mapId === "ascension-chronicles";
  const isShang = game.id === "bo1" && mapId === "shangri-la";
  const isCallOfTheDead = game.id === "bo1" && mapId === "call-of-the-dead";
  const isMoon = game.id === "bo1" && mapId === "moon";
  const hasMapBackground =
    isNacht ||
    isVerruckt ||
    isShino ||
    isDerRiese ||
    isKino ||
    isAscension ||
    isAscensionChronicles ||
    isFive ||
    isShang ||
    isCallOfTheDead ||
    isMoon;

  return (
    <div className={hasMapBackground ? "relative min-h-screen" : ""}>
      {hasMapBackground && (
        <>
          <div className="fixed inset-0 z-0">
            <Image
              src={
                isNacht
                  ? nachtBackground
                  : isVerruckt
                    ? verrucktBackground
                    : isShino
                      ? shinoBackground
                      : isDerRiese
                        ? derRieseBackground
                        : isKino
                          ? kinoBackground
                          : isAscension
                            ? ascensionBackground
                            : isAscensionChronicles
                              ? ascensionChroniclesBackground
                            : isFive
                              ? fiveBackground
                              : isShang
                                ? shangBackground
                                : isMoon
                                  ? moonBackground
                                  : callOfTheDeadBackground
              }
              alt={
                isNacht
                  ? "Nacht der Untoten background"
                  : isVerruckt
                    ? "Verrückt background"
                    : isShino
                      ? "Shi No Numa background"
                      : isDerRiese
                        ? "Der Riese background"
                        : isKino
                          ? "Kino der Toten background"
                          : isAscension
                            ? "Ascension background"
                            : isAscensionChronicles
                              ? "Ascension Chronicles background"
                            : isFive
                              ? "Five background"
                              : isShang
                                ? "Shangri-La background"
                                : isMoon
                                  ? "Moon background"
                                  : "Call of the Dead background"
              }
              fill
              className="object-cover object-top opacity-35"
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
          </div>
        </>
      )}
      <div className={`relative z-10 space-y-8 ${isBo1 ? "font-escom-bold" : ""}`}>
        <div>
        <Link
          href={`/game/${gameId}`}
          className={`uppercase tracking-wider ${
            isNacht || isDerRiese || isCallOfTheDead
              ? "hover:text-blue-400"
              : isVerruckt || isFive || isMoon
                ? "hover:text-white"
                : isShino || isShang
                  ? "hover:text-emerald-400"
                  : isKino || isAscension
                    ? "hover:text-red-400"
                    : "hover:text-zombie-accent"
          } ${
            isBo1
              ? isMoon
                ? "text-base text-white"
                : "text-base text-zombie-mute"
              : isWwii || isBo3
                ? "text-sm text-white"
                : "text-sm text-zombie-mute"
          }`}
        >
          ← {game.name}
        </Link>
        <div className="relative mt-3 aspect-[3/1] w-full overflow-hidden rounded border-2 border-zombie-border bg-zombie-dark">
          <Image
            src={
              map.id === "citadelle-des-morts"
                ? cdmBackground
                : map.id === "shattered-veil"
                  ? svBackground
                  : getMapImageUrl(map)
            }
            alt=""
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 1024px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zombie-dark via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <h1
              className={`font-body font-semibold tracking-wide drop-shadow-lg ${
                isNacht || isDerRiese || isCallOfTheDead
                  ? "text-3xl md:text-4xl text-blue-400"
                  : isVerruckt || isFive || isMoon
                    ? "text-3xl md:text-4xl text-white"
                    : isShino || isShang
                      ? "text-3xl md:text-4xl text-emerald-400"
                      : isKino || isAscension
                        ? "text-3xl md:text-4xl text-red-400"
                        : isBo1
                        ? "text-4xl md:text-5xl text-zombie-accent"
                        : isWwii || isBo3
                          ? "text-3xl md:text-4xl text-white"
                          : "text-3xl md:text-4xl text-zombie-accent"
              }`}
            >
              {map.name}
            </h1>
            <p
              className={`mt-1 uppercase tracking-wider ${
                isBo1 ? "text-sm text-zombie-mute" : isWwii || isBo3 ? "text-xs text-white" : "text-xs text-zombie-mute"
              }`}
            >
              Main Easter egg + side eggs with tutorials
            </p>
          </div>
        </div>
      </div>

      {MAPS_WITH_INLINE_MAIN_EE.has(mapId) ? (
        <section className="space-y-6">
          <h2
            className={`font-body font-semibold ${
              isBo1
                ? "text-2xl text-gray-300"
                : isWwii || isBo3 || isVerruckt
                  ? "text-xl text-white"
                  : "text-xl text-gray-300"
            }`}
          >
            Main Easter Egg
          </h2>
          <EasterEggCard
            ee={map.mainEasterEgg}
            isMain
            largeText={isBo1}
            mainColor={
              isNacht || isDerRiese || isCallOfTheDead
                ? "blue"
                : isVerruckt || isFive || isMoon
                  ? "white"
                  : isShino || isShang
                    ? "green"
                    : isKino || isAscension
                      ? "red"
                      : undefined
            }
          />
        </section>
      ) : (
        <section className="space-y-3">
          <h2
            className={`font-body font-semibold ${isBo1 ? "text-2xl text-gray-300" : isWwii || isBo3 ? "text-xl text-white" : "text-xl text-gray-300"}`}
          >
            Main Easter Egg
          </h2>
          <Link
            href={`/game/${gameId}/${mapId}/main`}
className={`block rounded border-2 p-4 transition ${
              isNacht || isDerRiese || isCallOfTheDead
                ? "border-blue-400/60 bg-blue-400/5 hover:border-blue-400 hover:bg-blue-400/10 text-gray-100"
                : isVerruckt || isMoon
                  ? "border-white/60 bg-white/5 hover:border-white hover:bg-white/10 text-gray-100"
                  : isShino || isShang
                    ? "border-emerald-400/60 bg-emerald-400/5 hover:border-emerald-400 hover:bg-emerald-400/10 text-gray-100"
                    : isKino || isAscension
                      ? "border-red-400/60 bg-red-400/5 hover:border-red-400 hover:bg-red-400/10 text-gray-100"
                      : "border-zombie-accent/60 bg-zombie-accent/5 hover:border-zombie-accent hover:bg-zombie-accent/10 " +
                      (isBo1 ? "text-gray-100" : isWwii || isBo3 ? "text-white" : "text-gray-100")
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span
                className={`rounded px-2 py-0.5 text-xs font-medium ${
                  isNacht || isDerRiese || isCallOfTheDead
                    ? "bg-blue-400/20 text-blue-300"
                    : isVerruckt || isMoon
                      ? "bg-white/10 text-white"
                      : isShino || isShang
                        ? "bg-emerald-400/20 text-emerald-300"
                        : isKino || isAscension
                          ? "bg-red-400/20 text-red-300"
                          : "bg-zombie-accent/20 text-zombie-accent"
                }`}
              >
                Main EE
              </span>
              <span className="font-body font-medium text-lg">
                {isCallOfTheDead
                  ? "Ensemble Cast"
                  : isAscension
                    ? "Casimir Mechanism"
                    : isShang
                      ? "Time Travel Will Tell"
                      : isMoon
                        ? "Big Bang Theory"
                        : map.mainEasterEgg.name}
              </span>
              <span
                className={
                  isNacht || isDerRiese || isCallOfTheDead
                    ? "text-blue-400"
                    : isVerruckt || isMoon
                      ? "text-white"
                      : isShino || isShang
                        ? "text-emerald-400"
                        : isKino || isAscension
                          ? "text-red-400"
                          : "text-zombie-accent"
                }
              >
                →
              </span>
            </div>
            {!isCallOfTheDead && !isAscension && !isShang && !isMoon && (
              <p className="mt-2 text-sm text-zombie-mute line-clamp-2">
                {map.mainEasterEgg.description}
              </p>
            )}
          </Link>
        </section>
      )}

      {isMoon && map.sideEasterEggs.length > 0 && (
        <section className="space-y-4">
          <h2
            className={`font-body font-semibold ${
              isBo1
                ? "text-2xl text-gray-300"
                : isWwii || isBo3 || isVerruckt
                  ? "text-xl text-white"
                  : "text-xl text-gray-300"
            }`}
          >
            Important Items
          </h2>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/game/bo1/moon/hacker"
              className="group relative inline-block overflow-hidden rounded-xl border-2 border-zombie-border bg-zombie-dark"
            >
              <Image
                src={hackerImg}
                alt="Hacker"
                className="block h-auto w-auto object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <span className="rounded-xl bg-black/70 px-4 py-2 font-display text-3xl tracking-wide text-white group-hover:bg-black/80 group-hover:text-gray-100">
                  HACKER
                </span>
              </div>
            </Link>
          </div>
        </section>
      )}

      {map.sideEasterEggs.length > 0 && (
        <section className="space-y-4">
          <h2
            className={`font-body font-semibold ${
              isBo1
                ? "text-2xl text-gray-300"
                : isWwii || isBo3 || isVerruckt || isMoon
                  ? "text-xl text-white"
                  : "text-xl text-gray-300"
            }`}
          >
            Side Easter Eggs
          </h2>
            <ul className="space-y-3">
            {map.sideEasterEggs.map((ee) => (
              <li key={ee.id}>
                <EasterEggCard
                  ee={ee}
                  isMain={false}
                  largeText={isBo1}
                  whiteText={isWwii || isBo3}
                  mainColor={
                    isCallOfTheDead || isNacht || isDerRiese
                      ? "blue"
                    : isVerruckt || isFive || isMoon
                        ? "white"
                        : isShino || isShang
                          ? "green"
                          : isKino || isAscension
                            ? "red"
                            : undefined
                  }
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      {mapId === "der-riese" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-blue-400/60 bg-blue-400/10 p-3 md:p-4">
            <div className="mx-auto max-w-4xl">
              <Image
                src={derRieseMap}
                alt="Der Riese map"
                className="w-full object-contain"
                sizes="(max-width: 1024px) 80vw, 768px"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "verruckt" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-white/60 bg-white/5 p-3 md:p-4">
            <Image
              src={verrucktMap}
              alt="Verrückt map"
              className="w-full object-contain"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </section>
      )}

      {mapId === "shi-no-numa" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-emerald-400/60 bg-emerald-400/10 p-3 md:p-4">
            <Image
              src={shiNoNumaMap}
              alt="Shi No Numa map"
              className="w-full object-contain"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </section>
      )}

      {mapId === "shangri-la" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-emerald-400/60 bg-emerald-400/10 p-3 md:p-4">
            <p className="mb-2 text-xs uppercase tracking-wide text-zombie-mute">
              Note: this map image is from BO3 Shangri-La (Chronicles)
            </p>
            <div className="mx-auto max-w-4xl">
              <Image
                src={shangMap}
                alt="Shangri-La map"
                className="w-full object-contain"
                sizes="(max-width: 1024px) 80vw, 768px"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "kino-der-toten" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-red-400/60 bg-red-400/10 p-3 md:p-4">
            <div className="mx-auto max-w-4xl">
              <Image
                src={kinoMap}
                alt="Kino der Toten map"
                className="w-full object-contain"
                sizes="(max-width: 1024px) 80vw, 768px"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "ascension" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-red-400/60 bg-red-400/10 p-3 md:p-4">
            <p className="mb-2 text-xs uppercase tracking-wide text-zombie-mute">
              Note: this map image is from BO3 Ascension (Chronicles)
            </p>
            <p className="mb-2 text-xs uppercase tracking-wide text-zombie-mute">
              PHD Flopper is in the same location where Widow&apos;s Wine is referenced.
            </p>
            <div className="mx-auto max-w-4xl">
              <Image
                src={ascMap}
                alt="Ascension map"
                className="w-full object-contain"
                sizes="(max-width: 1024px) 80vw, 768px"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "ascension-chronicles" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-red-400/60 bg-red-400/10 p-3 md:p-4">
            <div className="mx-auto max-w-4xl">
              <Image
                src={ascMap}
                alt="Ascension Chronicles map"
                className="w-full object-contain"
                sizes="(max-width: 1024px) 80vw, 768px"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "call-of-the-dead" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-blue-400/60 bg-blue-400/10 p-3 md:p-4">
            <div className="mx-auto max-w-4xl">
              <ExpandableImage
                src={cotdMap}
                alt="Call of the Dead map"
                sizes="(max-width: 1024px) 80vw, 768px"
                quality={100}
                unoptimized
                thumbClassName="w-full rounded-lg object-contain cursor-zoom-in"
                expandedContainerClassName="h-[90vh] w-[92vw]"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "moon" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-white/60 bg-white/10 p-3 md:p-4">
            <div className="mx-auto max-w-4xl">
              <ExpandableImage
                src={moonMap}
                alt="Moon map"
                sizes="(max-width: 1024px) 80vw, 768px"
                quality={100}
                unoptimized
                thumbClassName="w-full rounded-lg object-contain cursor-zoom-in"
                expandedContainerClassName="h-[90vh] w-[92vw]"
              />
            </div>
          </div>
        </section>
      )}

      {mapId === "die-maschine" && (
        <section className="space-y-3">
          <h2 className={`font-body font-semibold text-xl ${isWwii || isBo3 ? "text-white" : "text-gray-300"}`}>Map</h2>
          <div className="overflow-hidden rounded-lg border-2 border-zombie-border bg-zombie-panel p-3 md:p-4">
            <Image
              src={dmMap}
              alt="Die Maschine map"
              className="w-full object-contain"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
          </div>
        </section>
      )}
      </div>
    </div>
  );
}
