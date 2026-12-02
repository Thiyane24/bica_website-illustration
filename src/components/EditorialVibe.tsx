import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Coffee, Cookie, Dog, MapPin } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

gsap.registerPlugin(ScrollTrigger);

const storyCards = [
  {
    titleKey: "storefrontTitle",
    textKey: "storefrontText",
    icon: MapPin,
    className: "story-card story-card--storefront",
    visual: `${import.meta.env.BASE_URL}gallery/storefront.webp`,
    alt: "BICA's walk-up storefront at Mundo's Maputo",
  },
  {
    titleKey: "hospitalityTitle",
    textKey: "hospitalityText",
    icon: Coffee,
    className: "story-card story-card--hospitality",
    visual: `${import.meta.env.BASE_URL}gallery/cup-patricia.webp`,
    alt: "A handcrafted BICA iced drink with a handwritten name on its cup",
  },
  {
    titleKey: "bakedTitle",
    textKey: "bakedText",
    icon: Cookie,
    className: "story-card story-card--baked",
    visual: `${import.meta.env.BASE_URL}gallery/bica-baked-goods.png`,
    alt: "A BICA team member holding an assortment of baked goods and desserts",
  },
] as const;

export function EditorialVibe() {
  const sectionRef = useRef<HTMLElement>(null);
  const { t } = useLanguage();

  useGSAP(
    () => {
      const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (prefersReducedMotion) return;
      gsap.from(".story-heading, .story-card", {
        y: 32,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section className="story-section" id="vibe" ref={sectionRef} data-nav-theme="light">
      <div className="section-wrap">
        <div className="story-grid">
          {storyCards.map(({ titleKey, textKey, icon: Icon, className, visual, alt }) => (
            <article className={className} key={titleKey}>
              <div className="story-card-copy">
                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                <h3>{t(titleKey)}</h3>
                <p>{t(textKey)}</p>
              </div>
              <div className="story-card-photo">
                <img src={visual} alt={alt} loading="lazy" />
              </div>
            </article>
          ))}
        </div>
        <div className="story-feature">
          <div className="story-feature-copy">
            <div className="story-heading">
              <p className="section-kicker">A little pause in the city</p>
              <h2>{t("storyTitle")}</h2>
              <p className="story-tagline">{t("tagline")}</p>
            </div>
          </div>
          <figure className="story-feature-visual">
            <div className="story-feature-photo">
              <img
                src={`${import.meta.env.BASE_URL}gallery/patio-guest.jpg`}
                alt="A guest enjoying coffee beneath the BICA Maputo and Vumba signs"
                loading="lazy"
              />
            </div>
            <figcaption>Espresso Under the BICA Sign · 657 Av. Julius Nyerere</figcaption>
            <span className="dog-friendly-badge">
              <Dog size={17} strokeWidth={1.7} aria-hidden="true" />
              {t("dogFriendlyBadge")}
            </span>
          </figure>
        </div>
      </div>
    </section>
  );
}
