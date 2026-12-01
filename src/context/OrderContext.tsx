import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "../data/menu";

export type ReceiptLine = {
  item: MenuItem;
  quantity: number;
};

type OrderContextValue = {
  lines: ReceiptLine[];
  itemCount: number;
  total: number;
  addItem: (item: MenuItem) => void;
  setQuantity: (id: string, quantity: number) => void;
  clearOrder: () => void;
};

const OrderContext = createContext<OrderContextValue | null>(null);

export function OrderProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<ReceiptLine[]>([]);

  const value = useMemo<OrderContextValue>(() => {
    const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
    const total = lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);

    return {
      lines,
      itemCount,
      total,
      addItem: (item) => {
        setLines((current) => {
          const found = current.find((line) => line.item.id === item.id);
          if (found) {
            return current.map((line) =>
              line.item.id === item.id ? { ...line, quantity: line.quantity + 1 } : line,
            );
          }
          return [...current, { item, quantity: 1 }];
        });
      },
      setQuantity: (id, quantity) => {
        setLines((current) =>
          quantity <= 0
            ? current.filter((line) => line.item.id !== id)
            : current.map((line) => (line.item.id === id ? { ...line, quantity } : line)),
        );
      },
      clearOrder: () => setLines([]),
    };
  }, [lines]);

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>;
}

export function useOrder() {
  const context = useContext(OrderContext);
  if (!context) throw new Error("useOrder must be used within OrderProvider");
  return context;
}
