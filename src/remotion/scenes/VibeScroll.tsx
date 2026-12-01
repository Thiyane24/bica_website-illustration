import { Img, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { MapPin, Star } from "lucide-react";
import { clamped, cream, sans } from "./shared";

type StoryPhoto = {
  image: string;
  title: string;
  detail: string;
};

const photos: StoryPhoto[] = [
  {
    image: "gallery/storefront.webp",
    title: "Coffee, right inside the market",
    detail: "657 Av. Julius Nyerere · Inside Mundo's Maputo",
  },
  {
    image: "gallery/cup-patricia.webp",
    title: "Made personal, every time",
    detail: "Handcrafted · Personal Hospitality",
  },
  {
    image: "gallery/cookies-stack.webp",
    title: "A little something with your coffee",
    detail: "Fresh bakes at BICA Maputo",
  },
];

export function VibeScroll() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  const fps = 60;
  const frameScale = spring({
    frame,
    fps,
    config: { mass: 0.9, stiffness: 150, damping: 20 },
  });
  const scrollY = interpolate(frame, [90, 900], [0, portrait ? -460 : -350], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const badgeScale = spring({
    frame: frame - 690,
    fps,
    config: { mass: 0.7, stiffness: 280, damping: 16 },
  });
  const windowWidth = portrait ? width * 0.86 : width * 0.8;
  const windowHeight = portrait ? height * 0.72 : height * 0.78;
  const barHeight = portrait ? 54 : 48;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: "#1A1715" }}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: windowWidth,
          height: windowHeight,
          borderRadius: portrait ? 28 : 18,
          backgroundColor: "#171411",
          padding: portrait ? 14 : 12,
          boxShadow: "0 60px 110px rgba(0,0,0,.54), 0 0 0 1px rgba(255,255,255,.14)",
          transform: `translate(-50%, -50%) perspective(1700px) rotateY(-12deg) rotateX(6deg) scale(${frameScale * (portrait ? 0.92 : 0.88)})`,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          style={{
            height: "100%",
            overflow: "hidden",
            borderRadius: portrait ? 18 : 10,
            backgroundColor: cream,
          }}
        >
          <div
            style={{
              height: barHeight,
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: "0 18px",
              backgroundColor: "#F8F8F7",
              borderBottom: "1px solid rgba(26,23,21,.1)",
            }}
          >
            {["#FB6E62", "#F8BE4F", "#5EAE75"].map((color) => (
              <i key={color} style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: color }} />
            ))}
            <div
              style={{
                marginLeft: 12,
                width: portrait ? "76%" : "52%",
                padding: "7px 14px",
                borderRadius: 99,
                backgroundColor: "#ECEAE7",
                color: "#776F68",
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: portrait ? 12 : 13,
              }}
            >
              bicamaputo.com
            </div>
          </div>
          <div style={{ height: `calc(100% - ${barHeight}px)`, overflow: "hidden", backgroundColor: cream }}>
            <div style={{ transform: `translateY(${scrollY}px)` }}>
              <section
                style={{
                  minHeight: portrait ? 420 : 310,
                  padding: portrait ? "44px 34px 32px" : "46px 70px 28px",
                  display: "grid",
                  gridTemplateColumns: portrait ? "1fr" : "1.03fr 0.97fr",
                  alignItems: "center",
                  gap: portrait ? 22 : 52,
                  backgroundColor: cream,
                  color: "#1A1715",
                }}
              >
                <div>
                  <div style={{ fontFamily: sans, color: "#2E5A36", fontSize: portrait ? 14 : 16, fontWeight: 600, letterSpacing: ".12em" }}>
                    A LITTLE BICA, A LOT OF MAPUTO
                  </div>
                  <div style={{ marginTop: 13, fontFamily: sans, fontSize: portrait ? 45 : 54, fontWeight: 700, letterSpacing: "-.07em", lineHeight: 0.98 }}>
                    Good coffee.<br />Good company.
                  </div>
                  <div style={{ marginTop: 16, maxWidth: 470, fontFamily: sans, fontSize: portrait ? 16 : 17, lineHeight: 1.55, color: "#5A5148" }}>
                    Find your new favourite coffee and fruit bar in the heart of Maputo, inside Mundo's Maputo.
                  </div>
                  <div style={{ display: "flex", gap: 9, alignItems: "center", marginTop: 20, fontFamily: sans, fontSize: portrait ? 14 : 15, fontWeight: 600, color: "#2E5A36" }}>
                    <MapPin size={18} />
                    657 Av. Julius Nyerere
                  </div>
                </div>
                <Img
                  src={staticFile("gallery/storefront.webp")}
                  style={{
                    width: "100%",
                    height: portrait ? 220 : 235,
                    borderRadius: 8,
                    objectFit: "cover",
                    boxShadow: "0 16px 38px rgba(26,23,21,.14)",
                  }}
                />
              </section>
              <section
                style={{
                  padding: portrait ? "20px 34px 55px" : "0 70px 64px",
                  backgroundColor: cream,
                }}
              >
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: portrait ? "1fr" : "1.14fr .86fr",
                    gap: portrait ? 20 : 24,
                    alignItems: "stretch",
                  }}
                >
                  {photos.slice(1).map((photo, index) => (
                    <div
                      key={photo.image}
                      style={{
                        position: "relative",
                        height: portrait ? 240 : 255,
                        overflow: "hidden",
                        borderRadius: 8,
                        backgroundColor: "#E8C5B0",
                        transform: index === 0 ? "translateY(10px)" : "translateY(34px)",
                      }}
                    >
                      <Img src={staticFile(photo.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                      <div
                        style={{
                          position: "absolute",
                          right: 0,
                          bottom: 0,
                          left: 0,
                          padding: "42px 18px 17px",
                          background: "linear-gradient(transparent, rgba(20,15,12,.76))",
                          color: "#fff",
                          fontFamily: sans,
                        }}
                      >
                        <div style={{ fontSize: portrait ? 17 : 19, fontWeight: 700 }}>{photo.title}</div>
                        <div style={{ marginTop: 5, fontSize: portrait ? 12 : 13, opacity: 0.88 }}>{photo.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 9,
                    marginTop: portrait ? 25 : 31,
                    padding: portrait ? "12px 16px" : "13px 20px",
                    borderRadius: 999,
                    backgroundColor: "#2E5A36",
                    color: "#fff",
                    fontFamily: sans,
                    fontSize: portrait ? 14 : 17,
                    fontWeight: 600,
                    boxShadow: "0 12px 28px rgba(46,90,54,.24)",
                    transform: `scale(${badgeScale})`,
                    transformOrigin: "left center",
                  }}
                >
                  <Star size={18} fill="#F3DA8A" stroke="#F3DA8A" />
                  100% Dog-Friendly Patio · 4.5 ★ (149+ Google Reviews)
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          right: portrait ? 42 : 86,
          bottom: portrait ? 74 : 62,
          color: "#F5F1EB",
          fontFamily: sans,
          fontSize: portrait ? 14 : 17,
          letterSpacing: ".13em",
          opacity: clamped(frame, [24, 54, 1000, 1060], [0, 0.7, 0.7, 0]),
        }}
      >
        THE MAPUTO VIBE
      </div>
    </div>
  );
}
