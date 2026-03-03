import type { ReactNode } from "react";
import ExpandableImage from "@/components/ExpandableImage";
import slEE1 from "@/app/EESteps/SLEE1.jpg";
import slEE21 from "@/app/EESteps/SLEE2..1.jpg";
import slEE22 from "@/app/EESteps/SLEE2.2.jpg";
import slEE23 from "@/app/EESteps/SLEE2.3.jpg";
import slEE24 from "@/app/EESteps/SLEE2.4.jpg";
import slEE31 from "@/app/EESteps/SLEE3.1.jpg";
import slEE32 from "@/app/EESteps/SLEE3.2.jpg";
import slEE41 from "@/app/EESteps/SLEE4.1.png";
import slEE42 from "@/app/EESteps/SLEE4.2.jpg";
import slEE43 from "@/app/EESteps/SLEE4.3.jpg";
import slEE44 from "@/app/EESteps/SLEE4.4.jpg";
import slEE5 from "@/app/EESteps/SLEE5.jpg";
import slEE61 from "@/app/EESteps/SLEE6.1.jpg";
import slEE62 from "@/app/EESteps/SLEE6.2.jpg";
import slEE63 from "@/app/EESteps/SLEE6.3.jpg";
import slEE64 from "@/app/EESteps/SLEE6.4.jpg";
import slEE71 from "@/app/EESteps/SLEE7.1.jpg";
import slEE72 from "@/app/EESteps/SLEE7.2.jpg";
import slEE81 from "@/app/EESteps/SLEE8.1.jpg";
import slEE82 from "@/app/EESteps/SLEE8.2.jpg";
import slEE83 from "@/app/EESteps/SLEE8.3.jpg";
import slEE91 from "@/app/EESteps/SLEE9.1.jpg";
import slEE92 from "@/app/EESteps/SLEE9.2.jpg";
import slEE93 from "@/app/EESteps/SLEE9.3.jpg";
import slEE94 from "@/app/EESteps/SLEE9.4.jpg";
import slEE95 from "@/app/EESteps/SLEE9.5.jpg";
import slEE96 from "@/app/EESteps/SLEE9.6.jpg";
import slEE97 from "@/app/EESteps/SLEE9.7.jpg";
import slEE98 from "@/app/EESteps/SLEE9.8.jpg";
import slEE99 from "@/app/EESteps/SLEE9.9.jpg";
import slEE910 from "@/app/EESteps/SLEE9.10.jpg";
import slEE911 from "@/app/EESteps/SLEE9.11.jpg";
import slEE912 from "@/app/EESteps/SLEE9.12.jpg";
import slEE913 from "@/app/EESteps/SLEE9.13.jpg";
import slEE101 from "@/app/EESteps/SLEE10.1.jpg";
import slEE102 from "@/app/EESteps/SLEE10.2.jpg";
import slEE103 from "@/app/EESteps/SLEE10.3.jpg";
import slEE104 from "@/app/EESteps/SLEE10.4.jpg";
import slEE111 from "@/app/EESteps/SLEE11.1.jpg";
import slEE112 from "@/app/EESteps/SLEE11.2.jpg";
import slEE113 from "@/app/EESteps/SLEE11.3.jpg";
import slEE114 from "@/app/EESteps/SLEE11.4.jpg";
import slEE115 from "@/app/EESteps/SLEE11.5.jpg";
import slEE116 from "@/app/EESteps/SLEE11.6.jpg";
import slEE117 from "@/app/EESteps/SLEE11.7.jpg";
import slEE118 from "@/app/EESteps/SLEE11.8.jpg";
import slEE119 from "@/app/EESteps/SLEE11.9.jpg";
import slEE1110 from "@/app/EESteps/SLEE11.10.jpg";
import slEE121 from "@/app/EESteps/SLEE12.1.jpg";
import slEE122 from "@/app/EESteps/SLEE12.2.jpg";
import slEE123 from "@/app/EESteps/SSEE12.3.jpg";
import slEE124 from "@/app/EESteps/SLEE12.4.jpg";
import slEE125 from "@/app/EESteps/SLEE12.5.jpg";

export default function renderShangMainStepContent(
  step: string,
  stepIndex: number
): ReactNode | null {
  if (stepIndex === 0) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE1}
              alt="Shangri-La Step 1 power room with wooden wheels"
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
        Open Pack-a-Punch access by standing on the four rotating pressure plates near statues
        around the map:
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            In spawn.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE21}
                  alt="Shangri-La Step 2 pressure plate in spawn"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the tunnel going into the underground cavern, second door on the right of the
            spawn, while facing PaP.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE22}
                  alt="Shangri-La Step 2 pressure plate in tunnel toward underground cavern"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            After the wooden bridge.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE23}
                  alt="Shangri-La Step 2 pressure plate after the wooden bridge"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Between the two power levers.
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE24}
                  alt="Shangri-La Step 2 pressure plate between the two power levers"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-2 text-gray-300">
          Each plates will prevent a quarter of the statue to stop spinning. Once the statue is
          immobile, a countdown will begin and the Pack-a-Punch willl be accessible. When the
          timer is finished, water will push player out of the PaP area and the staircase will
          disappear.
        </p>
      </>
    );
  }

  if (stepIndex === 2) {
    return (
      <>
        {step}
        <div className="mt-3 overflow-hidden rounded-xl border border-emerald-400/50 bg-emerald-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: slEE31, alt: "Shangri-La Step 3 Eclipse button near tunnel side" },
              { src: slEE32, alt: "Shangri-La Step 3 Eclipse sky effect and crystal state" },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-emerald-400/50" aria-hidden />}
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

  if (stepIndex === 3) {
    return (
      <>
        <p className="whitespace-pre-line">
          {(() => {
            const marker = "Player 1 moves away from any tiles";
            const [before, after] = step.split(marker);
            if (after === undefined) return step;
            return (
              <>
                {before}
                <span className="font-semibold text-emerald-200">{marker}</span>
                {after}
              </>
            );
          })()}
        </p>
        <div className="mt-3 overflow-hidden rounded-xl border border-emerald-400/50 bg-emerald-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: slEE42, alt: "Shangri-La Step 4 matching tile area overview" },
              { src: slEE43, alt: "Shangri-La Step 4 matching symbol plate close-up" },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-emerald-400/50" aria-hidden />}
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
        <p className="mt-2 text-gray-300">Symbols:</p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE41}
              alt="Shangri-La Step 4 stone tile symbol chart"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          Once all stone tiles have disappeared, a sound should play, and a focusing crystal will
          raise above the brick construction.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE44}
              alt="Shangri-La Step 4 focusing crystal raised above brick construction"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 4) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE5}
              alt="Shangri-La Step 5 pressure plate at water slide bottom"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 5) {
    const lead = "At the waterfall area, knock the crystal down with an explosive or ray gun.";
    if (!step.includes(lead)) return step;
    const rest = step.replace(lead, "").trim();
    return (
      <>
        <p>{lead}</p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE61}
              alt="Shangri-La Step 6 waterfall crystal location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        {rest && <p className="mt-2 text-gray-300">{rest}</p>}
        {rest && (
          <div className="mt-3 overflow-hidden rounded-xl border border-emerald-400/50 bg-emerald-400/10 p-2">
            <div className="flex items-stretch">
              {[
                { src: slEE62, alt: "Shangri-La Step 6 crystal lodged on geyser route" },
                { src: slEE63, alt: "Shangri-La Step 6 activate crystal by standing on it" },
                { src: slEE64, alt: "Shangri-La Step 6 projected crystal tower result" },
              ].map((img, index) => (
                <div key={img.alt} className="flex flex-1 items-stretch">
                  {index > 0 && <div className="mx-2 w-px bg-emerald-400/50" aria-hidden />}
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
      </>
    );
  }

  if (stepIndex === 6) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE71}
              alt="Shangri-La Step 7 napalm zombie near gas leak"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          Once done, you can kill the napalm zombie and go back to the valve. There is a lever
          besides it, push it down to complete the step.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE72}
              alt="Shangri-La Step 7 lever beside the valve"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          Note: This step needs to be done during a single eclipse phase (5 min).
        </p>
      </>
    );
  }

  if (stepIndex === 7) {
    return (
      <>
        {step}
        <div className="mt-3 overflow-hidden rounded-xl border border-emerald-400/50 bg-emerald-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: slEE81, alt: "Shangri-La Step 8 mine hole setup in waterfall tunnel" },
              { src: slEE82, alt: "Shangri-La Step 8 charged wall hole after mine detonation" },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-emerald-400/50" aria-hidden />}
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
        <p className="mt-2 text-gray-300">
          Once the holes are filled up, go on the water, a button can be pressed on the brick wall
          in the middle of the pool. Press it.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE83}
              alt="Shangri-La Step 8 button on brick wall in middle of pool"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-2 text-gray-300">
          If done correctly, Eclipse should end and a new crystal will emerge above the mud maze.
        </p>
      </>
    );
  }

  if (stepIndex === 8) {
    return (
      <>
        {step}
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            In the spawning room, left to the Pack-a-Punch staircase
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE91}
                  alt="Shangri-La Step 9 panel in spawning room left of Pack-a-Punch staircase"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the spawning room, facing the door right to Quick-Revive
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE92}
                  alt="Shangri-La Step 9 panel in spawning room facing door right of Quick-Revive"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the spawning room, right in front of the previous one
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE93}
                  alt="Shangri-La Step 9 panel in spawning room right in front of the previous one"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the spawning room, facing the door leading to the cart
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE94}
                  alt="Shangri-La Step 9 panel in spawning room facing door leading to the cart"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the spawning room, right in front of the previous tile
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE95}
                  alt="Shangri-La Step 9 panel in spawning room right in front of the previous tile"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the room with the cart and Brock and Garry&apos;s brick prison, on a wall facing
            the spawn
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE96}
                  alt="Shangri-La Step 9 panel in cart room on wall facing spawn"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the room with the cart and Brock and Garry&apos;s brick prison, next to a gong
            near the minecart
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE97}
                  alt="Shangri-La Step 9 panel in cart room next to gong near minecart"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the power room, at the left of the left power switch
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE98}
                  alt="Shangri-La Step 9 panel in power room left of the left power switch"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the room between the waterfall pool and the power generators room, on a wall
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE99}
                  alt="Shangri-La Step 9 panel between waterfall pool and power generators room on wall"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the room between the waterfall pool and the power generators room, on a wall before
            the small stairs
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE910}
                  alt="Shangri-La Step 9 panel between waterfall pool and power generators room before small stairs"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the area between the wooden bridge and the mud maze, on the far left when coming
            from the bridge
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE911}
                  alt="Shangri-La Step 9 panel between wooden bridge and mud maze far left from bridge"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the mud maze, on the right when you are heading to the water slide
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE912}
                  alt="Shangri-La Step 9 panel in mud maze on right toward water slide"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-3 text-gray-300">
          Once done, head back to the minecart located above the area with Brock and Garry&apos;s
          brick prison. You should see a wooden teepee. Destroy it with an explosive. If done
          correctly, you should have come back to the present.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE913}
              alt="Shangri-La Step 9 wooden teepee near minecart above Brock and Garry brick prison"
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
        <p className="whitespace-pre-line">{step}</p>
        <p className="mt-3 text-gray-300">Facing the Mud Maze from spawn:</p>
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            Set the dial on the far right to [I•
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE101}
                  alt="Shangri-La Step 10 far right dial set to 16"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Set the dial directly on your right from spawn to •
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE102}
                  alt="Shangri-La Step 10 dial directly right from spawn set to 1"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Set the dial on the far left to •••
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE103}
                  alt="Shangri-La Step 10 far left dial set to 3"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Set the dial immediately on your left from spawn to ••••
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE104}
                  alt="Shangri-La Step 10 dial immediately left from spawn set to 4"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-2 text-gray-300">If done correctly, the Eclipse Phase will end.</p>
      </>
    );
  }

  if (stepIndex === 10) {
    return (
      <>
        <p className="whitespace-pre-line">{step}</p>
        <ul className="mt-2 list-disc pl-6 text-gray-300">
          <li>
            Near Brock and Garry&apos;s brick prison and the tunnel entrance
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE111}
                  alt="Shangri-La Step 11 gong near Brock and Garry brick prison and tunnel entrance"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            In the same area, in front of the tunnel entrance
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE112}
                  alt="Shangri-La Step 11 gong in front of the tunnel entrance"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the left of the minecart entrance
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE113}
                  alt="Shangri-La Step 11 gong on the left of the minecart entrance"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Next to a wallbuy location, in the spawning room
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE114}
                  alt="Shangri-La Step 11 gong next to a wallbuy location in the spawning room"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Right on your left, when entering the mud maze from the spawning room
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE115}
                  alt="Shangri-La Step 11 gong on your left when entering the mud maze from the spawning room"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On your right, before leaving the mud maze
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE116}
                  alt="Shangri-La Step 11 gong on your right before leaving the mud maze"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            On the far right, after the mud maze, before the wooden bridge
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE117}
                  alt="Shangri-La Step 11 gong on the far right after the mud maze before the wooden bridge"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
          <li>
            Right on your right side after the wooden bridge
            <div className="mt-3 max-w-lg">
              <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
                <ExpandableImage
                  src={slEE118}
                  alt="Shangri-La Step 11 gong on your right side after the wooden bridge"
                  sizes="(max-width: 1024px) 60vw, 480px"
                  quality={100}
                  unoptimized
                />
              </div>
            </div>
          </li>
        </ul>
        <p className="mt-3 text-gray-300">
          When all correct gongs are activated, the crystals will glow yellow.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE119}
              alt="Shangri-La Step 11 shooting crystal with the Fractalizer"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-3 text-gray-300">
          To continue, you need the Fractalizer (The PaP-ed version of the 31-79 JGb 215). Someone
          should stand bellow the crystal with the dynamite while someone else should shoot the
          crystal with the Fractalizer. The ray will bounce on the crystals until it hit the
          dynamite making it drop. You will need to catch it before it touch the ground.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE1110}
              alt="Shangri-La Step 11 Fractalizer crystal close-up"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 11) {
    return (
      <>
        <p className="whitespace-pre-line">{step}</p>
        <div className="mt-3 overflow-hidden rounded-xl border border-emerald-400/50 bg-emerald-400/10 p-2">
          <div className="flex items-stretch">
            {[
              { src: slEE121, alt: "Shangri-La Step 12 shooting Fractalizer beam from mud maze" },
              { src: slEE122, alt: "Shangri-La Step 12 beam hitting the 115 meteorite above main temple" },
            ].map((img, index) => (
              <div key={img.alt} className="flex flex-1 items-stretch">
                {index > 0 && <div className="mx-2 w-px bg-emerald-400/50" aria-hidden />}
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
        <p className="mt-3 text-gray-300">
          Move up the stairs, the PaP will be missing and a dialog will play. You will have to
          place the dynamite in the wall&apos;s hole. Once ended, water will push you away.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE123}
              alt="Shangri-La Step 12 stairway to Pack-a-Punch area after placing dynamite"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-3 whitespace-pre-line text-gray-300">
          Now, activate the PaP opening sequence, as you would normally do it. The wall behind the
          machine will be gone, revealing an altar with RICHTOFEN written in it&apos;s front and the
          Focusing stone hovering above it. Pick it up to complete the easter egg. Congratulations!
          {"\n\n"}(Note that only the one picking up the stone will have the perma perks, but
          everyone will have the achievement.)
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE124}
              alt="Shangri-La Step 12 altar revealed behind Pack-a-Punch"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
        <p className="mt-3 text-gray-300">
          Once the easter egg is done, you can do it again in the same game, in order to get more
          focusing stones. To do so, simply interact with the radio that appeared in the spawning
          area, beneath Pack-a-Punch stairs.
        </p>
        <div className="mt-3 max-w-lg">
          <div className="overflow-hidden rounded-lg border border-emerald-400/50 bg-emerald-400/10 p-2">
            <ExpandableImage
              src={slEE125}
              alt="Shangri-La Step 12 radio beneath Pack-a-Punch stairs"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
              unoptimized
            />
          </div>
        </div>
      </>
    );
  }

  return null;
}
