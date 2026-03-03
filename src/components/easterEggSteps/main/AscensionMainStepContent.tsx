import type { ReactNode } from "react";
import ExpandableImage from "@/components/ExpandableImage";
import ascEE11 from "@/app/EESteps/AscEE1.1.jpg";
import ascEE12 from "@/app/EESteps/AscEE1.2.jpg";
import ascEE21 from "@/app/EESteps/AscEE2.1.jpg";
import ascEE22 from "@/app/EESteps/AscEE2.2.jpg";
import ascEE23 from "@/app/EESteps/AscEE2.3.jpg";
import ascEE24 from "@/app/EESteps/AscEE2.4.jpg";
import ascEE25 from "@/app/EESteps/AscEE2.5.jpg";
import ascEE31 from "@/app/EESteps/AscEE3.1.jpg";
import ascEE32 from "@/app/EESteps/AscEE3.2.jpg";
import ascEE41 from "@/app/EESteps/ASCEE4.1.jpg";
import ascEE42 from "@/app/EESteps/AscEE4.2.jpg";
import ascEE43 from "@/app/EESteps/AscEE4.3.jpg";
import ascEE44 from "@/app/EESteps/AscEE4.4.jpg";
import ascEE51 from "@/app/EESteps/AscEE5.1.jpg";
import ascEE52 from "@/app/EESteps/AscEE5.2.jpg";
import ascEE53 from "@/app/EESteps/AscEE5.3.jpg";
import ascEE54 from "@/app/EESteps/AscEE5.4.jpg";
import ascEE55 from "@/app/EESteps/AscEE5.5.jpg";

const ascensionStep5Lead =
  "With all nodes lit, return to the Casimir Mechanism near Stamin-Up and locate the glowing orb in front of it.";
const ascensionStep5Mid =
  "Start the final phase by combining a thrown Gersh Device with Matryoshka Dolls, then have the team unload upgraded weapons continuously into the orb.";
const ascensionStep5End =
  "Keep damage consistent until the orb rises and Dr. Gersh's escape dialogue confirms completion.";

export default function renderAscensionMainStepContent(
  step: string,
  stepIndex: number
): ReactNode | null {
  if (stepIndex === 0) {
    return (
      <>
        Chase a Gersh Device from the Mystery Box as early as possible. Take it to the large
        mechanism near PHD Flopper and throw the device so the machine is pulled and repositioned.
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
            <ExpandableImage
              src={ascEE11}
              alt="Ascension Casimir Mechanism first monitor location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <br />
        After it moves, go to the Stamin-Up lander side and interact with the monitor beneath the
        stairs to register the first node.
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
            <ExpandableImage
              src={ascEE12}
              alt="Ascension Casimir Mechanism monitor beneath stairs"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 1) {
    return (
      <>
        During a monkey round, split the squad so one player is ready at each button. Count down
        and activate all four simultaneously to register Node 2.
        <ul className="mt-1 list-disc pl-6 text-gray-300">
          <li>
            Directly across from Juggernog.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE21}
                  alt="Ascension Step 2 button across from Juggernog"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the left side near Stamin-Up.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE22}
                  alt="Ascension Step 2 button near Stamin-Up"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the right side of the Speed Cola doorway facing the Lunar Lander.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE23}
                  alt="Ascension Step 2 button by Speed Cola doorway facing Lunar Lander"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the wall left of PHD Flopper.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE24}
                  alt="Ascension Step 2 button on wall left of PHD Flopper"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-2 text-gray-300">
          When all four buttons have been activated together, they will disappear into the wall
          alongside a successful beep. The second Casimir Mechanism Node will now be activated.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
            <ExpandableImage
              src={ascEE25}
              alt="Ascension Step 2 successful activation indicator"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 2) {
    return (
      <>
        {step}
        <div className="mt-3 overflow-hidden rounded-xl border border-red-400/50 bg-red-400/10 p-2">
          <div className="flex items-stretch">
            {[
              {
                src: ascEE31,
                alt: "Ascension Step 3 rocket platform location",
              },
              {
                src: ascEE32,
                alt: "Ascension Step 3 clock and hold position",
              },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-red-400/50" aria-hidden />}
                <div className="flex-1">
                  <ExpandableImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 1024px) 45vw, 360px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          When one minute is up, the clock will dematerialise and the Ascension Base computer will
          confirm activation of the third Casimir Mechanism Node.
        </p>
      </>
    );
  }

  if (stepIndex === 3) {
    return (
      <>
        Run the Lunar Lander route in the correct order to pass through the floating letters and
        spell <span className="font-semibold text-gray-100">L-U-N-A</span>.
        <ul className="mt-1 space-y-1 pl-6 text-gray-300">
          <li>
            <span className="font-semibold text-gray-100">4-1:</span> Spawn to Trip Mines /
            Stamin-Up.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE41}
                  alt="Ascension Step 4-1 route marker from Spawn to Trip Mines and Stamin-Up"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-gray-100">4-2:</span> Trip Mines / Stamin-Up back
            to Spawn.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE42}
                  alt="Ascension Step 4-2 route marker from Trip Mines and Stamin-Up back to Spawn"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-gray-100">4-3:</span> Spawn to Sickle / Speed
            Cola.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE43}
                  alt="Ascension Step 4-3 route marker from Spawn to Sickle and Speed Cola"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-gray-100">4-4:</span> Sickle / Speed Cola to Trip
            Mines / Stamin-Up.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE44}
                  alt="Ascension Step 4-4 route marker from Sickle and Speed Cola to Trip Mines and Stamin-Up"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-2 text-gray-300">
          After passing through all the letters to spell L-U-N-A, the Ascension Base computers
          will announce the fourth and final Casimir Mechanism Node has been activated.
        </p>
      </>
    );
  }

  if (stepIndex === 4) {
    return (
      <>
        <p>{ascensionStep5Lead}</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-red-400/50 bg-red-400/10 p-2">
          <div className="flex items-stretch">
            {[
              {
                src: ascEE51,
                alt: "Ascension Step 5 glowing orb at Casimir Mechanism",
              },
              {
                src: ascEE52,
                alt: "Ascension Step 5 orb position near Casimir Mechanism",
              },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-red-400/50" aria-hidden />}
                <div className="flex-1">
                  <ExpandableImage
                    src={img.src}
                    alt={img.alt}
                    sizes="(max-width: 1024px) 45vw, 360px"
                    quality={100}
                    unoptimized
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
        {step.replace(ascensionStep5Lead, "").includes(ascensionStep5Mid) ? (
          <>
            <p className="mt-2 text-gray-300">{ascensionStep5Mid}</p>
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-red-400/50 bg-red-400/10 p-2">
                <ExpandableImage
                  src={ascEE53}
                  alt="Ascension Step 5 final orb damage phase"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
            {step
              .replace(ascensionStep5Lead, "")
              .replace(ascensionStep5Mid, "")
              .includes(ascensionStep5End) ? (
              <>
                <p className="mt-2 text-gray-300">{ascensionStep5End}</p>
                <div className="mt-3 overflow-hidden rounded-xl border border-red-400/50 bg-red-400/10 p-2">
                  <div className="flex items-stretch">
                    {[
                      {
                        src: ascEE54,
                        alt: "Ascension Step 5 orb rising near completion",
                      },
                      {
                        src: ascEE55,
                        alt: "Ascension Step 5 final confirmation and Gersh escape",
                      },
                    ].map((img, index) => (
                      <div key={img.alt} className="flex flex-1 items-stretch">
                        {index > 0 && <div className="mx-2 w-px bg-red-400/50" aria-hidden />}
                        <div className="flex-1">
                          <ExpandableImage
                            src={img.src}
                            alt={img.alt}
                            sizes="(max-width: 1024px) 45vw, 360px"
                            quality={100}
                            unoptimized
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {step
                  .replace(ascensionStep5Lead, "")
                  .replace(ascensionStep5Mid, "")
                  .replace(ascensionStep5End, "")
                  .trim().length > 0 && (
                  <p className="mt-2 text-gray-300">
                    {step
                      .replace(ascensionStep5Lead, "")
                      .replace(ascensionStep5Mid, "")
                      .replace(ascensionStep5End, "")
                      .trim()}
                  </p>
                )}
              </>
            ) : (
              step
                .replace(ascensionStep5Lead, "")
                .replace(ascensionStep5Mid, "")
                .trim().length > 0 && (
                <p className="mt-2 text-gray-300">
                  {step
                    .replace(ascensionStep5Lead, "")
                    .replace(ascensionStep5Mid, "")
                    .trim()}
                </p>
              )
            )}
          </>
        ) : (
          step.replace(ascensionStep5Lead, "").trim().length > 0 && (
            <p className="mt-2 text-gray-300">{step.replace(ascensionStep5Lead, "").trim()}</p>
          )
        )}
      </>
    );
  }

  return null;
}
