import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { centerStyle, clamped, cream, espresso, sans } from "./shared";

const firstLine = ["Maputo's", "best", "coffee..."];
const secondLine = ["Deserved", "more", "than", "a", "static", "Instagram", "bio."];

export function Hook() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const portrait = height > width;
  const firstWordSize = portrait ? width * 0.095 : width * 0.075;
  const secondWordSize = portrait ? width * 0.063 : width * 0.052;
  const logoSpring = spring({
    frame: frame - 275,
    fps,
    config: { mass: 0.8, stiffness: 220, damping: 14 },
  });
  const zoom = interpolate(frame, [402, 479], [1, 6.8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const firstOpacity = clamped(frame, [0, 12, 104, 124], [0, 1, 1, 0]);
  const secondOpacity = clamped(frame, [125, 145, 245, 270], [0, 1, 1, 0]);
  const logoOpacity = clamped(frame, [275, 294], [0, 1]);
  const logoScale = logoSpring * zoom;
  const firstTop = portrait ? height * 0.2 : height * 0.23;
  const secondTop = portrait ? height * 0.34 : height * 0.39;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: cream, color: espresso }}>
      <div
        style={{
          ...centerStyle(width, height),
          width: "100%",
          height: "100%",
          opacity: logoOpacity,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile("brand/logo.png")}
          style={{
            position: "absolute",
            left: "50%",
            top: "52%",
            width: portrait ? width * 0.39 : height * 0.32,
            height: portrait ? width * 0.39 : height * 0.32,
            objectFit: "contain",
            transform: "translate(-50%, -50%)",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          top: firstTop,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          gap: portrait ? width * 0.025 : width * 0.018,
          opacity: firstOpacity,
          fontFamily: sans,
          fontSize: firstWordSize,
          fontWeight: 700,
          letterSpacing: "-0.065em",
          lineHeight: 0.98,
        }}
      >
        {firstLine.map((word, index) => {
          const pop = spring({
            frame: frame - index * 13,
            fps,
            config: { mass: 0.65, stiffness: 260, damping: 17 },
          });
          return (
            <span
              key={word}
              style={{
                display: "inline-block",
                opacity: pop,
                transform: `translateY(${(1 - pop) * 55}px) scale(${0.84 + pop * 0.16})`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          top: secondTop,
          left: portrait ? "8%" : "13%",
          width: portrait ? "84%" : "74%",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: portrait ? width * 0.018 : width * 0.012,
          rowGap: portrait ? 2 : 0,
          opacity: secondOpacity,
          fontFamily: sans,
          fontSize: secondWordSize,
          fontWeight: 500,
          letterSpacing: "-0.045em",
          lineHeight: 1.14,
          textAlign: "center",
        }}
      >
        {secondLine.map((word, index) => {
          const pop = spring({
            frame: frame - 88 - index * 7,
            fps,
            config: { mass: 0.72, stiffness: 250, damping: 18 },
          });
          return (
            <span
              key={`${word}-${index}`}
              style={{
                display: "inline-block",
                opacity: pop,
                transform: `translateY(${(1 - pop) * 32}px)`,
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? 40 : 72,
          bottom: portrait ? height * 0.11 : 82,
          color: "#2E5A36",
          fontFamily: sans,
          fontSize: portrait ? 18 : 20,
          fontWeight: 600,
          letterSpacing: "0.12em",
          opacity: clamped(frame, [310, 328, 438, 468], [0, 1, 1, 0]),
        }}
      >
        BICA MAPUTO · A BETTER WAY TO FIND US
      </div>
    </div>
  );
}
