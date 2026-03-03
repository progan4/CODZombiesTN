import type { ReactNode } from "react";
import ExpandableImage from "@/components/ExpandableImage";
import cotdEE1 from "@/app/EESteps/COTDEE1.jpg";
import cotdEE21 from "@/app/EESteps/COTDEE2.1.jpg";
import cotdEE22 from "@/app/EESteps/COTDEE2.2.jpg";
import cotdEE23 from "@/app/EESteps/COTDEE2.3.jpg";
import cotdEE31 from "@/app/EESteps/COTDEE3.1.jpg";
import cotdEE32 from "@/app/EESteps/COTDEE3.2.jpg";
import cotdEE33 from "@/app/EESteps/COTDEE3.3.jpg";
import cotdEE34 from "@/app/EESteps/COTDEE3.4.jpg";
import cotdEE41 from "@/app/EESteps/COTDEE4.1.jpg";
import cotdEE42 from "@/app/EESteps/COTDEE4.2.jpg";
import cotdEE43 from "@/app/EESteps/COTD4.3.jpg";
import cotdEE44 from "@/app/EESteps/COTD4.4.jpg";
import cotdEE51 from "@/app/EESteps/COTDEE5.1.jpg";
import cotdEE52 from "@/app/EESteps/COTDEE5.2.jpg";
import cotdEE53 from "@/app/EESteps/COTDEE5.3.jpg";
import cotdEE54 from "@/app/EESteps/COTDEE5.4.jpg";
import cotdEE61 from "@/app/EESteps/COTDEE6.1.jpg";
import cotdEE62 from "@/app/EESteps/COTDEE6.2.jpg";
import cotdEE71 from "@/app/EESteps/COTDEE7.1.jpg";
import cotdEE72 from "@/app/EESteps/COTDEE7.2.jpg";
import cotdEE73 from "@/app/EESteps/COTDEE7.3.jpg";
import cotdEE74 from "@/app/EESteps/COTDEE7.4.jpg";
import cotdEE9 from "@/app/EESteps/COTDEE9.jpg";
import cotdEE10 from "@/app/EESteps/COTDEE10.jpg";

const cotdStep2Tail =
  "Insert it beside the door, then knife the panel again to continue.";

export default function renderCotdMainStepContent(
  step: string,
  stepIndex: number
): ReactNode | null {
  if (stepIndex === 0) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={cotdEE1}
              alt="Call of the Dead Step 1 power switch location"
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
        {step.replace(cotdStep2Tail, "").trim()}
        <p className="mt-2 text-gray-300">Possible Locations:</p>
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>On the ground next to a locker.</li>
          <li>Behind batteries next to the 115 meteorite.</li>
          <li>On the table beside PhD Flopper.</li>
        </ul>
        <p className="mt-2 text-gray-300">{cotdStep2Tail}</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-blue-400/50 bg-blue-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: cotdEE21, alt: "Call of the Dead Step 2 fuse location near locker" },
              { src: cotdEE22, alt: "Call of the Dead Step 2 fuse location behind batteries" },
              { src: cotdEE23, alt: "Call of the Dead Step 2 fuse panel beside vault door" },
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
      </>
    );
  }

  if (stepIndex === 2) {
    return (
      <>
        {step}
        <p className="mt-2 text-gray-300">Locations:</p>
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            Directly across from the vault door.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE31}
                  alt="Call of the Dead Step 3 generator directly across from vault door"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Over the railing in the water by Double Tap.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE32}
                  alt="Call of the Dead Step 3 generator over the railing by Double Tap"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In between some ice shelves in the middle of the ship.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE33}
                  alt="Call of the Dead Step 3 generator between ice shelves"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Outside the map next to a window by Stamin-Up.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE34}
                  alt="Call of the Dead Step 3 generator outside map by Stamin-Up window"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
      </>
    );
  }

  if (stepIndex === 3) {
    return (
      <>
        {step}
        <p className="mt-2 text-gray-300">Locations:</p>
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            On the ramp connecting the 2 halves of the ship.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE41}
                  alt="Call of the Dead Step 4 vodka location on the connecting ramp"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Next to the Mystery Box above PhD Flopper.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE42}
                  alt="Call of the Dead Step 4 vodka location next to Mystery Box above PhD Flopper"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Above to the right of the MPL Wall Buy.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE43}
                  alt="Call of the Dead Step 4 vodka location above and right of MPL wall buy"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the staircase leading from the Mystery Box above PhD Flopper, to the room with PhD
            Flopper.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE44}
                  alt="Call of the Dead Step 4 vodka location on staircase near PhD Flopper"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
      </>
    );
  }

  if (stepIndex === 4) {
    return (
      <>
        {step}
        <p className="mt-2 text-gray-300">Locations / Correct Order:</p>
        <ul className="mt-2 ml-2 space-y-3 text-gray-300">
          <li>
            <span className="font-semibold text-blue-200">5-1:</span> Underneath the power room,
            on top of an electrical cabinet on the right side.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE51}
                  alt="Call of the Dead Step 5 radio under power room on electrical cabinet"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">5-2:</span> To the right of Stamin-Up,
            on top of a barrel.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE52}
                  alt="Call of the Dead Step 5 radio to the right of Stamin-Up on a barrel"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">5-3:</span> To the right of the exit to
            the zip-line, the radio is on its side inside a shipping container.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE53}
                  alt="Call of the Dead Step 5 radio near zip-line exit inside shipping container"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">5-4:</span> On top of a cabinet
            underneath the stairs next to the vault.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE54}
                  alt="Call of the Dead Step 5 radio on cabinet under stairs near vault"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
      </>
    );
  }

  if (stepIndex === 5) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={cotdEE61}
              alt="Call of the Dead Step 6 panel interaction near vault"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          Then go to the 3 levers to the right of it. Pull the left handle once, and the
          right-most handle 3 times.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={cotdEE62}
              alt="Call of the Dead Step 6 three lever console sequence"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">The ship&apos;s foghorn should go off after.</p>
      </>
    );
  }

  if (stepIndex === 6) {
    return (
      <>
        {step}
        <p className="mt-2 text-gray-300">Locations / Correct Order:</p>
        <ul className="mt-2 ml-2 space-y-3 text-gray-300">
          <li>
            <span className="font-semibold text-blue-200">7-1:</span> To the right of the AK-74u
            Wall Buy, at the water&apos;s edge.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE71}
                  alt="Call of the Dead Step 7 foghorn near AK-74u at water's edge"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">7-2:</span> Around the right corner after
            sliding down to Speed Cola.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE72}
                  alt="Call of the Dead Step 7 foghorn around right corner near Speed Cola slide path"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">7-3:</span> To the left of the AK-74u
            Wall Buy, at the base of the building.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE73}
                  alt="Call of the Dead Step 7 foghorn left of AK-74u at base of building"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            <span className="font-semibold text-blue-200">7-4:</span> Straight ahead after sliding
            down to Speed Cola.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
                <ExpandableImage
                  src={cotdEE74}
                  alt="Call of the Dead Step 7 foghorn straight ahead after Speed Cola slide"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
      </>
    );
  }

  if (stepIndex === 7) {
    return (
      <>
        {step}
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>Yellow</li>
          <li>Orange</li>
          <li>Blue</li>
          <li>Purple</li>
        </ul>
        <p className="mt-2 text-gray-300">
          You will have to turn each dial to the correct number, but turning one dial will also
          turn the dial beneath it.
        </p>
        <p className="mt-4 text-gray-300">Best Order:</p>
        <ul className="mt-2 ml-2 space-y-3 text-gray-300">
          <li>
            <span className="font-semibold text-blue-200">8-1:</span> Turn the yellow dial to 2.
          </li>
          <li>
            <span className="font-semibold text-blue-200">8-2:</span> Turn the blue dial until
            orange is at 7.
          </li>
          <li>
            <span className="font-semibold text-blue-200">8-3:</span> Turn the purple dial to 6.
          </li>
          <li>
            <span className="font-semibold text-blue-200">8-4:</span> Turn the orange dial until
            blue is at 4.
          </li>
          <li>
            <span className="font-semibold text-blue-200">8-5:</span> Turn the yellow dial to 2.
          </li>
        </ul>
      </>
    );
  }

  if (stepIndex === 8) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={cotdEE9}
              alt="Call of the Dead Step 9 V-R11 human conversion in lighthouse"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 9) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={cotdEE10}
              alt="Call of the Dead Step 10 Vril Device drop and staircase area"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          Knife the fuse box one last time after hearing Richtofen&apos;s dialogue, and send the
          crew to Paradise.
        </p>
      </>
    );
  }

  return null;
}
