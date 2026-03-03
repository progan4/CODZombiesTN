import type { ReactNode } from "react";
import ExpandableImage from "@/components/ExpandableImage";
import drSt2 from "@/app/EESteps/DRSt2.jpg";
import drSt3 from "@/app/EESteps/DRSt3.jpg";
import drSt4 from "@/app/EESteps/DRSt4.jpg";
import drSt5 from "@/app/EESteps/DRSt5.jpg";
import drSt6 from "@/app/EESteps/DRSt6.jpg";

export default function renderDerRieseMainStepContent(
  step: string,
  stepIndex: number
): ReactNode | null {
  if (stepIndex === 1) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-md">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={drSt2}
              alt="Der Riese Fly Trap step 2 location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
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
        <div className="mt-3 max-w-md">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={drSt3}
              alt="Der Riese Fly Trap step 3 location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 3) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-md">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={drSt4}
              alt="Der Riese Fly Trap step 4 location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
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
        <div className="mt-3 max-w-md">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={drSt5}
              alt="Der Riese Fly Trap step 5 location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
            />
          </div>
        </div>
      </>
    );
  }

  if (stepIndex === 5) {
    return (
      <>
        {step}
        <div className="mt-3 max-w-md">
          <div className="overflow-hidden rounded-lg border border-blue-400/50 bg-blue-400/10 p-2">
            <ExpandableImage
              src={drSt6}
              alt="Der Riese Fly Trap step 6 location"
              sizes="(max-width: 1024px) 60vw, 480px"
              quality={100}
            />
          </div>
        </div>
      </>
    );
  }

  return null;
}
