import { interpolate } from "remotion";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import type { CSSProperties } from "react";

const poppins = loadPoppins("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});
const jetBrainsMono = loadJetBrainsMono("normal", {
  weights: ["400", "600"],
  subsets: ["latin"],
});

export const cream = "#F5F1EB";
export const espresso = "#1A1715";
export const botanical = "#1F3D24";
export const peach = "#F3D5C0";

export function clamped(
  frame: number,
  input: number[],
  output: number[],
): number {
  return interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function centerStyle(width: number, height: number): CSSProperties {
  return {
    position: "absolute",
    left: width / 2,
    top: height / 2,
    transform: "translate(-50%, -50%)",
  };
}

export const waitForPromoFonts = () => Promise.all([
  poppins.waitUntilDone(),
  jetBrainsMono.waitUntilDone(),
]);
export const mono = `"${jetBrainsMono.fontFamily}", "Courier New", monospace`;
export const sans = `"${poppins.fontFamily}", Arial, sans-serif`;
