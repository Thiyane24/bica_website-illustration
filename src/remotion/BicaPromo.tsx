import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AbsoluteFill, cancelRender, continueRender, delayRender, interpolate, Sequence, useCurrentFrame } from "remotion";
import { Hook } from "./scenes/Hook";
import { SliderShowcase } from "./scenes/SliderShowcase";
import { VibeScroll } from "./scenes/VibeScroll";
import { MenuReveal } from "./scenes/MenuReveal";
import { ReceiptFlow } from "./scenes/ReceiptFlow";
import { OutroCTA } from "./scenes/OutroCTA";
import { waitForPromoFonts } from "./scenes/shared";

const transitionFrames = 24;
const hookFrames = 480;
const sliderFrames = 1320;
const vibeFrames = 1080;
const menuFrames = 780;
const receiptFrames = 1020;
const outroFrames = 720;

function SceneTransition({
  sceneFrames,
  fadeOut,
  direction,
  children,
}: {
  sceneFrames: number;
  fadeOut: boolean;
  direction: 1 | -1;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  const fadeInOpacity = interpolate(frame, [0, transitionFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOutOpacity = fadeOut
    ? interpolate(frame, [sceneFrames, sceneFrames + transitionFrames], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 1;
  const translateX = interpolate(
    frame,
    [0, transitionFrames, sceneFrames, sceneFrames + transitionFrames],
    [direction * 30, 0, 0, direction * -30],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const scale = interpolate(
    frame,
    [0, transitionFrames, sceneFrames, sceneFrames + transitionFrames],
    [0.985, 1, 1, 0.985],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: Math.min(fadeInOpacity, fadeOutOpacity),
        transform: `translateX(${translateX}px) scale(${scale})`,
        transformOrigin: "center",
      }}
    >
      {children}
    </div>
  );
}

export function BicaPromo() {
  const [fontHandle] = useState(() => delayRender("Loading BICA promo fonts"));

  useEffect(() => {
    let active = true;
    void waitForPromoFonts()
      .then(() => {
        if (active) continueRender(fontHandle);
      })
      .catch((error: unknown) => {
        if (active) cancelRender(error);
      });
    return () => {
      active = false;
    };
  }, [fontHandle]);

  return (
    <AbsoluteFill style={{ backgroundColor: "#F5F1EB", overflow: "hidden" }}>
      <Sequence from={0} durationInFrames={hookFrames + transitionFrames} name="Hook">
        <SceneTransition sceneFrames={hookFrames} fadeOut direction={1}>
          <Hook />
        </SceneTransition>
      </Sequence>
      <Sequence from={hookFrames} durationInFrames={sliderFrames + transitionFrames} name="Drink slider">
        <SceneTransition sceneFrames={sliderFrames} fadeOut direction={-1}>
          <SliderShowcase />
        </SceneTransition>
      </Sequence>
      <Sequence from={hookFrames + sliderFrames} durationInFrames={vibeFrames + transitionFrames} name="Maputo vibe">
        <SceneTransition sceneFrames={vibeFrames} fadeOut direction={1}>
          <VibeScroll />
        </SceneTransition>
      </Sequence>
      <Sequence from={hookFrames + sliderFrames + vibeFrames} durationInFrames={menuFrames + transitionFrames} name="Menu">
        <SceneTransition sceneFrames={menuFrames} fadeOut direction={-1}>
          <MenuReveal />
        </SceneTransition>
      </Sequence>
      <Sequence from={hookFrames + sliderFrames + vibeFrames + menuFrames} durationInFrames={receiptFrames + transitionFrames} name="Live receipt">
        <SceneTransition sceneFrames={receiptFrames} fadeOut direction={1}>
          <ReceiptFlow />
        </SceneTransition>
      </Sequence>
      <Sequence from={hookFrames + sliderFrames + vibeFrames + menuFrames + receiptFrames} durationInFrames={outroFrames} name="BICA visit">
        <SceneTransition sceneFrames={outroFrames} fadeOut={false} direction={-1}>
          <OutroCTA />
        </SceneTransition>
      </Sequence>
    </AbsoluteFill>
  );
}
