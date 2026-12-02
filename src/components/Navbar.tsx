import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

function getOpenMessage(language: "en" | "pt") {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Maputo",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const part = (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((value) => value.type === type)?.value ?? "";
  const day = part("weekday");
  const hour = Number(part("hour"));
  const minute = Number(part("minute"));
  const currentMinutes = hour * 60 + minute;
  const hoursByDay: Record<string, [number, number]> = {
    Mon: [7, 19],
    Tue: [7, 19],
    Wed: [7, 19],
    Thu: [7, 19],
    Fri: [7, 19],
    Sat: [8, 20],
    Sun: [8, 18],
  };
  const today = hoursByDay[day];
  if (!today) return language === "pt" ? "Fechado hoje" : "Closed today";
  if (currentMinutes >= today[0] * 60 && currentMinutes < today[1] * 60) {
    return language === "pt" ? "Aberto agora" : "Open now";
  }
  if (currentMinutes < today[0] * 60) {
    const openTime = `${today[0]}:00`;
    return language === "pt" ? `Abre às ${openTime}` : `Opens ${openTime}`;
  }
  const week = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dayIndex = week.indexOf(day);
  const nextDay = week[(dayIndex + 1) % week.length];
  const nextOpen = hoursByDay[nextDay]?.[0] ?? 7;
  const dayNames = language === "pt"
    ? { Mon: "segunda-feira", Tue: "terça-feira", Wed: "quarta-feira", Thu: "quinta-feira", Fri: "sexta-feira", Sat: "sábado", Sun: "domingo" }
    : { Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday", Sat: "Saturday", Sun: "Sunday" };
  return language === "pt"
    ? `Abre ${dayNames[nextDay as keyof typeof dayNames]} às ${nextOpen}:00`
    : `Opens ${dayNames[nextDay as keyof typeof dayNames]} at ${nextOpen}:00`;
}

type NavbarProps = {
  itemCount: number;
  onOpenReceipt: () => void;
};

export function Navbar({ itemCount, onOpenReceipt }: NavbarProps) {
  const { language, setLanguage, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [navTone, setNavTone] = useState<"light" | "dark">("light");
  const [heroVisible, setHeroVisible] = useState(true);
  const [openMessage, setOpenMessage] = useState(() => getOpenMessage(language));
  const isOpen = openMessage === "Open now" || openMessage === "Aberto agora";

  useEffect(() => {
    const updateOpenMessage = () => setOpenMessage(getOpenMessage(language));
    updateOpenMessage();
    const timer = window.setInterval(updateOpenMessage, 60_000);
    return () => window.clearInterval(timer);
  }, [language]);

  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]"));
    let frame = 0;
    const updateTone = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const hero = document.getElementById("hero-stage");
        const heroRect = hero?.getBoundingClientRect();
        setHeroVisible(Boolean(heroRect && heroRect.top <= 84 && heroRect.bottom > 72));
        const active = sections.find((section) => {
          const rect = section.getBoundingClientRect();
          return rect.top <= 84 && rect.bottom > 72;
        });
        setNavTone(active?.dataset.navTheme === "dark" ? "dark" : "light");
      });
    };
    const observer = new MutationObserver(updateTone);
    sections.forEach((section) =>
      observer.observe(section, { attributes: true, attributeFilter: ["data-nav-theme"] }),
    );
    window.addEventListener("scroll", updateTone, { passive: true });
    window.addEventListener("resize", updateTone);
    updateTone();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", updateTone);
      window.removeEventListener("resize", updateTone);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className={`site-nav site-nav--${navTone}${heroVisible ? " site-nav--hero" : ""}`}>
      <div className="nav-inner">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          <img className="brand-logo" src={`${import.meta.env.BASE_URL}brand/logo.png`} alt="BICA Maputo" />
        </a>

        <nav className={`desktop-links${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
          <a href="#top" onClick={closeMenu}>{t("signatures")}</a>
          <a href="#vibe" onClick={closeMenu}>{t("ourVibe")}</a>
          <a href="#menu" onClick={closeMenu}>{t("fullMenu")}</a>
          <a href="#visit" onClick={closeMenu}>{t("visitUs")}</a>
          <div className="language-toggle" aria-label="Language">
            <button type="button" aria-pressed={language === "en"} onClick={() => setLanguage("en")}>EN</button>
            <span aria-hidden="true">/</span>
            <button type="button" aria-pressed={language === "pt"} onClick={() => setLanguage("pt")}>PT</button>
          </div>
          <span className="open-pill"><span className={`open-dot${isOpen ? " is-open" : ""}`} />{openMessage}</span>
        </nav>

        <div className="nav-actions">
          <button className="receipt-nav-button" type="button" onClick={onOpenReceipt} aria-label={`${t("order")}, ${itemCount} ${t("orderCount")}`}>
            <ShoppingBag size={18} strokeWidth={1.7} aria-hidden="true" />
            <span className="receipt-nav-label">{t("order")}</span>
            <span className="receipt-count">{itemCount}</span>
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? t("close") : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      </header>
    </>
  );
}
