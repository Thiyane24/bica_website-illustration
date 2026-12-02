import { useEffect } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { useOrder } from "../context/OrderContext";
import { getMenuItemName } from "../data/menu";

type ThermalReceiptProps = {
  mobileOpen?: boolean;
  mobileDrawer?: boolean;
  onClose?: () => void;
};

export function ThermalReceipt({ mobileOpen = false, mobileDrawer = false, onClose }: ThermalReceiptProps) {
  const { language, t } = useLanguage();
  const { lines, itemCount, total, setQuantity } = useOrder();
  useEffect(() => {
    if (!mobileDrawer || !mobileOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose?.();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [mobileDrawer, mobileOpen, onClose]);

  const askStaffPrice = language === "pt" ? "Sob consulta" : "Ask Staff";
  const message = language === "pt"
    ? [
        "Olá, BICA! Gostaria de pedir:",
        ...lines.map(({ item, quantity }) =>
          `${quantity} x ${getMenuItemName(item, language)}: ${item.askStaff ? askStaffPrice : `${item.price * quantity} Mt`}`,
        ),
        `Total: ${total} Mt`,
      ].join("\n")
    : [
        "Hi BICA, I would like to order:",
        ...lines.map(({ item, quantity }) =>
          `${quantity} x ${getMenuItemName(item, language)}: ${item.askStaff ? askStaffPrice : `${item.price * quantity} Mt`}`,
        ),
        `Total: ${total} Mt`,
      ].join("\n");
  const whatsappUrl = `https://wa.me/258843990117?text=${encodeURIComponent(message)}`;

  return (
    <>
      {mobileOpen && <button className="receipt-backdrop is-visible" type="button" aria-label={t("close")} onClick={onClose} />}
      <aside
        id={mobileDrawer ? undefined : "receipt-panel"}
        className={`receipt-panel${mobileOpen ? " is-open" : ""}`}
        aria-label={t("receiptTitle")}
        aria-hidden={mobileDrawer && !mobileOpen ? true : undefined}
        inert={mobileDrawer && !mobileOpen ? true : undefined}
      >
        <div className="receipt-top-edge" aria-hidden="true" />
        <div className="receipt-heading">
          <div className="receipt-heading-brand">
            <img className="receipt-logo" src={`${import.meta.env.BASE_URL}brand/logo.png`} alt="BICA Maputo" />
            <h3>{t("receiptTitle")}</h3>
          </div>
          <button className="receipt-close" type="button" aria-label={t("close")} onClick={onClose}>
            <X size={19} />
          </button>
        </div>
        <p className="receipt-address">657 Av. Julius Nyerere, Maputo</p>
        <div className="receipt-rule" />
        {lines.length === 0 ? (
          <div className="receipt-empty">
            <p>{t("emptyReceipt")}</p>
            <span>{t("emptyReceiptAction")}</span>
          </div>
        ) : (
          <ul className="receipt-lines">
            {lines.map(({ item, quantity }) => (
              <li className="receipt-line" key={item.id}>
                <div className="receipt-line-name">
                  <strong>{getMenuItemName(item, language)}</strong>
                  <span>{item.askStaff ? askStaffPrice : `${item.price * quantity} Mt`}</span>
                </div>
                <div className="quantity-stepper" aria-label={`${getMenuItemName(item, language)} quantity`}>
                  <button type="button" aria-label={`Remove one ${getMenuItemName(item, language)}`} onClick={() => setQuantity(item.id, quantity - 1)}>
                    <Minus size={13} />
                  </button>
                  <span aria-live="polite">{quantity}</span>
                  <button type="button" aria-label={`Add one ${getMenuItemName(item, language)}`} onClick={() => setQuantity(item.id, quantity + 1)}>
                    <Plus size={13} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="receipt-rule receipt-rule--dashed" />
        <div className="receipt-total">
          <span>{t("total")}</span>
          <strong>{total} Mt</strong>
        </div>
        <a
          className={`whatsapp-button${itemCount === 0 ? " is-disabled" : ""}`}
          href={itemCount === 0 ? undefined : whatsappUrl}
          target="_blank"
          rel="noreferrer"
          aria-disabled={itemCount === 0}
          onClick={(event) => {
            if (itemCount === 0) event.preventDefault();
            else onClose?.();
          }}
        >
          <svg className="whatsapp-mark" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M20.5 11.5a8.5 8.5 0 0 1-12.6 7.4L3.5 20l1.1-4.1a8.5 8.5 0 1 1 15.9-4.4Z" />
            <path d="M8.2 7.3c.2-.3.4-.4.7-.4h.4c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.5.6c-.1.1-.2.3-.1.5.3.5.7 1 1.2 1.5.5.5 1 .9 1.6 1.2.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.3.3.3.5 0 .3-.1.7-.3 1-.2.4-.8.8-1.3.9-.5.1-1.2.1-2.1-.3-1.1-.4-2.3-1.2-3.4-2.3-1.1-1.1-1.9-2.4-2.2-3.4-.3-.8-.3-1.5.1-2 .2-.4.7-.9 1.1-1Z" />
          </svg>
          {t("sendOrder")}
        </a>
        <p className="receipt-note">{t("receiptNote")}</p>
        <div className="receipt-bottom-edge" aria-hidden="true" />
      </aside>
    </>
  );
}
