import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getGameAsync, getMapAsync } from "@/data/easterEggs";
import type { EasterEgg } from "@/data/easterEggs";
import cdmBackground from "../../../../photos/CDMBackground.webp";
import svBackground from "../../../../photos/SVBackground.webp";
import ascMap from "../../../../photos/AscMap.webp";
import ascbo3BG from "../../../../photos/Ascbo3BG.webp";
import nachtBackground from "../../../../photos/NachtBG.jpg";
import verrucktBackground from "../../../../photos/VerrucktBG.webp";
import derRieseBackground from "../../../../photos/DerRieseBG.webp";
import shinoBackground from "../../../../photos/SNNBG.webp";
import kinoBackground from "../../../../photos/KinoBG.webp";
import fiveBackground from "../../../../photos/FiveBG.webp";
import ascensionBackground from "../../../../photos/AscensionBG.webp";
import ascensionChroniclesBackground from "../../../../photos/Ascbo3BG.webp";
import shangBackground from "../../../../photos/SLBG.webp";
import callOfTheDeadBackground from "../../../../photos/COTDBG.jpg";
import moonBackground from "../../../../photos/MoonBG.webp";
import qedImage from "@/app/EESteps/QED.jpg";
import moonGershImage from "@/app/EESteps/MoonGersh.jpg";
import waveGunMoonImage from "@/app/EESteps/WaveGunMoon.webp";
import mee11Image from "@/app/EESteps/MEE1.1.jpg";
import mee12Image from "@/app/EESteps/MEE1.2.jpg";
import mee13Image from "@/app/EESteps/MEE1.3.jpg";
import mee21Image from "@/app/EESteps/MEE2.1.jpg";
import mee22Image from "@/app/EESteps/MEE2.2.jpg";
import mee23Image from "@/app/EESteps/MEE2.3.jpg";
import mee24Image from "@/app/EESteps/MEE2.4.jpg";
import mee31Image from "@/app/EESteps/MEE3.1.jpg";
import mee32Image from "@/app/EESteps/MEE3.2.jpg";
import mee33Image from "@/app/EESteps/MEE3.3.jpg";
import mee34Image from "@/app/EESteps/MEE3.4.jpg";
import mee35Image from "@/app/EESteps/MEE3.5.jpg";
import mee36Image from "@/app/EESteps/MEE3.6.jpg";
import mee37Image from "@/app/EESteps/MEE3.7.jpg";
import mee41Image from "@/app/EESteps/MEE4.1.jpg";
import mee42Image from "@/app/EESteps/MEE4.2.jpg";
import mee51Image from "@/app/EESteps/MEE5.1.jpg";
import mee52Image from "@/app/EESteps/MEE5.2.jpg";
import mee53Image from "@/app/EESteps/MEE5.3.jpg";
import mee54Image from "@/app/EESteps/MEE5.4.jpg";
import mee55Image from "@/app/EESteps/MEE5.5.jpg";
import mee56Image from "@/app/EESteps/MEE5.6.jpg";
import mee61Image from "@/app/EESteps/MEE6.1.jpg";
import mee62Image from "@/app/EESteps/MEE6.2.jpg";
import mee63Image from "@/app/EESteps/MEE6.3.jpg";
import mee64Image from "@/app/EESteps/MEE6.4.jpg";
import mee65Image from "@/app/EESteps/MEE6.5.jpg";
import mee66Image from "@/app/EESteps/MEE6.6.jpg";
import mee67Image from "@/app/EESteps/MEE6.7.jpg";
import mee68Image from "@/app/EESteps/MEE6.8.jpg";
import mee69Image from "@/app/EESteps/MEE6.9.jpg";
import mee610Image from "@/app/EESteps/MEE6.10.jpg";
import mee611Image from "@/app/EESteps/MEE6.11.jpg";
import mee612Image from "@/app/EESteps/MEE6.12.jpg";
import mee71Image from "@/app/EESteps/MEE7.1.jpg";
import mee72Image from "@/app/EESteps/MEE7.2.jpg";
import mee73Image from "@/app/EESteps/MEE7.3.jpg";
import mee81Image from "@/app/EESteps/MEE8.1.jpg";
import mee82Image from "@/app/EESteps/MEE8.2.jpg";
import mee83Image from "@/app/EESteps/MEE8.3.jpg";
import mee84Image from "@/app/EESteps/MEE8.4.jpg";
import mee85Image from "@/app/EESteps/MEE8.5.jpg";
import mee86Image from "@/app/EESteps/MEE8.6.jpg";
import mee87Image from "@/app/EESteps/MEE8.7.jpg";
import mee88Image from "@/app/EESteps/MEE8.8.jpg";
import mee43Image from "@/app/EESteps/MEE4.3.jpg";
import mee44Image from "@/app/EESteps/MEE4.4.jpg";
import ExpandableImage from "@/components/ExpandableImage";
import loadMainEeStepRenderer from "@/components/easterEggSteps/main/loadMainEeStepRenderer";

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
  gameId,
  mapId,
}: {
  ee: EasterEgg;
  isMain: boolean;
  largeText?: boolean;
  whiteText?: boolean;
  mainColor?: "blue" | "green" | "red" | "white";
  gameId?: string;
  mapId?: string;
}) {
  const isBlue = mainColor === "blue";
  const isGreen = mainColor === "green";
  const isRed = mainColor === "red";
  const isWhite = mainColor === "white";
  const isBlueMain = isMain && isBlue;
  const isGreenMain = isMain && isGreen;
  const isRedMain = isMain && isRed;
  const isWhiteMain = isMain && isWhite;
  const isMoonMain = ee.id === "moon-main";
  const isDerRieseMain = ee.id === "der-riese-main";
  const isCotdMain = ee.id === "cotd-main";
  const isAscensionMain = ee.id === "ascension-main";
  const isShangMain =
    ee.id === "shangri-la-main" || ee.id === "shangri-la-chronicles-main";
  const isAscensionQuestMain =
    ee.id === "ascension-main" || ee.id === "ascension-chronicles-main";
  const isShangQuestMain =
    ee.id === "shangri-la-main" || ee.id === "shangri-la-chronicles-main";
  const renderMainEeStep = await loadMainEeStepRenderer(ee.id);

  return (
    <article
      className={`rounded border-2 p-4 ${
        mainColor
          ? isBlue
            ? "border-blue-400/60 bg-blue-400/5"
            : isGreen
              ? "border-emerald-400/60 bg-emerald-400/5"
              : isRed
                ? "border-red-400/60 bg-red-400/5"
                : isWhite
                  ? "border-white/60 bg-white/5"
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
                : isGreen
                  ? "bg-emerald-400/20 text-emerald-300"
                  : isRed
                    ? "bg-red-400/20 text-red-300"
                    : isWhite
                      ? "bg-white/10 text-white"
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
          {isMain && isCotdMain
            ? "Ensemble Cast"
            : isMain && isAscensionQuestMain
              ? "Casimir Mechanism"
              : isMain && isShangQuestMain
                ? "Time Travel Will Tell"
                : isMain && isMoonMain
                  ? "Big Bang Theory"
                  : ee.name}
        </h3>
      </div>
      {ee.description.trim().length > 0 && (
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
          ) : isMoonMain ? (
            (() => {
              const [mainDesc, note] = ee.description.split("\n\n");
              return (
                <>
                  {mainDesc}
                  {note && (
                    <>
                      {"\n\n"}
                      <span className="font-semibold text-red-400">{note}</span>
                    </>
                  )}
                </>
              );
            })()
          ) : (
            ee.description
          )}
        </p>
      )}
      {ee.reward && (
        <p
          className={`mt-2 text-zombie-perk ${largeText ? "text-sm" : "text-xs"}`}
        >
          Reward: {ee.reward}
        </p>
      )}
      {isMoonMain && (
        <>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"}`}
          >
            Setup
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            There are a few things you will need to fully complete the easter egg, try to get them as soon as possible:
          </p>
          <ul className={`mt-2 list-inside list-disc space-y-1 ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}>
            <li>Power (obviously)</li>
            <li>P.E.S. (space suit, found when first teleporting to the moon)</li>
            <li>One player must be Richtofen</li>
            <li>
              Q.E.Ds (acquired from mystery box)
              <div className="mt-2 max-w-lg">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={qedImage}
                    alt="Q.E.D. (Quantum Entanglement Device)"
                    sizes="(max-width: 1024px) 80vw, 320px"
                  />
                </div>
              </div>
            </li>
            <li>
              Gersh Device (acquired from mystery box)
              <div className="mt-2 max-w-lg">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={moonGershImage}
                    alt="Gersh Device"
                    sizes="(max-width: 1024px) 80vw, 320px"
                  />
                </div>
              </div>
            </li>
            <li>
              <Link
                href={gameId && mapId ? `/game/${gameId}/${mapId}/hacker` : "#"}
                className="underline hover:opacity-90"
              >
                Hacker
              </Link>{" "}
              (click for tutorial)
            </li>
            <li>
              Wave Gun (Combined Zap Guns, acquired from mystery box)
              <div className="mt-2 max-w-lg">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={waveGunMoonImage}
                    alt="Wave Gun (Combined Zap Guns)"
                    sizes="(max-width: 1024px) 80vw, 320px"
                  />
                </div>
              </div>
            </li>
          </ul>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"}`}
          >
            Step 1
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            When you have activated the power, make your way to the receiving area of Griffin Station outside Moons Spawn. Outside Tunnel 6, you will see four Computers.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee11Image}
                alt="Four computers outside Tunnel 6 in Griffin Station receiving area"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            This step is known as &quot;<span className="font-semibold underline underline-offset-2">Samantha Says</span>&quot; as the four Computers represent the four colours seen playing Simon Says. Interact with any of the four Computers to activate them. Each Computer screen will show a colour that it represents before all screens show the sequence the player must remember. At the conclusion of each sequence, input the colours shown by interacting with the Computers that represent that colour. If a mistake is made, the Computers will flash red and will again show players their corresponding colours and restart the Samantha Says game.
            {"\n\n"}
            Example - If the four screens show green, the player must interact with the Computer that corresponds to green as seen when activating the computers for the first time. (Example below)
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee12Image}
                  alt="Samantha Says - four computers at Tunnel 6, screens active"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee13Image}
                  alt="Samantha Says - computer with green screen indicating colour"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            When the game is complete, all the screens will flash green followed by a Computer Audio response.
            {"\n\n"}
            The second step requires you to have the Hacker. Make sure you have obtained it before proceeding. (Check the Setup tab for information on finding the Hacker).
          </p>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"}`}
          >
            Step 2
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            Make your way to the Laboratory found after the MPD (Moon Pyramid Device) room. On the second floor of the Lab next to the stairs, you will see four small red buttons.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee21Image}
                alt="Four small red buttons on second floor of Lab next to stairs"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            With the Hacker, you can hack the far left button for 500 points. When done, you will be given limited time to hack four terminals. These terminals are found on all three levels of the Lab and all four terminals that must be hacked are illuminated green. There are a total of 8 terminals spread across the 3 levels of the Lab. (Having friends find and call these out to you can help save time as you&apos;re hacking).
            {"\n\n"}
            The terminals look like this:
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee22Image}
                  alt="Lab terminals illuminated green (must hack four of eight)"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee23Image}
                  alt="Terminal being hacked with Hacker"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Upon hacking all four green terminals, quickly make your way to the four red buttons on Lab level 2 and quickly press all of them. You will see them all illuminate and flash concluding this step.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee24Image}
                alt="All four Lab level 2 buttons illuminated after successful hack"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"}`}
          >
            Step 3
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Step three can be a time consuming step depending on luck. At this point, you need excavator Pi (π) to begin excavating Tunnel 6.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee31Image}
                alt="Excavator overlooking Tunnel 6 area outside Griffin Station"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            This may happen early on or late on depending on whether excavators Epsilon or Omicron are sent to excavate the BioDome or Tunnel 11. When excavator Pi breaches the integrity of Tunnel 6, use the Hacker in the Receiving Area (Moon Spawn) on one the panels to manually command excavator Pi to discontinue excavating Tunnel 6.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee32Image}
                alt="Hacker panel in Receiving Area to command excavator Pi at Tunnel 6"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            (Tunnel 6 will now be depressurised and will require a P.E.S). Head to Tunnel 6 and you will see the Vril Sphere outside the door heading to the MPD/Power.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee33Image}
                alt="Vril Sphere outside Tunnel 6 door to MPD/Power"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"}`}
          >
            Knife the Vril Sphere and follow it as it bounces.
            {"\n\n"}
            Once you and the Vril Sphere exit Tunnel 6, you&apos;ll see it fling high out of bounds. It will rest on the protrusion of the large satellite dish above the Receiving Area (Moon Spawn).
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee34Image}
                  alt="View of satellite dish above Receiving Area where Vril Sphere lands"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee35Image}
                  alt="Closer view of satellite dish and Vril Sphere location"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            You&apos;ll need the Wave Gun in its combined fire form to shoot the Vril Sphere from the dish.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee36Image}
                alt="Aiming the Wave Gun at the Vril Sphere on the satellite dish"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            The Vril Sphere will then move down to Tunnel 11. (As the Sphere travels through this area, it will reach heights not accessible by the player. A Raygun or any other explosive means must be used to get the Sphere to move along).
            {"\n\n"}
            Follow the Vril Sphere all the way to the MPD where it will sit in the Vril Sphere slot.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee37Image}
                alt="Vril Sphere seated in the MPD Vril slot"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Step 4
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Now that the MPD has received the Vril Sphere, a large container will have risen on the right side of the MPD.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee41Image}
                alt="Raised container on the right side of the MPD"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            This container is to be filled with 25 souls of Zombies that are killed in close proximity to it. You will see the souls enter the container as yellow orbs and the container will show a blue matter filling it.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee42Image}
                alt="Souls (yellow orbs) entering the MPD container, blue matter filling it"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            When 25 souls are collected, a sound will be heard and the large switch next to the container must be interacted with. This will use the power of the souls to open the MPD revealing Samantha Maxis trapped within the MPD. All players will be rewarded with a 90 seconds Death Machine.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee43Image}
                  alt="MPD pyramid emitting smoke as it opens"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee44Image}
                  alt="Samantha Maxis revealed above the opened MPD"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
          </div>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Step 5
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Return to Earth and to the far right of the perk machine when stood on the Teleporter Pad, you&apos;ll see some shelves.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee51Image}
                alt="Shelves area to the right of the perk machine on Earth"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Stored on the shelves are two Hexagonal Plates. Use a Grenade to blow them off the shelf and throw a Gersh Device where the Plates fell.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee52Image}
                alt="Gersh Device thrown where the Hexagonal Plates fell"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            The Plates will be pulled into the singularity and materialise on the Teleporter Pad.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee53Image}
                alt="Singularity forming above the Teleporter Pad where the Plates materialise"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Teleport back to Griffin Station. When you materialise at Griffin Station, you will find the Hexagonal Plates on the floor beside Quick Revive.
          </p>
          <div className="mt-2 max-w-lg">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee54Image}
                alt="Hexagonal Plates location on the floor beside Quick Revive at Griffin Station"
                sizes="(max-width: 1024px) 80vw, 320px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Throw a Q.E.D at them blowing them to the computer terminal next to the right door.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee55Image}
                  alt="Quick Revive area after Q.E.D explosion"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
            <div className="max-w-lg flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee56Image}
                  alt="Hexagonal Plates at the computer terminal next to the right door"
                  sizes="(max-width: 1024px) 80vw, 320px"
                />
              </div>
            </div>
          </div>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Step 6
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            You will now need to find a silver Conduit (cable) to connect the Plate stand to the computer terminal. The Conduit can be obtained at any point in the game but is required at this stage in the Easter Egg if you don&apos;t have it already. The Conduit has many spawns inside the Lab on all three levels. It typically sits near work benches and beneath desks. It may spawn nearby the crates outside heading to the Teleporter Pad/Mule Kick. It may also spawn on the left of the door intersecting the BioDome.
            {"\n\n"}
            Possible Conduit locations:
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee61Image}
                alt="Conduit spawn near work bench in the Lab"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee62Image}
                alt="Conduit spawn on Lab level near the buttons wall"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee63Image}
                alt="Conduit spawn left of the door intersecting the BioDome"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee64Image}
                alt="Conduit spawn on shelves in the Lab"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee65Image}
                alt="Conduit spawn near bio lab console"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee66Image}
                alt="Conduit spawn on another lab work bench"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee67Image}
                alt="Conduit spawn near crates outside towards Teleporter Pad"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            After obtaining the Conduit, return to the Receiving Area (Moon Spawn) and interact with the terminal to place the Conduit, the Hexagonal Plates and the Vril Device (The Golden Rod that Richtofen spawns with).
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee68Image}
                  alt="Terminal in Receiving Area before placing the Conduit and Plates"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee69Image}
                  alt="Terminal in Receiving Area with Plates and Vril Device placed"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Richtofen will be required to frequently interact with the computer terminal resulting in keyboard clicks being heard. Richtofen will talk to himself before being interrupting by Maxis&apos; intervention.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee610Image}
                  alt="Terminal screen red during Maxis intervention"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee611Image}
                  alt="Terminal screen green after interaction sequence"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            The two characters will talk and argue with one another until the computer terminal states that the security lockout protocols have been overridden and access is granted. The Vril Device between the Hexagonal Plates will now have a visible glowing energy emission.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee612Image}
                alt="Close-up of the energized Vril Device between the Hexagonal Plates"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Pick up the Vril Device.
          </p>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Step 7
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Return to the MPD and take note that four containers like the one earlier have now risen. 25 Zombie souls per container is required making a total of 100 Zombie kills.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee71Image}
                alt="Four risen soul containers surrounding the MPD"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Fill all four of the containers and place the Vril Device into the MPD plate at the front.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee72Image}
                alt="Player placing the Vril Device into the MPD plate"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Richtofens and Samanthas souls will exchange bodies giving the player as Richtofen all the perks permanently and his voice lines will now be that of Samantha.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee73Image}
                alt="Soul exchange animation completing the Moon Easter Egg"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            This will award all players the &quot;Cryogenic Slumber Party&quot; achievement.
          </p>
          <h2
            className={`mt-4 font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Step 8
          </h2>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            Throw a Q.E.D at the circular MPD plate where the Vril Sphere is located.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee81Image}
                  alt="Q.E.D. thrown near the circular MPD plate"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee82Image}
                  alt="Aftermath of the Q.E.D. detonation at the MPD plate"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            This will bounce the Vril Sphere to the Computer terminals where you played Samantha Says.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee83Image}
                alt="Vril Sphere resting near the Samantha Says computer terminals"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            This time, you will have three games of Samantha Says that are more complex than the first. Each successful game will prepare a Rocket to launch position. Complete all three Samantha Says games and throw a Gersh Device next to the Computer terminals where the Vril Sphere is.
          </p>
          <div className="mt-2 max-w-xl">
            <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
              <ExpandableImage
                src={mee84Image}
                alt="Gersh Device activated near the Samantha Says terminals"
                sizes="(max-width: 1024px) 90vw, 400px"
              />
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            The Vril Sphere will pulled into the singularity and Maxis will begin a countdown to the Rockets launch. The rockets will follow a parabolic trajectory towards Earth and impact.
          </p>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee85Image}
                  alt="Rockets launching from Moon facilities toward Earth"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee86Image}
                  alt="Rockets on a parabolic trajectory towards Earth"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
          </div>
          <div className="mt-2 flex flex-wrap gap-4">
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee87Image}
                  alt="Blinding explosion from the rocket impacts"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
            <div className="max-w-xl flex-1 min-w-[200px]">
              <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                <ExpandableImage
                  src={mee88Image}
                  alt="Earth fractured and glowing red after the impacts"
                  sizes="(max-width: 1024px) 90vw, 400px"
                />
              </div>
            </div>
          </div>
          <p
            className={`mt-2 whitespace-pre-line ${
              whiteText ? "text-base text-gray-200" : "text-sm text-zombie-mute"
            }`}
          >
            This is the conclusion of the Moon Easter Egg, Black Ops 1 will award you the &quot;Big Bang Theory&quot; achievement here.
          </p>
        </>
      )}
      {ee.steps && ee.steps.length > 0 && (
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
      {ee.videoUrl && (
        <a
          href={ee.videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-3 inline-block hover:underline ${
            isBlueMain
              ? "text-blue-400 hover:text-blue-300"
              : isGreenMain
                ? "text-emerald-400 hover:text-emerald-300"
                : isRedMain
                  ? "text-red-400 hover:text-red-300"
                  : isWhiteMain
                    ? "text-white hover:text-gray-200"
                    : "text-zombie-accent"
          } ${largeText ? "text-base" : "text-sm"}`}
        >
          Watch tutorial video →
        </a>
      )}
      {isMoonMain && (
        <div className="mt-8">
          <Link
            href="https://steamcommunity.com/sharedfiles/filedetails/?id=2373011651"
            target="_blank"
            rel="noopener noreferrer"
            className={`font-body font-semibold underline underline-offset-4 ${
              whiteText ? "text-2xl text-white" : "text-2xl text-gray-300"
            }`}
          >
            Guide Credits
          </Link>
        </div>
      )}
      {isShangMain && (
        <div className="mt-8">
          <Link
            href="https://steamcommunity.com/sharedfiles/filedetails/?id=930685175"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-2xl font-semibold underline underline-offset-4 text-emerald-200 decoration-emerald-300/80"
          >
            Guide Credits
          </Link>
        </div>
      )}
      {isDerRieseMain && (
        <div className="mt-8">
          <Link
            href="https://steamcommunity.com/sharedfiles/filedetails/?id=137289967"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-2xl font-semibold underline underline-offset-4 text-blue-200 decoration-blue-300/80"
          >
            Guide Credits
          </Link>
        </div>
      )}
      {isCotdMain && (
        <div className="mt-8">
          <Link
            href="https://steamcommunity.com/sharedfiles/filedetails/?l=german&id=2910967826"
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-2xl font-semibold underline underline-offset-4 text-blue-200 decoration-blue-300/80"
          >
            Guide Credits
          </Link>
        </div>
      )}
    </article>
  );
}

export default async function MainEasterEggPage({
  params,
}: {
  params: Promise<{ gameId: string; mapId: string }>;
}) {
  const { gameId, mapId } = await params;
  const game = await getGameAsync(gameId);
  const map = await getMapAsync(gameId, mapId);
  if (!game || !map) notFound();
  const isAscensionQuestHeader =
    map.mainEasterEgg.id === "ascension-main" ||
    map.mainEasterEgg.id === "ascension-chronicles-main";
  const isDerRieseQuestHeader = map.mainEasterEgg.id === "der-riese-main";
  const isShangQuestHeader =
    map.mainEasterEgg.id === "shangri-la-main" ||
    map.mainEasterEgg.id === "shangri-la-chronicles-main";
  const isBo1 = game.id === "bo1";
  const isWwii = game.id === "wwii";
  const isBo3 = game.id === "bo3";
  const isNacht = game.id === "waw" && mapId === "nacht-der-untoten";
  const isVerruckt = game.id === "waw" && mapId === "verruckt";
  const isDerRiese = game.id === "waw" && mapId === "der-riese";
  const isShino = game.id === "waw" && mapId === "shi-no-numa";
  const isKino = game.id === "bo1" && mapId === "kino-der-toten";
  const isAscension = game.id === "bo1" && mapId === "ascension";
  const isAscensionChronicles = game.id === "bo3" && mapId === "ascension-chronicles";
  const isFive = game.id === "bo1" && mapId === "five";
  const isShang = game.id === "bo1" && mapId === "shangri-la";
  const isCallOfTheDead = game.id === "bo1" && mapId === "call-of-the-dead";
  const isMoon = game.id === "bo1" && mapId === "moon";
  const hasMapBackground =
    isNacht ||
    isVerruckt ||
    isDerRiese ||
    isShino ||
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
          href={`/game/${gameId}/${mapId}`}
          className={`uppercase tracking-wider ${
            isNacht || isDerRiese || isCallOfTheDead
              ? "hover:text-blue-400"
              : isShino || isShang
                ? "hover:text-emerald-400"
                : isKino || isAscension
                ? "hover:text-red-400"
                : isFive
                  ? "hover:text-white"
                  : "hover:text-zombie-accent"
          } ${isBo1 ? "text-base text-zombie-mute" : isWwii || isBo3 ? "text-sm text-white" : "text-sm text-zombie-mute"}`}
        >
          ← {map.name}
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
                  : isShino || isShang
                    ? "text-3xl md:text-4xl text-emerald-400"
                    : isKino || isAscension
                    ? "text-3xl md:text-4xl text-red-400"
                    : isFive || isMoon
                      ? "text-3xl md:text-4xl text-white"
                      : isBo1
                        ? "text-4xl md:text-5xl text-zombie-accent"
                        : isWwii || isBo3
                          ? "text-3xl md:text-4xl text-white"
                          : "text-3xl md:text-4xl text-zombie-accent"
              }`}
            >
              Main Easter Egg · {map.name}
            </h1>
            <p
              className={`mt-1 uppercase tracking-wider ${
                isBo1 ? "text-sm text-zombie-mute" : isWwii || isBo3 ? "text-xs text-white" : "text-xs text-zombie-mute"
              }`}
            >
              Quest steps and tutorials
            </p>
          </div>
        </div>
      </div>

      <section className="space-y-6">
        <h2
          className={`font-body font-semibold ${isBo1 ? "text-2xl text-gray-300" : isWwii || isBo3 ? "text-xl text-white" : "text-xl text-gray-300"}`}
        >
          {isAscensionQuestHeader
            ? "Ascension Main Quest"
            : isDerRieseQuestHeader
              ? "Der Riese Main Quest"
              : isShangQuestHeader
                ? "Shangri-La Main Quest"
              : map.mainEasterEgg.name}
        </h2>
        <EasterEggCard
          ee={map.mainEasterEgg}
          isMain
          largeText={isBo1}
          whiteText={isWwii || isBo3 || isMoon}
          gameId={gameId}
          mapId={mapId}
          mainColor={
            isNacht || isDerRiese || isCallOfTheDead
              ? "blue"
              : isShino || isShang
                ? "green"
                : isKino || isAscension
                  ? "red"
                : isFive || isMoon
                  ? "white"
                  : undefined
          }
        />
      </section>

      </div>
    </div>
  );
}
