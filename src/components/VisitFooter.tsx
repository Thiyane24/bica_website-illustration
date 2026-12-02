import { ArrowUpRight, Instagram, MapPin, Star } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

export function VisitSection() {
  const { language, t } = useLanguage();
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=657+Av.+Julius+Nyerere%2C+Maputo";
  const timeSeparator = language === "pt" ? "a" : "to";

  return (
      <section className="visit-section" id="visit" data-nav-theme="dark">
        <div className="section-wrap visit-wrap">
          <div className="visit-heading">
            <p className="section-kicker section-kicker--light">Mundo's Maputo · 657 Av. Julius Nyerere</p>
            <h2>{t("visitTitle")}</h2>
          </div>
          <div className="visit-grid">
            <div className="visit-details">
              <div className="visit-address-block">
                <MapPin size={20} strokeWidth={1.7} aria-hidden="true" />
                <div>
                  <span className="visit-label">{t("addressLabel")}</span>
                  <a href={mapUrl} target="_blank" rel="noreferrer">
                    657 Av. Julius Nyerere<br />Maputo 1000, Mozambique
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <div className="hours-block">
                <span className="visit-label">{t("hoursLabel")}</span>
                <dl>
                  <div><dt>{t("weekdays")}</dt><dd>07:00 {timeSeparator} 19:00</dd></div>
                  <div><dt>{t("saturday")}</dt><dd>08:00 {timeSeparator} 20:00</dd></div>
                  <div><dt>{t("sunday")}</dt><dd>08:00 {timeSeparator} 18:00</dd></div>
                </dl>
              </div>
              <div className="visit-meta-row">
                <span className="rating-stars" aria-label="4.5 out of 5 stars">
                  <Star size={15} fill="currentColor" aria-hidden="true" /> 4.5
                </span>
                <span>{t("reviews")}</span>
              </div>
              <a className="button button--cream" href={mapUrl} target="_blank" rel="noreferrer">
                {t("directions")} <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
            <div className="map-frame">
              <iframe
                title="Map showing BICA Maputo on Av. Julius Nyerere"
                src="https://www.google.com/maps?q=657%20Av.%20Julius%20Nyerere%2C%20Maputo&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>
  );
}

export function SiteFooter() {
  const { t } = useLanguage();
  return (
      <footer className="site-footer">
        <div className="footer-main">
          <a className="wordmark wordmark--footer" href="#top">
            <img className="brand-logo" src={`${import.meta.env.BASE_URL}brand/logo.png`} alt="BICA Maputo" />
          </a>
          <p>{t("footerLine")}</p>
          <div className="footer-social">
            <span>{t("follow")}</span>
            <a href="https://www.instagram.com/bicamaputo/" target="_blank" rel="noreferrer" aria-label="BICA Maputo on Instagram">
              <Instagram size={18} aria-hidden="true" />
            </a>
            <a className="tiktok-link" href="https://www.tiktok.com/@bicamaputo" target="_blank" rel="noreferrer" aria-label="BICA Maputo on TikTok">
              ♪
            </a>
          </div>
        </div>
        <div className="footer-legal">
          <span>© {new Date().getFullYear()} BICA Maputo</span>
          <a href="https://wa.me/258843990117">+258 84 399 0117</a>
        </div>
      </footer>
  );
}
