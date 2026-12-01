import { ArrowUpRight, Plus } from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { clamped, cream, espresso, sans } from "./shared";

type MenuItem = {
  name: string;
  description: string;
  price: string;
};

type MenuSection = {
  label: string;
  title: string;
  accent: string;
  items: MenuItem[];
};

const sections: MenuSection[] = [
  {
    label: "BREAKFAST",
    title: "Start the day\nat your pace.",
    accent: "#E69D24",
    items: [
      { name: "Breakfast Wrap", description: "A proper Maputo morning", price: "375 Mt" },
      { name: "French Toast", description: "Golden, soft and made to order", price: "450 Mt" },
      { name: "Granola Bowl", description: "A bright start, any time", price: "400 Mt" },
    ],
  },
  {
    label: "DIY CROISSANTS",
    title: "Make your\ncroissant yours.",
    accent: "#B46E50",
    items: [
      { name: "DIY Croissants", description: "Build your own, your way", price: "175 to 650 Mt" },
      { name: "Bica Croissant", description: "A BICA favourite", price: "500 Mt" },
      { name: "Avo Toast", description: "Sourdough, avocado and poached eggs", price: "425 Mt" },
    ],
  },
  {
    label: "COFFEE & FRUIT",
    title: "Find your\nnext favourite.",
    accent: "#2E5A36",
    items: [
      { name: "Bica Cappuccino", description: "Double shot, steamed milk and Nutella", price: "280 Mt" },
      { name: "Vietnamese Coffee", description: "Dark roast, condensed milk and ice", price: "280 Mt" },
      { name: "Fresh Fruit Mix", description: "Mango, passion fruit, orange and pineapple", price: "380 Mt" },
      { name: "Filthy Chai", description: "Masala chai with an espresso shot", price: "420 Mt" },
    ],
  },
];

export function MenuReveal() {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();
  const portrait = height > width;
  const sectionIndex = frame < 240 ? 0 : frame < 480 ? 1 : 2;
  const sectionStart = sectionIndex * 240;
  const phaseFrame = frame - sectionStart;
  const section = sections[sectionIndex];
  const tabWidth = portrait ? width * 0.86 : width * 0.48;
  const activeTab = interpolate(sectionIndex, [0, sections.length - 1], [0, tabWidth - 80], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const accentScale = spring({
    frame: phaseFrame - 8,
    fps,
    config: { mass: 0.8, stiffness: 190, damping: 18 },
  });

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", backgroundColor: cream, color: espresso }}>
      <div
        style={{
          position: "absolute",
          right: portrait ? "-38%" : "-14%",
          top: portrait ? "-5%" : "-30%",
          width: portrait ? "100%" : "62%",
          aspectRatio: "1",
          borderRadius: "50%",
          backgroundColor: section.accent,
          opacity: 0.14,
          transform: `scale(${0.9 + accentScale * 0.1})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: portrait ? "6%" : "8%",
          left: portrait ? "7%" : "8%",
          color: section.accent,
          fontFamily: sans,
          fontSize: portrait ? 12 : 15,
          fontWeight: 600,
          letterSpacing: ".15em",
        }}
      >
        BICA MAPUTO · THE MENU
      </div>
      <div
        style={{
          position: "absolute",
          top: portrait ? "13%" : "17%",
          left: portrait ? "7%" : "8%",
          width: portrait ? "86%" : "38%",
          fontFamily: sans,
          fontSize: portrait ? width * 0.115 : width * 0.062,
          fontWeight: 700,
          letterSpacing: "-.075em",
          lineHeight: 0.96,
        }}
      >
        A menu for<br />every kind of<br />pause.
        <div
          style={{
            marginTop: portrait ? 16 : 22,
            maxWidth: 420,
            fontSize: portrait ? 15 : 18,
            fontWeight: 400,
            letterSpacing: "-.02em",
            lineHeight: 1.45,
            color: "#625950",
          }}
        >
          Breakfast, fresh fruit and specialty coffee, made for your Maputo day.
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "8%",
          top: portrait ? "35%" : "64%",
          width: tabWidth,
          paddingBottom: 15,
          display: "flex",
          justifyContent: "space-between",
          borderBottom: "1px solid rgba(26,23,21,.2)",
          fontFamily: sans,
          fontSize: portrait ? 10 : 13,
          fontWeight: 600,
          letterSpacing: ".09em",
          color: "#756B63",
        }}
      >
        {sections.map((item, index) => (
          <span key={item.label} style={{ color: index === sectionIndex ? espresso : "#756B63" }}>
            {item.label}
          </span>
        ))}
        <span
          style={{
            position: "absolute",
            bottom: -2,
            left: activeTab,
            width: 80,
            height: 3,
            borderRadius: 99,
            backgroundColor: section.accent,
          }}
        />
      </div>
      <div
        style={{
          position: "absolute",
          left: portrait ? "7%" : "55%",
          top: portrait ? "43%" : "17%",
          width: portrait ? "86%" : "37%",
        }}
      >
        <div
          style={{
            marginBottom: portrait ? 17 : 28,
            color: section.accent,
            fontFamily: sans,
            fontSize: portrait ? 12 : 14,
            fontWeight: 600,
            letterSpacing: ".15em",
            opacity: clamped(phaseFrame, [0, 18], [0, 1]),
          }}
        >
          {section.label}
        </div>
        <div
          style={{
            marginBottom: portrait ? 20 : 32,
            fontFamily: sans,
            fontSize: portrait ? 29 : 40,
            fontWeight: 700,
            letterSpacing: "-.065em",
            lineHeight: 1,
            whiteSpace: "pre-line",
            opacity: clamped(phaseFrame, [3, 22], [0, 1]),
          }}
        >
          {section.title}
        </div>
        <div>
          {section.items.map((item, index) => {
            const rowSpring = spring({
              frame: phaseFrame - 18 - index * 10,
              fps,
              config: { mass: 0.72, stiffness: 220, damping: 18 },
            });
            return (
              <div
                key={`${section.label}-${item.name}`}
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  padding: portrait ? "15px 0" : "19px 0",
                  borderTop: "1px solid rgba(26,23,21,.16)",
                  opacity: rowSpring,
                  transform: `translateX(${(1 - rowSpring) * 28}px)`,
                }}
              >
                <div>
                  <div style={{ fontFamily: sans, fontSize: portrait ? 18 : 23, fontWeight: 700, letterSpacing: "-.04em" }}>
                    {item.name}
                  </div>
                  <div style={{ marginTop: 4, color: "#756B63", fontFamily: sans, fontSize: portrait ? 11 : 13 }}>
                    {item.description}
                  </div>
                </div>
                <div style={{ flex: "0 0 auto", textAlign: "right" }}>
                  <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: portrait ? 13 : 16, fontWeight: 600 }}>
                    {item.price}
                  </div>
                  <div
                    style={{
                      width: portrait ? 26 : 30,
                      height: portrait ? 26 : 30,
                      marginTop: 8,
                      marginLeft: "auto",
                      display: "grid",
                      placeItems: "center",
                      borderRadius: 99,
                      backgroundColor: section.accent,
                      color: "#fff",
                    }}
                  >
                    <Plus size={portrait ? 13 : 15} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            marginTop: portrait ? 16 : 24,
            color: section.accent,
            fontFamily: sans,
            fontSize: portrait ? 12 : 14,
            fontWeight: 600,
            letterSpacing: ".1em",
          }}
        >
          FIND YOUR FAVOURITE <ArrowUpRight size={18} />
        </div>
      </div>
    </div>
  );
}
