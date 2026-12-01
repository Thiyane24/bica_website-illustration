import { Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { staticFile } from "remotion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { clamped, sans } from "./shared";

type DrinkSlide = {
  name: string;
  word: string;
  price: number;
  image: string;
  color: string;
  caption: string;
};

type Wipe = {
  from: number;
  to: number;
  start: number;
  end: number;
};

const slides: DrinkSlide[] = [
  {
    name: "Fresh Fruit Mix",
    word: "FRUIT",
    price: 380,
    image: "drinks/fresh-fruit-mix.png",
    color: "#F3DA8A",
    caption: "Mango, passion fruit, orange and pineapple",
  },
  {
    name: "Bica Cappuccino",
    word: "BICA",
    price: 280,
    image: "drinks/bica-cappuccino.png",
    color: "#E8C5B0",
    caption: "Double shot espresso with steamed milk and Nutella",
  },
  {
    name: "Vietnamese Coffee",
    word: "ICED",
    price: 280,
    image: "drinks/vietnamese-coffee.png",
    color: "#C2B0DC",
    caption: "Dark roast espresso, condensed milk and ice",
  },
  {
    name: "Filthy Chai",
    word: "CHAI",
    price: 420,
    image: "drinks/filthy-chai.jpg",
    color: "#E6B89C",
    caption: "Masala chai with a bold espresso shot",
  },
  {
    name: "Watermelon & Mint",
    word: "MELON",
    price: 350,
    image: "drinks/watermelon-mint.jpg",
    color: "#B4D58A",
    caption: "Maputo watermelon and garden mint",
  },
];

const wipes: Wipe[] = [
  { from: 0, to: 1, start: 235, end: 295 },
  { from: 1, to: 2, start: 475, end: 535 },
  { from: 2, to: 3, start: 715, end: 775 },
  { from: 3, to: 4, start: 955, end: 1015 },
  { from: 4, to: 0, start: 1195, end: 1255 },
];

const coverageTimes = [0, 0.031, 0.134, 0.206, 0.278, 0.34, 0.412, 0.485, 0.546, 0.583, 0.62, 0.69, 0.79, 0.85, 0.93, 1];
const coverageValues = [0, 0.006, 0.012, 0.023, 0.047, 0.07, 0.105, 0.158, 0.246, 0.55, 0.825, 0.9, 0.94, 0.956, 0.975, 1];
const parallaxFactors = { word: 0.4, image: 0.15 };

function measuredCoverage(progress: number): number {
  const index = coverageTimes.findIndex((time) => time >= progress);
  if (index <= 0) return 0;
  const start = coverageTimes[index - 1];
  const end = coverageTimes[index];
  const amount = (progress - start) / (end - start);
  const smooth = 3 * amount * amount - 2 * amount * amount * amount;
  return coverageValues[index - 1] + (coverageValues[index] - coverageValues[index - 1]) * smooth;
}

function SlideArtwork({
  slide,
  active,
  direction,
  incoming,
  progress,
  width,
  height,
}: {
  slide: DrinkSlide;
  active: boolean;
  direction: 1 | -1;
  incoming: boolean;
  progress: number;
  width: number;
  height: number;
}) {
  const portrait = height > width;
  const coverage = measuredCoverage(progress);
  const incomingEase = clamped(progress, [0.5, 0.92], [0, 1]);
  const incomingOffset = incoming
    ? direction * (1 - incomingEase) * parallaxFactors.image * width
    : -direction * coverage * 0.14 * width;
  const clip = incoming
    ? "inset(0 0 0 0)"
    : direction === 1
      ? `inset(0 ${coverage * 100}% 0 0)`
      : `inset(0 0 0 ${coverage * 100}%)`;
  const cardScale = portrait ? 0.92 : 0.79;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        backgroundColor: slide.color,
        clipPath: active ? clip : "none",
        zIndex: incoming ? 1 : 2,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${incomingOffset}px, 0, 0)`,
          isolation: "isolate",
          backgroundColor: slide.color,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: portrait ? "46%" : "45%",
            width: "100%",
            transform: `translate(-50%, -50%) translateX(${-direction * coverage * parallaxFactors.word * width * 0.03}px)`,
            color: "#fff",
            fontFamily: sans,
            fontSize: portrait ? width * 0.24 : height * 0.43,
            fontWeight: 700,
            letterSpacing: "-0.065em",
            lineHeight: 0.82,
            textAlign: "center",
            whiteSpace: "nowrap",
            opacity: 0.94,
          }}
        >
          {slide.word}
        </div>
        <Img
          src={staticFile(slide.image)}
          style={{
            position: "absolute",
            left: "50%",
            top: portrait ? "48%" : "48%",
            width: portrait ? `${width * cardScale}px` : `${width * cardScale}px`,
            height: portrait ? `${height * 0.47}px` : `${height * 0.7}px`,
            objectFit: "contain",
            transform: `translate(-50%, -50%) translateX(${incoming ? direction * (1 - incomingEase) * parallaxFactors.image * width : -direction * coverage * 0.14 * width}px)`,
            mixBlendMode: "multiply",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: portrait ? "7%" : "11%",
            bottom: portrait ? "23%" : "13%",
            width: portrait ? "86%" : "34%",
            fontFamily: sans,
            color: "#fff",
            textShadow: "0 2px 12px rgba(55, 34, 22, 0.25)",
          }}
        >
          <div style={{ fontSize: portrait ? 16 : 19, fontWeight: 500, opacity: 0.9 }}>{slide.caption}</div>
          <div style={{ marginTop: 8, fontSize: portrait ? 22 : 32, fontWeight: 700 }}>{slide.name}</div>
          <div style={{ marginTop: 7, fontFamily: '"JetBrains Mono", monospace', fontSize: portrait ? 18 : 23 }}>
            {slide.price} Mt
          </div>
        </div>
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: portrait ? "10%" : "6%",
            display: "flex",
            gap: 12,
            alignItems: "center",
            transform: "translateX(-50%)",
          }}
        >
          {slides.map((item, index) => (
            <span
              key={item.name}
              style={{
                display: "block",
                width: active && index === (incoming ? slides.indexOf(slide) : slides.indexOf(slide)) ? 26 : 9,
                height: 9,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.94)",
                opacity: index === slides.indexOf(slide) ? 1 : 0.52,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function SliderShowcase() {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const portrait = height > width;
  const transition = wipes.find((wipe) => frame >= wipe.start && frame <= wipe.end);
  let activeIndex = 0;
  for (const wipe of wipes) {
    if (frame < wipe.start) break;
    activeIndex = wipe.to;
  }
  if (transition && frame - transition.start < (transition.end - transition.start) / 2) {
    activeIndex = transition.from;
  }
  const progress = transition
    ? (frame - transition.start) / (transition.end - transition.start)
    : 1;
  const shown = transition ? [transition.to, transition.from] : [activeIndex];
  const tabWidth = portrait ? width * 0.84 : width * 0.66;
  const underlineLeft = interpolate(activeIndex, [0, 4], [0, tabWidth - 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pulse = 1 + Math.sin(frame * 0.17) * 0.025;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: slides[activeIndex].color }}>
      {shown.map((index) => {
        const incoming = Boolean(transition && index === transition.to);
        return (
          <SlideArtwork
            key={slides[index].name}
            slide={slides[index]}
            active={Boolean(transition)}
            direction={transition && transition.to > transition.from ? 1 : -1}
            incoming={incoming}
            progress={progress}
            width={width}
            height={height}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          zIndex: 5,
          top: portrait ? "4.5%" : "5%",
          left: "5%",
          right: "5%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          color: "#fff",
          fontFamily: sans,
          textShadow: "0 1px 6px rgba(60,40,20,0.22)",
        }}
      >
        <div style={{ display: "flex", gap: 14, alignItems: "center", fontSize: portrait ? 24 : 30, fontWeight: 800 }}>
          <Img src={staticFile("brand/logo.png")} style={{ width: portrait ? 48 : 56, height: portrait ? 48 : 56, objectFit: "contain", borderRadius: 99, background: "rgba(255,255,255,.9)", padding: 3 }} />
          BICA
        </div>
        <div style={{ display: portrait ? "none" : "flex", gap: 22, fontSize: 17, fontWeight: 500 }}>
          {slides.map((slide, index) => (
            <span key={slide.name} style={{ opacity: index === activeIndex ? 1 : 0.68 }}>{slide.name}</span>
          ))}
        </div>
        <div style={{ fontSize: portrait ? 13 : 17, fontWeight: 600, letterSpacing: "0.08em" }}>MENU · RECEIPT (0)</div>
      </div>
      <div
        style={{
          position: "absolute",
          zIndex: 6,
          top: portrait ? "12%" : "10.5%",
          left: portrait ? "8%" : "25%",
          width: tabWidth,
          height: 3,
          borderRadius: 99,
          backgroundColor: "rgba(255,255,255,0.34)",
          overflow: "hidden",
          opacity: clamped(frame, [5, 20], [0, 1]),
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: underlineLeft,
            width: portrait ? width * 0.11 : 80,
            height: "100%",
            backgroundColor: "#fff",
            borderRadius: 99,
            transition: "transform 300ms",
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          zIndex: 6,
          top: portrait ? "13.5%" : "11%",
          right: "5%",
          display: "flex",
          alignItems: "center",
          gap: 12,
          color: "#fff",
          filter: "drop-shadow(0 1px 5px rgba(60,40,20,.2))",
        }}
      >
        <ArrowLeft size={portrait ? 28 : 32} strokeWidth={2} />
        <ArrowRight size={portrait ? 28 : 32} strokeWidth={2} />
      </div>
      <div
        style={{
          position: "absolute",
          zIndex: 6,
          top: portrait ? "77%" : "79%",
          right: "7%",
          padding: portrait ? "9px 14px" : "13px 20px",
          borderRadius: 999,
          backgroundColor: "#1A1715",
          color: "#fff",
          fontFamily: sans,
          fontSize: portrait ? 17 : 22,
          fontWeight: 600,
          transform: `scale(${pulse})`,
          boxShadow: "0 10px 24px rgba(26,23,21,.18)",
        }}
      >
        ADD TO ORDER · {slides[activeIndex].price} MT
      </div>
    </div>
  );
}
