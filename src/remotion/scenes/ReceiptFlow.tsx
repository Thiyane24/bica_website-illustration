import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { Check, MousePointer2, Plus, Send } from "lucide-react";
import { clamped, cream, espresso, sans } from "./shared";

const products = [
  { name: "Avo Toast", detail: "Sourdough, avocado, poached eggs", price: 425 },
  { name: "Bica Croissant", detail: "Halloumi, jam, rocket, onion rings", price: 500 },
  { name: "Vietnamese Coffee", detail: "Condensed milk and ice", price: 280 },
];

const clickFrames = [280, 440, 600];

function receiptEdge(): string {
  const top: string[] = [];
  const bottom: string[] = [];
  for (let index = 0; index <= 24; index += 1) {
    const x = (index / 24) * 100;
    top.push(`${x}% ${index % 2 === 0 ? 0 : 1.2}%`);
    bottom.push(`${100 - x}% ${index % 2 === 0 ? 100 : 98.8}%`);
  }
  return `polygon(${top.join(", ")}, ${bottom.join(", ")})`;
}

export function ReceiptFlow() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const portrait = height > width;
  const selections = clickFrames.filter((clickFrame) => frame >= clickFrame).length;
  const receiptSpring = spring({
    frame: frame - 14,
    fps,
    config: { mass: 0.82, stiffness: 190, damping: 17 },
  });
  const menuWidth = portrait ? width * 0.9 : width * 0.52;
  const receiptWidth = portrait ? width * 0.78 : width * 0.31;
  const menuLeft = portrait ? width * 0.05 : width * 0.07;
  const menuTop = portrait ? height * 0.19 : height * 0.16;
  const receiptLeft = portrait ? width * 0.11 : width * 0.65;
  const receiptTop = portrait ? height * 0.52 : height * 0.12;
  const cardGap = portrait ? 12 : 18;
  const cardWidth = portrait ? menuWidth : (menuWidth - cardGap * 2) / 3;
  const clickTargets = products.map((_, index) => ({
    x: portrait
      ? menuLeft + menuWidth - 44
      : menuLeft + index * (cardWidth + cardGap) + cardWidth - 44,
    y: portrait
      ? menuTop + index * (118 + cardGap) + 60
      : menuTop + 254,
  }));
  const receiptButton = {
    x: receiptLeft + receiptWidth * 0.52,
    y: receiptTop + (portrait ? height * 0.14 : 285),
  };
  const cursorFrames = [0, 220, 280, 380, 440, 540, 600, 820, 860, 900];
  const cursorXValues = [
    width * 1.08,
    clickTargets[0].x,
    clickTargets[0].x,
    clickTargets[1].x,
    clickTargets[1].x,
    clickTargets[2].x,
    clickTargets[2].x,
    receiptButton.x,
    receiptButton.x,
    receiptButton.x,
  ];
  const cursorYValues = [
    height * 0.92,
    clickTargets[0].y,
    clickTargets[0].y,
    clickTargets[1].y,
    clickTargets[1].y,
    clickTargets[2].y,
    clickTargets[2].y,
    receiptButton.y,
    receiptButton.y,
    receiptButton.y,
  ];
  const cursorX = interpolate(frame, cursorFrames, cursorXValues, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const cursorY = interpolate(frame, cursorFrames, cursorYValues, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sendPulse = spring({
    frame: frame - 860,
    fps,
    config: { mass: 0.7, stiffness: 300, damping: 15 },
  });
  const totalCount = clamped(frame, [clickFrames[0], clickFrames[0] + 10, clickFrames[1], clickFrames[1] + 10, clickFrames[2], clickFrames[2] + 10], [0, 425, 425, 925, 925, 1205]);

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: cream, color: espresso }}>
      <div style={{ position: "absolute", left: portrait ? "6%" : "7%", top: portrait ? "5%" : "8%", fontFamily: sans }}>
        <div style={{ color: "#2E5A36", fontSize: portrait ? 15 : 17, fontWeight: 600, letterSpacing: ".12em" }}>ORDER SOMETHING GOOD</div>
        <div style={{ marginTop: 9, fontSize: portrait ? 42 : 50, fontWeight: 700, letterSpacing: "-.07em", lineHeight: 1 }}>A few BICA favourites</div>
      </div>
      <div
        style={{
          position: "absolute",
          left: menuLeft,
          top: menuTop,
          width: menuWidth,
          display: "grid",
          gridTemplateColumns: portrait ? "1fr" : "repeat(3, 1fr)",
          gap: portrait ? 12 : 18,
        }}
      >
        {products.map((product, index) => {
          const clicked = frame >= clickFrames[index];
          const cardPop = spring({
            frame: frame - index * 8,
            fps,
            config: { mass: 0.8, stiffness: 230, damping: 18 },
          });
          const clickPop = spring({
            frame: frame - clickFrames[index],
            fps,
            config: { mass: 0.55, stiffness: 350, damping: 12 },
          });
          return (
            <div
              key={product.name}
              style={{
                position: "relative",
                minHeight: portrait ? 118 : 286,
                padding: portrait ? "14px 16px" : "22px 18px",
                borderRadius: 16,
                backgroundColor: "#fff",
                boxShadow: "0 16px 38px rgba(26,23,21,.08)",
                opacity: cardPop,
                transform: `translateY(${(1 - cardPop) * 36}px) scale(${clicked ? 0.98 + clickPop * 0.02 : 1})`,
                display: portrait ? "grid" : "flex",
                gridTemplateColumns: portrait ? "1fr auto" : undefined,
                alignContent: "space-between",
              }}
            >
              <div>
                <div style={{ color: "#8D7D6E", fontFamily: '"JetBrains Mono", monospace', fontSize: portrait ? 10 : 11, letterSpacing: ".08em" }}>
                  {index === 0 ? "BREAKFAST" : index === 1 ? "DIY CROISSANTS" : "COLD DRINKS"}
                </div>
                <div style={{ marginTop: 11, fontFamily: sans, fontSize: portrait ? 19 : 23, fontWeight: 700, letterSpacing: "-.04em" }}>
                  {product.name}
                </div>
                <div style={{ marginTop: 6, color: "#71675F", fontFamily: sans, fontSize: portrait ? 12 : 13, lineHeight: 1.45 }}>
                  {product.detail}
                </div>
                <div style={{ marginTop: 11, fontFamily: '"JetBrains Mono", monospace', fontSize: portrait ? 15 : 17 }}>
                  {product.price} Mt
                </div>
              </div>
              <div
                style={{
                  alignSelf: portrait ? "center" : "flex-end",
                  justifySelf: "end",
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: portrait ? "9px 12px" : "10px 14px",
                  borderRadius: 999,
                  backgroundColor: clicked ? "#2E5A36" : "#1A1715",
                  color: "#fff",
                  fontFamily: sans,
                  fontSize: portrait ? 12 : 13,
                  fontWeight: 600,
                  transform: clicked ? `scale(${1 + Math.max(0, Math.sin((frame - clickFrames[index]) * 0.4)) * 0.035})` : "scale(1)",
                }}
              >
                {clicked ? <Check size={15} /> : <Plus size={15} />}
                {clicked ? "Added" : "Add"}
              </div>
              {clicked && frame - clickFrames[index] < 24 && (
                <div
                  style={{
                    position: "absolute",
                    right: 12,
                    bottom: 12,
                    width: 18,
                    height: 18,
                    borderRadius: 99,
                    backgroundColor: "#E69D24",
                    transform: `scale(${1 + Math.sin((frame - clickFrames[index]) / 24 * Math.PI)})`,
                    opacity: 1 - (frame - clickFrames[index]) / 24,
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: receiptLeft,
          top: receiptTop,
          width: receiptWidth,
          minHeight: portrait ? height * 0.39 : height * 0.78,
          padding: portrait ? "28px 30px 30px" : "32px 38px 35px",
          backgroundColor: "#FBF7EF",
          boxShadow: "0 28px 60px rgba(26,23,21,.18)",
          clipPath: receiptEdge(),
          transform: `translateY(${(1 - receiptSpring) * 90}px) rotate(${portrait ? 0 : 1.5}deg)`,
          fontFamily: '"JetBrains Mono", monospace',
          color: "#302820",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 12, paddingBottom: 15, borderBottom: "1px dashed rgba(48,40,32,.34)" }}>
          <Img src={staticFile("brand/logo.png")} style={{ width: portrait ? 42 : 48, height: portrait ? 42 : 48, objectFit: "contain" }} />
          <div style={{ textAlign: "left" }}>
            <div style={{ fontFamily: sans, fontSize: portrait ? 20 : 22, fontWeight: 700, letterSpacing: "-.05em" }}>BICA MAPUTO</div>
            <div style={{ marginTop: 2, fontSize: 10, letterSpacing: ".1em" }}>ORDER SUMMARY</div>
          </div>
        </div>
        <div style={{ padding: "14px 0 11px", borderBottom: "1px dashed rgba(48,40,32,.34)", fontSize: portrait ? 11 : 12 }}>
          {products.slice(0, selections).map((product, index) => {
            const rowPop = spring({
              frame: frame - clickFrames[index],
              fps,
              config: { mass: 0.65, stiffness: 320, damping: 17 },
            });
            return (
              <div key={product.name} style={{ display: "flex", justifyContent: "space-between", gap: 12, margin: "8px 0", opacity: rowPop, transform: `translateX(${(1 - rowPop) * 24}px)` }}>
                <span>1 x {product.name}</span>
                <span>{product.price} Mt</span>
              </div>
            );
          })}
          {selections === 0 && <div style={{ padding: "16px 0", textAlign: "center", color: "#8D7D6E" }}>Your order appears here</div>}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", padding: "14px 0 16px", fontSize: portrait ? 13 : 15, fontWeight: 600 }}>
          <span>SUBTOTAL</span>
          <span>{Math.round(totalCount).toLocaleString("en-US")} Mt</span>
        </div>
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 9,
            padding: portrait ? "13px 10px" : "15px 12px",
            borderRadius: 8,
            backgroundColor: "#2E5A36",
            color: "#fff",
            fontFamily: sans,
            fontSize: portrait ? 12 : 14,
            fontWeight: 600,
            transform: `scale(${frame >= 276 ? 1 + (sendPulse - 1) * 0.04 : 1})`,
            boxShadow: "0 10px 24px rgba(46,90,54,.18)",
          }}
        >
          <Send size={16} />
          Send Order via WhatsApp
        </div>
        <div style={{ marginTop: 11, textAlign: "center", fontSize: portrait ? 9 : 10, opacity: 0.7 }}>
          +258 84 399 0117
        </div>
        {frame >= 930 && (
          <div style={{ marginTop: 14, textAlign: "center", color: "#2E5A36", fontSize: portrait ? 10 : 11, fontWeight: 600 }}>
            ORDER READY TO SEND
          </div>
        )}
      </div>
      <div
        style={{
          position: "absolute",
          left: cursorX,
          top: cursorY,
          zIndex: 5,
          color: espresso,
          filter: "drop-shadow(0 2px 3px rgba(0,0,0,.24))",
          transform: `rotate(-12deg) scale(${frame >= 278 && frame <= 286 || frame >= 438 && frame <= 446 || frame >= 598 && frame <= 606 || frame >= 858 && frame <= 866 ? 0.85 : 1})`,
        }}
      >
        <MousePointer2 size={portrait ? 36 : 42} fill="#fff" strokeWidth={2.2} />
      </div>
      <div
        style={{
          position: "absolute",
          right: portrait ? "6%" : "7%",
          bottom: portrait ? "3.5%" : "7%",
          color: "#2E5A36",
          fontFamily: sans,
          fontSize: portrait ? 12 : 15,
          fontWeight: 600,
          opacity: clamped(frame, [30, 54, 960, 1000], [0, 0.86, 0.86, 0]),
          letterSpacing: ".1em",
        }}
      >
        YOUR ORDER, READY FOR MAPUTO
      </div>
    </div>
  );
}
