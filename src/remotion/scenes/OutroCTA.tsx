import { Clock3, MapPin, MessageCircle, MousePointer2 } from "lucide-react";
import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { botanical, clamped, cream, peach, sans } from "./shared";

export function OutroCTA() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const portrait = height > width;
  const headlineSpring = spring({
    frame: frame - 12,
    fps,
    config: { mass: 0.72, stiffness: 235, damping: 17 },
  });
  const logoSpring = spring({
    frame: frame - 110,
    fps,
    config: { mass: 0.8, stiffness: 220, damping: 16 },
  });
  const detailsSpring = spring({
    frame: frame - 245,
    fps,
    config: { mass: 0.82, stiffness: 200, damping: 18 },
  });
  const hoursSpring = spring({
    frame: frame - 365,
    fps,
    config: { mass: 0.82, stiffness: 210, damping: 18 },
  });
  const contactSpring = spring({
    frame: frame - 500,
    fps,
    config: { mass: 0.76, stiffness: 260, damping: 16 },
  });
  const buttonX = portrait ? width * 0.5 : width * 0.295;
  const buttonY = portrait ? height * 0.79 : height * 0.835;
  const cursorX = interpolate(frame, [0, 545, 590, 598, 610], [width * 1.08, buttonX, buttonX, buttonX, buttonX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, [0, 545, 590, 598, 610], [height * 0.92, buttonY, buttonY, buttonY, buttonY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const clickScale = frame >= 590 && frame <= 598 ? 0.88 : 1;
  const logoScale = 0.9 + logoSpring * 0.1;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: botanical, color: cream }}>
      <div
        style={{
          position: "absolute",
          right: portrait ? "-48%" : "-17%",
          top: portrait ? "32%" : "-38%",
          width: portrait ? "90%" : "74%",
          height: portrait ? "90%" : "178%",
          borderRadius: "50%",
          backgroundColor: peach,
          transform: `rotate(${portrait ? -9 : -17}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "9%" : "13%",
          color: peach,
          fontFamily: sans,
          fontSize: portrait ? 12 : 15,
          fontWeight: 600,
          letterSpacing: ".16em",
          opacity: clamped(frame, [0, 20], [0, 1]),
        }}
      >
        BICA MAPUTO · COFFEE + FRESH FRUIT
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "15%" : "22%",
          width: portrait ? "86%" : "55%",
          fontFamily: sans,
          fontSize: portrait ? width * 0.12 : width * 0.066,
          fontWeight: 700,
          letterSpacing: "-.075em",
          lineHeight: 0.92,
          opacity: headlineSpring,
          transform: `translateY(${(1 - headlineSpring) * 65}px)`,
        }}
      >
        Good coffee<br />
        <span style={{ color: peach }}>has an<br />address.</span>
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "50%" : "73%",
          top: portrait ? "43%" : "24%",
          width: portrait ? width * 0.34 : width * 0.22,
          aspectRatio: "1",
          display: "grid",
          placeItems: "center",
          borderRadius: "50%",
          backgroundColor: "#fff",
          boxShadow: "0 25px 70px rgba(0,0,0,.14)",
          opacity: logoSpring,
          transform: `translate(-50%, -50%) scale(${logoScale})`,
        }}
      >
        <Img
          src={staticFile("brand/logo.png")}
          style={{
            width: "72%",
            height: "72%",
            objectFit: "contain",
            borderRadius: "50%",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "53%" : "56%",
          width: portrait ? "86%" : "51%",
          padding: portrait ? "17px 18px" : "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 13,
          borderRadius: portrait ? 20 : 24,
          backgroundColor: "#fff",
          color: "#1A1715",
          fontFamily: sans,
          boxShadow: "0 20px 50px rgba(0,0,0,.16)",
          opacity: detailsSpring,
          transform: `translateY(${(1 - detailsSpring) * 36}px)`,
        }}
      >
        <div style={{ width: portrait ? 38 : 44, height: portrait ? 38 : 44, display: "grid", placeItems: "center", flex: "0 0 auto", borderRadius: 99, backgroundColor: "#E9F0E7", color: "#2E5A36" }}>
          <MapPin size={portrait ? 20 : 23} />
        </div>
        <div>
          <div style={{ fontSize: portrait ? 15 : 20, fontWeight: 700, letterSpacing: "-.04em" }}>
            657 Av. Julius Nyerere
          </div>
          <div style={{ marginTop: 4, color: "#756B63", fontSize: portrait ? 11 : 13 }}>
            Inside Mundo's Maputo · Maputo 1000
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "66%" : "68%",
          width: portrait ? "86%" : "51%",
          padding: portrait ? "14px 18px" : "16px 24px",
          display: "flex",
          alignItems: "center",
          gap: 13,
          borderRadius: portrait ? 20 : 24,
          backgroundColor: "#1A1715",
          color: cream,
          fontFamily: sans,
          opacity: hoursSpring,
          transform: `translateY(${(1 - hoursSpring) * 30}px)`,
        }}
      >
        <Clock3 size={portrait ? 20 : 22} />
        <div style={{ fontSize: 14, lineHeight: 1.5 }}>
          Mon to Fri: 07:00 to 19:00 · Sat: 08:00 to 20:00 · Sun: 08:00 to 18:00
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "78%" : "81%",
          width: portrait ? "86%" : width * 0.43,
          padding: portrait ? "14px 18px" : "17px 24px",
          display: "flex",
          alignItems: "center",
          gap: 11,
          borderRadius: 999,
          backgroundColor: peach,
          color: "#1A1715",
          fontFamily: sans,
          fontSize: portrait ? 13 : 17,
          fontWeight: 700,
          letterSpacing: ".04em",
          justifyContent: "center",
          boxShadow: "0 14px 30px rgba(0,0,0,.16)",
          opacity: contactSpring,
          transform: `translateY(${(1 - contactSpring) * 32}px) scale(${contactSpring})`,
        }}
      >
        <MessageCircle size={portrait ? 18 : 21} />
        WHATSAPP · +258 84 399 0117
      </div>
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          zIndex: 5,
          color: "#1A1715",
          filter: "drop-shadow(0 2px 3px rgba(0,0,0,.22))",
          transform: `rotate(-10deg) scale(${clickScale})`,
        }}
      >
        <MousePointer2 size={portrait ? 40 : 46} fill="#fff" strokeWidth={2.1} />
      </div>
    </div>
  );
}
