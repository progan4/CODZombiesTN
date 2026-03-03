import type { ReactNode } from "react";

export type MainEeStepRenderer = (step: string, stepIndex: number) => ReactNode | null;

export default async function loadMainEeStepRenderer(
  eeId: string
): Promise<MainEeStepRenderer | null> {
  if (eeId === "cotd-main") {
    const module = await import("./CotdMainStepContent");
    return module.default;
  }

  if (eeId === "shangri-la-main" || eeId === "shangri-la-chronicles-main") {
    const module = await import("./ShangMainStepContent");
    return module.default;
  }

  if (eeId === "ascension-main") {
    const module = await import("./AscensionMainStepContent");
    return module.default;
  }

  if (eeId === "der-riese-main") {
    const module = await import("./DerRieseMainStepContent");
    return module.default;
  }

  return null;
}
