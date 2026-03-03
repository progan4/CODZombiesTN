import Image from "next/image";
import Link from "next/link";
import ExpandableImage from "@/components/ExpandableImage";
import moonBackground from "../../../../photos/MoonBG.webp";
import hackerImg from "../../../../photos/hackerimg.webp";
import hackerLab1 from "../../../../EESteps/HL1.jpg";
import hackerLab2 from "../../../../EESteps/HL2.jpg";
import hackerLab3 from "../../../../EESteps/HL3.jpg";
import hackerLab4 from "../../../../EESteps/HL4.jpg";
import hackerLab5 from "../../../../EESteps/HL5.jpg";
import hackerLab6 from "../../../../EESteps/HL6.jpg";

export default function HackerPage() {
  return (
    <div className="relative min-h-screen">
      <div className="fixed inset-0 z-0">
        <Image
          src={moonBackground}
          alt="Moon background"
          fill
          className="object-cover object-top opacity-35"
          sizes="100vw"
          priority
        />
        <div className="absolute inset-0 bg-zombie-dark/75" aria-hidden />
      </div>

      <div className="relative z-10 space-y-6">
        <div>
          <Link
            href="/game/bo1/moon"
            className="text-sm uppercase tracking-wide text-white hover:text-gray-200"
          >
            ← Back to Moon
          </Link>
          <div className="relative mt-3 aspect-[3/1] w-full overflow-hidden rounded border-2 border-zombie-border bg-zombie-dark">
            <Image
              src={hackerImg}
              alt="Hacker device"
              fill
              className="object-contain object-center"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zombie-dark via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <h1 className="font-display text-3xl tracking-widest text-white md:text-4xl">
                HACKER
              </h1>
            </div>
          </div>
        </div>

        <div className="space-y-4 rounded-lg border border-zombie-border bg-zombie-panel/70 p-4 text-sm text-gray-200 md:text-base">
          <p className="whitespace-pre-line">
            The Hacker is equipment you can find to hack different equipment found in Griffin
            Station. Picking up the Hacker will replace your P.E.S either if you were wearing one
            or had one in your inventory.
          </p>
          <p className="whitespace-pre-line">
            Finding the hacker can be a little daunting at times. It has multiple spawn locations
            but is limited to one section of Griffin Station (The Lab). The Lab has three floors
            which the Hacker can spawn on all three of these levels.
          </p>
          <p className="font-semibold underline underline-offset-4">The Hacker may spawn:</p>
          <ul className="list-disc pl-6 text-gray-200">
            <li>
              On a book shelf next to the stairs on Lab level 1.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab1}
                    alt="Hacker spawn on bookshelf next to the stairs on Lab level 1"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
            <li>
              On a book shelf on your left as you enter the Lab level 1 from the MPD room.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab2}
                    alt="Hacker spawn on bookshelf left as you enter Lab level 1 from the MPD room"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
            <li>
              On an electrical junction box nearby the stairs on Lab level 2.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab3}
                    alt="Hacker spawn on electrical junction box nearby the stairs on Lab level 2"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
            <li>
              On a blue structural beam on the right before the second stairs on Lab level 2.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab4}
                    alt="Hacker spawn on blue structural beam on the right before the second stairs on Lab level 2"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
            <li>
              On a set of metallic containers next to Deadshot Daiquiri on Lab level 3.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab5}
                    alt="Hacker spawn on metallic containers next to Deadshot Daiquiri on Lab level 3"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
            <li>
              On a shelf left of the BioDome door on Lab level 3.
              <div className="mt-2 max-w-md">
                <div className="overflow-hidden rounded-lg border border-white/60 bg-white/5 p-2">
                  <ExpandableImage
                    src={hackerLab6}
                    alt="Hacker spawn on a shelf left of the BioDome door on Lab level 3"
                    sizes="(max-width: 1024px) 80vw, 768px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            </li>
          </ul>
          <p className="mt-4 text-sm text-gray-200 md:text-base">
            The Hacker enables you to perform hacking on different Griffin Station/Earth tech with
            various results.
          </p>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm text-gray-200 md:text-base">
            <li>
              Hacking any power-up drop will convert it into a Max Ammo at the cost of 5000 points.
            </li>
            <li>
              Hacking an Excavator Panel when an excavator is coming will cause the excavator to
              discontinue a planned or in-progress excavation. This additionally awards 1000
              points.
            </li>
            <li>Hacking a Window will instantly repair it awarding 100 points.</li>
            <li>
              Hacking Pack-a-Punch will raise the barriers around Pack-a-Punch for a limited time.
              You will also be awarded 1000 points for the first time.
            </li>
            <li>
              Hacking another player will award them 500 points and cause 500 point to be deducted
              from you. If there is a Double Points power-up active, the hacked player will get
              1000 points.
            </li>
            <li>Hacking a door will open it for a reduced cost of 200 points.</li>
            <li>
              Hacking a weapon on the mystery box will re-spin the Box for an additional 600 points
              instead of 950 points. If you choose to hack this weapon again, all other players
              will be able to pick it up and you will receive 950 points in return.
            </li>
            <li>
              Hacking a weapon on a wall deduct 3000 points from you and flip the weapons ammo
              costs. This means the cost for Pack-A-Punch&apos;ed ammo will charge the cost for
              regular ammo and vice-versa.
            </li>
            <li>
              Hacking a perk machine of a perk you have will remove the perk from you and refund its
              cost.
            </li>
            <li>
              Hacking a Max ammo power-up for 5000 points will turn it into a Fire Sale.
            </li>
            <li>
              Hacking a Mystery Box location where the Box currently isn&apos;t will temporarily
              spawn the Box for a spin costing 1200 points. It will also lock that location
              preventing the Box from spawning there for 4 full Rounds regardless of a Box location
              change or a Fire Sale.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

