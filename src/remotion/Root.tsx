import { Composition } from "remotion";
import { BicaPromo } from "./BicaPromo";

const durationInFrames = 90 * 60;

export function RemotionRoot() {
  return (
    <>
      <Composition
        id="BicaPromo"
        component={BicaPromo}
        durationInFrames={durationInFrames}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="BicaPromoVertical"
        component={BicaPromo}
        durationInFrames={durationInFrames}
        fps={60}
        width={1080}
        height={1920}
      />
    </>
  );
}
