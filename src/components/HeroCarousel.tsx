import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { drinks, type Drink } from "../data/drinks";
import { menuItems, type MenuItem } from "../data/menu";
import { useLanguage } from "../context/LanguageContext";
import { useOrder } from "../context/OrderContext";
import { removeWhiteBackground } from "../utils/removeWhiteBackground";
import "./HeroCarousel.css";

gsap.registerPlugin(useGSAP);

type HeroCarouselProps = {
  itemCount: number;
  onOpenReceipt: () => void;
};

type HeroLayer = "word" | "shadow" | "drink" | "floaters" | "corner";
type SlideTransition = { from: number; to: number; direction: 1 | -1; id: number };
type ViewportLayout = { compact: boolean; scale: number; frameWidth: number };
type WordLayout = { fontSize: number; letterSpacing: string; top: number };

const layerOrder: HeroLayer[] = ["word", "shadow", "drink", "floaters", "corner"];
const depthFactors: Record<HeroLayer, number> = {
  word: 0.4,
  shadow: 0.3,
  drink: 0.15,
  floaters: 0.55,
  corner: 0.75,
};
const coverageTimes = [0, 0.031, 0.134, 0.206, 0.278, 0.34, 0.412, 0.485, 0.546, 0.583, 0.62, 0.69, 0.79, 0.85, 0.93, 1];
const coverageValues = [0, 0.006, 0.012, 0.023, 0.047, 0.07, 0.105, 0.158, 0.246, 0.55, 0.825, 0.9, 0.94, 0.956, 0.975, 1];
const tabLabels = ["Fruit Mix", "Bica Cappuccino", "Vietnamese", "Filthy Chai", "Watermelon"];
const uiDelays = [0.25, 0.33, 0.41, 0.49, 0.57, 0.65];

function getViewportLayout(width: number, height: number): ViewportLayout {
  const compact = width <= 820 || height > width;
  const scale = compact
    ? Math.min(width / 640, Math.max(0.1, (height - 200) / 620))
    : Math.min(width / 1440, height / 900);
  return { compact, scale, frameWidth: compact ? 640 : 1440 };
}

function measureWord(word: string, compact: boolean, fontsReady: boolean): WordLayout {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const initialSize = compact ? 260 : 445;
  const widthLimit = compact ? 588 : 1330;
  if (!context) {
    const fontSize = compact ? 200 : 445;
    const baseline = 403.5 + (0.698 * fontSize) / 2;
    return { fontSize, letterSpacing: "0.005em", top: baseline - 0.85 * fontSize };
  }

  context.font = `700 ${initialSize}px Poppins, sans-serif`;
  const measuredWidth = context.measureText(word).width;
  const letterCount = Math.max(0, word.length - 1);
  let fontSize = initialSize;
  let letterSpacing = 0.005;
  const initialInkWidth = measuredWidth + letterCount * letterSpacing * fontSize;
  if (initialInkWidth > widthLimit) {
    letterSpacing = -0.035;
    context.font = "700 1px Poppins, sans-serif";
    const widthAtOnePixel = context.measureText(word).width;
    const widthPerPixel = widthAtOnePixel + letterCount * letterSpacing;
    fontSize = Math.min(initialSize, (compact ? 588 : 1400) / widthPerPixel);
  }

  if (!fontsReady && !compact) fontSize = Math.min(fontSize, 445);
  const baseline = 403.5 + (0.698 * fontSize) / 2;
  return {
    fontSize,
    letterSpacing: `${letterSpacing}em`,
    top: baseline - 0.85 * fontSize,
  };
}

function coverAt(progress: number): number {
  const point = Math.max(0, Math.min(1, progress));
  const index = coverageTimes.findIndex((time) => time >= point);
  if (index <= 0) return coverageValues[0];
  const startTime = coverageTimes[index - 1];
  const endTime = coverageTimes[index];
  const amount = (point - startTime) / (endTime - startTime);
  const eased = 3 * amount * amount - 2 * amount * amount * amount;
  return coverageValues[index - 1] + (coverageValues[index] - coverageValues[index - 1]) * eased;
}

function cubicBezierEase(progress: number, x1: number, y1: number, x2: number, y2: number): number {
  let parameter = progress;
  for (let iteration = 0; iteration < 6; iteration += 1) {
    const inverse = 1 - parameter;
    const x = 3 * inverse * inverse * parameter * x1 +
      3 * inverse * parameter * parameter * x2 +
      parameter * parameter * parameter;
    const slope = 3 * inverse * inverse * x1 +
      6 * inverse * parameter * (x2 - x1) +
      3 * parameter * parameter * (1 - x2);
    if (Math.abs(slope) < 0.000001) break;
    parameter = Math.max(0, Math.min(1, parameter - (x - progress) / slope));
  }
  const inverse = 1 - parameter;
  return 3 * inverse * inverse * parameter * y1 +
    3 * inverse * parameter * parameter * y2 +
    parameter * parameter * parameter;
}

function getSlideOrderItem(drink: Drink): MenuItem {
  return menuItems.find((item) => item.id === drink.id) ?? {
    id: drink.id,
    name: drink.name,
    namePt: drink.name,
    description: drink.description,
    descriptionPt: drink.description,
    price: drink.price,
    category: "Cold Drinks",
  };
}

function getSlideLayers(slide: HTMLElement | null): Partial<Record<HeroLayer, HTMLDivElement | null>> {
  const layers: Partial<Record<HeroLayer, HTMLDivElement | null>> = {};
  for (const layer of layerOrder) {
    layers[layer] = slide?.querySelector<HTMLDivElement>(`.hero-layer--${layer}`) ?? null;
  }
  return layers;
}

function KeyedDrinkImage({
  drink,
  className,
  alt = "",
}: {
  drink: Drink;
  className: string;
  alt?: string;
}) {
  const [transparentSource, setTransparentSource] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void removeWhiteBackground(drink.image).then((source) => {
      if (active) setTransparentSource(source);
    });
    return () => {
      active = false;
    };
  }, [drink.image]);

  const source = transparentSource ?? drink.image;
  const blendMode = transparentSource ? "normal" : "multiply";

  return <img className={className} src={source} alt={alt} draggable={false} style={{ mixBlendMode: blendMode }} />;
}

export function HeroCarousel({ itemCount, onOpenReceipt }: HeroCarouselProps) {
  const stageRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<Array<HTMLElement | null>>([]);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tabsRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<HTMLSpanElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);
  const previousRef = useRef<HTMLButtonElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const transitionRef = useRef(false);
  const transitionSequence = useRef(0);
  const activeIndexRef = useRef(0);
  const visibleRef = useRef(false);
  const pointerStart = useRef<{ x: number; y: number } | null>(null);
  const lastInteraction = useRef(Date.now() - 6000);
  const lastWheelTime = useRef(0);
  const nextAutoplayAt = useRef(Date.now() + 2600);
  const layoutRef = useRef<ViewportLayout>(getViewportLayout(window.innerWidth, window.innerHeight));
  const [activeIndex, setActiveIndex] = useState(0);
  const [transition, setTransition] = useState<SlideTransition | null>(null);
  const [layout, setLayout] = useState(layoutRef.current);
  const [underline, setUnderline] = useState({ left: 0, width: 0 });
  const [fontsReady, setFontsReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [inView, setInView] = useState(false);
  const { addItem } = useOrder();
  const { language } = useLanguage();
  const activeDrink = drinks[activeIndex];

  useLayoutEffect(() => {
    const root = document.documentElement;
    const stage = stageRef.current;
    const applyLayout = () => {
      const next = getViewportLayout(window.innerWidth, window.innerHeight);
      const n = next.compact ? 1 : Math.max(0.5, Math.min(next.scale, 1.3));
      const uiVariables: Record<string, number> = {
        "--hero-edge": 50,
        "--hero-header-top": 26,
        "--hero-header-height": 50,
        "--hero-logo-height": 48,
        "--hero-wordmark-size": 42,
        "--hero-tabs-gap": 56,
        "--hero-nav-size": 20,
        "--hero-action-gap": 20,
        "--hero-bottom-offset": 36,
        "--hero-arrow-edge": 36,
        "--hero-arrow-bottom": 30,
        "--hero-arrow-size": 52,
        "--hero-arrow-icon": 28,
        "--hero-cta-size": 20,
        "--hero-explore-size": 14,
        "--hero-cta-pad-y": 10,
        "--hero-cta-pad-x": 18,
        "--hero-underline-height": 2,
      };
      root.style.setProperty("--u", String(next.scale));
      root.style.setProperty("--n", `${n}px`);
      stage?.style.setProperty("--hero-u", String(next.scale));
      if (stage) {
        for (const [property, value] of Object.entries(uiVariables)) {
          stage.style.setProperty(property, `${value * n}px`);
        }
      }
      layoutRef.current = next;
      setLayout((current) =>
        current.compact === next.compact &&
        current.scale === next.scale &&
        current.frameWidth === next.frameWidth
          ? current
          : next,
      );
    };

    applyLayout();
    window.addEventListener("resize", applyLayout);
    return () => {
      window.removeEventListener("resize", applyLayout);
      root.style.removeProperty("--u");
      root.style.removeProperty("--n");
    };
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    let active = true;
    const timeout = window.setTimeout(() => {
      if (active) setFontsReady(true);
    }, 3000);
    void Promise.all([document.fonts.ready, removeWhiteBackground(drinks[0].image)]).then(() => {
      if (active) setFontsReady(true);
    });
    return () => {
      active = false;
      window.clearTimeout(timeout);
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        visibleRef.current = visible;
        setInView(visible);
      },
      { threshold: [0, 0.25, 0.5, 1] },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  const markInteraction = useCallback(() => {
    const now = Date.now();
    lastInteraction.current = now;
    nextAutoplayAt.current = now + 6000;
  }, []);

  const moveBy = useCallback((direction: 1 | -1, userInitiated = true) => {
    if (userInitiated) markInteraction();
    if (transitionRef.current) return;
    const from = activeIndexRef.current;
    const to = (from + direction + drinks.length) % drinks.length;
    if (reducedMotion) {
      activeIndexRef.current = to;
      setActiveIndex(to);
      return;
    }
    transitionRef.current = true;
    setTransition({ from, to, direction, id: ++transitionSequence.current });
  }, [markInteraction, reducedMotion]);

  const jumpTo = useCallback((target: number) => {
    markInteraction();
    if (transitionRef.current || target === activeIndexRef.current) return;
    const from = activeIndexRef.current;
    const forwardSteps = (target - from + drinks.length) % drinks.length;
    const direction = forwardSteps <= drinks.length / 2 ? 1 : -1;
    if (reducedMotion) {
      activeIndexRef.current = target;
      setActiveIndex(target);
      return;
    }
    transitionRef.current = true;
    setTransition({ from, to: target, direction, id: ++transitionSequence.current });
  }, [markInteraction, reducedMotion]);

  const moveByRef = useRef(moveBy);
  useEffect(() => {
    moveByRef.current = moveBy;
  }, [moveBy]);

  useEffect(() => {
    if (!inView) return;
    let timer = 0;
    nextAutoplayAt.current = Math.max(nextAutoplayAt.current, Date.now() + 2600);
    const schedule = () => {
      const dueAt = Math.max(nextAutoplayAt.current, lastInteraction.current + 6000);
      timer = window.setTimeout(() => {
        if (!visibleRef.current) return;
        const now = Date.now();
        const interactionPause = lastInteraction.current + 6000;
        if (now < interactionPause) {
          nextAutoplayAt.current = interactionPause;
          schedule();
          return;
        }
        if (!transitionRef.current) moveByRef.current(1, false);
        nextAutoplayAt.current = Date.now() + 2600;
        schedule();
      }, Math.max(0, dueAt - Date.now()));
    };
    schedule();
    return () => window.clearTimeout(timer);
  }, [inView]);

  useLayoutEffect(() => {
    const activeTab = tabRefs.current[activeIndex];
    const tabs = tabsRef.current;
    if (!activeTab || !tabs || !underlineRef.current) return;
    setUnderline({ left: activeTab.offsetLeft, width: activeTab.offsetWidth });
    if (layout.compact) {
      tabs.scrollTo({
        left: activeTab.offsetLeft - tabs.clientWidth / 2 + activeTab.clientWidth / 2,
        behavior: reducedMotion ? "auto" : "smooth",
      });
    }
  }, [activeIndex, layout.compact, reducedMotion]);

  useGSAP(() => {
    if (!fontsReady || transition || reducedMotion) return;
    const stage = stageRef.current;
    if (!stage || activeIndex !== 0) return;

    const uiElements = [
      logoRef.current,
      tabsRef.current,
      actionsRef.current,
      previousRef.current,
      ctaRef.current,
      nextRef.current,
    ].filter(Boolean) as HTMLElement[];
    const firstSlide = slideRefs.current[0];
    const initialLayers = layerOrder
      .map((layer) => firstSlide?.querySelector<HTMLDivElement>(`.hero-layer--${layer}`))
      .filter((element): element is HTMLDivElement => Boolean(element));
    gsap.set(uiElements, { autoAlpha: 0, y: 14 });

    const intro = gsap.timeline({
      onComplete: () => {
        gsap.set([...uiElements, ...initialLayers], { clearProps: "transform,opacity,visibility" });
      },
    });
    initialLayers.forEach((element) => {
      const layer = layerOrder.find((key) => firstSlide?.querySelector(`.hero-layer--${key}`) === element);
      if (!layer) return;
      gsap.fromTo(
        element,
        { x: layoutRef.current.frameWidth * depthFactors[layer] },
        { x: 0, duration: 0.9, ease: (progress) => cubicBezierEase(progress, 0.22, 0.8, 0.3, 1), clearProps: "transform" },
      );
    });
    uiElements.forEach((element, index) => {
      intro.fromTo(
        element,
        { autoAlpha: 0, y: 14 },
        { autoAlpha: 1, y: 0, duration: 1, ease: "power3.out" },
        uiDelays[index],
      );
    });
    const failSafe = gsap.delayedCall(3, () => {
      gsap.set(uiElements, { clearProps: "transform,opacity,visibility" });
    });
    return () => {
      intro.kill();
      failSafe.kill();
    };
  }, { dependencies: [fontsReady, reducedMotion], scope: stageRef });

  useLayoutEffect(() => {
    if (!transition) return;
    const outgoing = slideRefs.current[transition.from];
    const incoming = slideRefs.current[transition.to];
    const outgoingLayers = getSlideLayers(outgoing);
    const incomingLayers = getSlideLayers(incoming);
    if (!outgoing || !incoming || !outgoingLayers || !incomingLayers) {
      transitionRef.current = false;
      setTransition(null);
      return;
    }

    outgoing.style.zIndex = "2";
    incoming.style.zIndex = "1";
    outgoing.style.visibility = "visible";
    incoming.style.visibility = "visible";
    const startedAt = performance.now();
    let frameId = 0;
    const finish = () => {
      for (const index of [transition.from, transition.to]) {
        const layers = getSlideLayers(slideRefs.current[index]);
        gsap.set(Object.values(layers).filter(Boolean), { clearProps: "transform,clipPath" });
      }
      activeIndexRef.current = transition.to;
      setActiveIndex(transition.to);
      transitionRef.current = false;
      setTransition(null);
    };
    const animate = (now: number) => {
      const progress = Math.min(1, (now - startedAt) / 970);
      const coverage = coverAt(progress);
      const incomingProgress = Math.max(0, Math.min(1, (progress - 0.5) / 0.42));
      const settle = 1 - (1 - incomingProgress) * (1 - incomingProgress);
      const frameWidth = layoutRef.current.frameWidth;
      for (const layer of layerOrder) {
        const out = outgoingLayers[layer];
        const into = incomingLayers[layer];
        if (out) {
          out.style.clipPath = transition.direction === 1
            ? `inset(0 ${coverage * 100}% 0 0)`
            : `inset(0 0 0 ${coverage * 100}%)`;
          out.style.transform = `translate3d(${-transition.direction * coverage * 0.14 * frameWidth}px, 0, 0)`;
        }
        if (into) {
          const offset = transition.direction * (1 - settle) * depthFactors[layer] * frameWidth;
          into.style.transform = `translate3d(${offset}px, 0, 0)`;
        }
      }
      if (progress === 1) finish();
      else frameId = window.requestAnimationFrame(animate);
    };
    frameId = window.requestAnimationFrame(animate);
    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [transition?.id]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!visibleRef.current) return;
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveByRef.current(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveByRef.current(1);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const handlePointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    markInteraction();
    if (event.target instanceof HTMLElement && event.target.closest("button, a")) return;
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    const start = pointerStart.current;
    if (!start) return;
    pointerStart.current = null;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) moveBy(dx < 0 ? 1 : -1);
  };

  const handleWheel = (event: ReactWheelEvent<HTMLElement>) => {
    const horizontal = Math.abs(event.deltaX) > 25;
    const vertical = !horizontal && Math.abs(event.deltaY) > 30;
    if (!horizontal && !vertical) return;
    const now = Date.now();
    if (now - lastWheelTime.current < 420) return;
    lastWheelTime.current = now;
    markInteraction();
    if (horizontal) event.preventDefault();
    const delta = horizontal ? event.deltaX : event.deltaY;
    moveBy(delta > 0 ? 1 : -1);
  };

  const addActiveDrink = () => {
    markInteraction();
    addItem(getSlideOrderItem(activeDrink));
  };

  const renderedSlide = (index: number) =>
    index === activeIndex || index === transition?.from || index === transition?.to;

  return (
    <section
      className={`hero-stage${layout.compact ? " hero-stage--compact" : ""}`}
      id="hero-stage"
      data-nav-theme="light"
      ref={stageRef}
      style={{ backgroundColor: activeDrink.theme }}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onWheel={handleWheel}
      aria-label="BICA Maputo signature drinks"
    >
      <span className="sr-only" id="top">Signature drinks</span>
      <div className="hero-slides" aria-live="polite">
        {drinks.map((drink, index) => {
          const isVisible = renderedSlide(index);
          const wordLayout = measureWord(drink.word, layout.compact, fontsReady);
          const zIndex = transition
            ? index === transition.from ? 2 : index === transition.to ? 1 : 0
            : index === activeIndex ? 2 : 0;
          return (
            <article
              className="hero-slide"
              data-slide-index={index}
              key={drink.id}
              ref={(element) => { slideRefs.current[index] = element; }}
              style={{ backgroundColor: drink.theme, visibility: isVisible ? "visible" : "hidden", zIndex }}
              aria-hidden={!isVisible}
            >
              <div
                className="hero-frame"
              >
                {layerOrder.map((layer) => (
                  <div
                    className={`hero-layer hero-layer--${layer}`}
                    key={layer}
                  >
                    {layer === "word" && (
                      <span
                        className="hero-word"
                        style={{
                          left: `${layout.frameWidth / 2}px`,
                          top: `${wordLayout.top}px`,
                          fontSize: `${wordLayout.fontSize}px`,
                          letterSpacing: wordLayout.letterSpacing,
                        }}
                      >
                        {drink.word}
                      </span>
                    )}
                    {layer === "shadow" && (
                      <div className="hero-shadows" aria-hidden="true">
                        <i className="hero-shadow hero-shadow--left" />
                        <i className="hero-shadow hero-shadow--center" />
                        <i className="hero-shadow hero-shadow--right" />
                        <i className="hero-shadow hero-shadow--bottom" />
                      </div>
                    )}
                    {layer === "drink" && isVisible && (
                      <KeyedDrinkImage
                        drink={drink}
                        className="hero-drink-render"
                        alt={`${drink.name}, ${drink.description}`}
                      />
                    )}
                    {layer === "floaters" && isVisible && (
                      <div className="hero-floaters" aria-hidden="true">
                        <KeyedDrinkImage drink={drink} className="hero-floater hero-floater--left" />
                        <KeyedDrinkImage drink={drink} className="hero-floater hero-floater--right" />
                      </div>
                    )}
                    {layer === "corner" && isVisible && (
                      <div className="hero-corners" aria-hidden="true">
                        <KeyedDrinkImage drink={drink} className="hero-corner-art hero-corner-art--left" />
                        <KeyedDrinkImage drink={drink} className="hero-corner-art hero-corner-art--right" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </article>
          );
        })}
      </div>

      <header className="hero-header hero-ui">
        <a className="hero-brand" href="#top" ref={logoRef} aria-label="BICA Maputo home">
          <img src={`${import.meta.env.BASE_URL}brand/logo.png`} alt="" />
          <span>BICA</span>
        </a>
        <div className="hero-tabs" ref={tabsRef} role="tablist" aria-label="Signature drinks">
          <div className="hero-tabs-track">
            {tabLabels.map((label, index) => (
              <button
                className="hero-tab"
                type="button"
                role="tab"
                key={label}
                ref={(element) => { tabRefs.current[index] = element; }}
                aria-selected={activeIndex === index}
                aria-current={activeIndex === index ? "true" : undefined}
                onClick={() => jumpTo(index)}
              >
                {label}
              </button>
            ))}
            <span
              className="hero-tabs-underline"
              ref={underlineRef}
              aria-hidden="true"
              style={{ width: `${underline.width}px`, transform: `translateX(${underline.left}px)` }}
            />
          </div>
        </div>
        <div className="hero-actions" ref={actionsRef}>
          <a href="#menu" onClick={markInteraction}>Menu</a>
          <span className="hero-action-separator" aria-hidden="true">|</span>
          <button type="button" onClick={() => { markInteraction(); onOpenReceipt(); }}>
            {language === "pt" ? "Pedido" : "Receipt"} ({itemCount})
          </button>
        </div>
      </header>

      <button
        className="hero-arrow hero-arrow--previous hero-ui"
        ref={previousRef}
        type="button"
        aria-label="Previous drink"
        onClick={() => moveBy(-1)}
      >
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M24 14H4M12 6l-8 8 8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div className="hero-bottom hero-ui">
        <div className="hero-bottom-cta" ref={ctaRef}>
          <button className="hero-add-button" type="button" onClick={addActiveDrink}>
            ADD TO ORDER · {activeDrink.price} MT
          </button>
          <a className="hero-explore-link" href="#menu" onClick={markInteraction}>
            {language === "pt" ? "EXPLORAR MENU" : "EXPLORE MENU"}
          </a>
        </div>
      </div>
      <button
        className="hero-arrow hero-arrow--next hero-ui"
        ref={nextRef}
        type="button"
        aria-label="Next drink"
        onClick={() => moveBy(1)}
      >
        <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
          <path d="M4 14h20M16 6l8 8-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  );
}
