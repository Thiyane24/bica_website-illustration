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
          <svg className="whatsapp-mark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 1 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
          </svg>
          {t("sendOrder")}
        </a>
        <p className="receipt-note">{t("receiptNote")}</p>
        <div className="receipt-bottom-edge" aria-hidden="true" />
      </aside>
    </>
  );
}
