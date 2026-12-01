import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { HeroCarousel } from "./components/HeroCarousel";
import { EditorialVibe } from "./components/EditorialVibe";
import { MenuSection } from "./components/MenuSection";
import { ThermalReceipt } from "./components/ThermalReceipt";
import { SiteFooter, VisitSection } from "./components/VisitFooter";
import { useOrder } from "./context/OrderContext";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  const [receiptOpen, setReceiptOpen] = useState(false);
  const { itemCount } = useOrder();
  useSmoothScroll();
  const openReceipt = () => {
    if (window.matchMedia("(max-width: 820px)").matches) {
      setReceiptOpen(true);
      return;
    }
    document.getElementById("receipt-panel")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <>
      <Navbar itemCount={itemCount} onOpenReceipt={openReceipt} />
      <main id="main">
        <HeroCarousel itemCount={itemCount} onOpenReceipt={openReceipt} />
        <EditorialVibe />
        <MenuSection />
        <VisitSection />
      </main>
      <SiteFooter />
      <div className="mobile-receipt">
        <ThermalReceipt mobileOpen={receiptOpen} mobileDrawer onClose={() => setReceiptOpen(false)} />
      </div>
    </>
  );
}
