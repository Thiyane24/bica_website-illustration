import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import {
  getMenuItemDescription,
  getMenuItemName,
  menuCategories,
  menuItems,
  type MenuCategory,
} from "../data/menu";
import { useLanguage, categoryLabels } from "../context/LanguageContext";
import { useOrder } from "../context/OrderContext";
import { ThermalReceipt } from "./ThermalReceipt";

type MenuFilter = "All" | MenuCategory;

function formatPrice(price: number, language: "en" | "pt") {
  return price === 0 ? (language === "pt" ? "Sob consulta" : "Ask Staff") : `${price} Mt`;
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuFilter>("All");
  const [search, setSearch] = useState("");
  const { language, t } = useLanguage();
  const { addItem } = useOrder();

  const visibleGroups = useMemo(() => {
    const query = search.trim().toLocaleLowerCase();
    const categories = activeCategory === "All" ? menuCategories : [activeCategory];
    return categories
      .map((category) => ({
        category,
        items: menuItems.filter((item) => {
          if (item.category !== category) return false;
          if (!query) return true;
          const searchableText = [
            item.name,
            item.namePt,
            item.description ?? "",
            item.descriptionPt ?? "",
          ].join(" ").toLocaleLowerCase();
          return searchableText.includes(query);
        }),
      }))
      .filter((group) => group.items.length > 0);
  }, [activeCategory, language, search]);

  return (
    <section className="menu-section" id="menu" data-nav-theme="light">
      <div className="section-wrap">
        <div className="menu-heading-row">
          <div>
            <p className="section-kicker">Breakfast · Coffee · Fruit</p>
            <h2>{t("menuTitle")}</h2>
            <p className="section-intro">{t("menuDescription")}</p>
          </div>
          <label className="menu-search">
            <span className="sr-only">{t("search")}</span>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder={t("search")}
            />
          </label>
        </div>

        <div className="menu-layout">
          <div className="menu-browser">
            <div className="category-tabs" role="group" aria-label={t("fullMenu")}>
              {(["All", ...menuCategories] as MenuFilter[]).map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`category-tab${category === activeCategory ? " is-active" : ""}`}
                  aria-pressed={category === activeCategory}
                  onClick={() => setActiveCategory(category)}
                >
                  {categoryLabels[language][category]}
                </button>
              ))}
            </div>

            {visibleGroups.length > 0 ? (
              visibleGroups.map(({ category, items }) => (
                <section className="menu-group" key={category} aria-labelledby={`group-${category}`}>
                  <div className="menu-group-heading">
                    <h3 id={`group-${category}`}>{categoryLabels[language][category]}</h3>
                    <span>{String(items.length).padStart(2, "0")} {language === "pt" ? "artigos" : "items"}</span>
                  </div>
                  <ul className="menu-list">
                    {items.filter((item) => !item.addOn).map((item) => {
                      const name = getMenuItemName(item, language);
                      const description = getMenuItemDescription(item, language);
                      return (
                        <li className="menu-item" key={item.id}>
                          <div className="menu-item-copy">
                            <div className="menu-item-title">
                              <h4>{name}</h4>
                              <span className="menu-item-price">{formatPrice(item.price, language)}</span>
                            </div>
                            {description && <p>{description}</p>}
                          </div>
                          <button
                            className="add-item-button"
                            type="button"
                            onClick={() => addItem(item)}
                            aria-label={`${item.askStaff ? t("askStaff") : t("add")} ${name}`}
                          >
                            <span>{item.askStaff ? t("askStaff") : t("add")}</span>
                            <span className="add-plus" aria-hidden="true">+</span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                  {items.some((item) => item.addOn) && (
                    <div className="menu-addons">
                      <h4>{t("makeYourOwnFillings")}</h4>
                      <div className="menu-addon-pills">
                        {items.filter((item) => item.addOn).map((item) => {
                          const name = getMenuItemName(item, language);
                          return (
                            <button
                              className="menu-addon-pill"
                              key={item.id}
                              type="button"
                              onClick={() => addItem(item)}
                              aria-label={`${t("add")} ${name}, ${formatPrice(item.price, language)}`}
                            >
                              <span>{name}</span>
                              <span className="menu-addon-price">{formatPrice(item.price, language)}</span>
                              <span className="menu-addon-plus" aria-hidden="true">+</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </section>
              ))
            ) : (
              <div className="menu-empty">
                <p>{t("menuSearchEmpty")}</p>
                <button type="button" className="text-button" onClick={() => setSearch("")}>{t("all")}</button>
              </div>
            )}
          </div>

          <ThermalReceipt />
        </div>
      </div>
    </section>
  );
}
