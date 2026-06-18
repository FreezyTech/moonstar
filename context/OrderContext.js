"use client";
import { createContext, useContext, useState } from "react";

const OrderContext = createContext();

export function OrderProvider({ children }) {
  const [items, setItems] = useState([]);

  const addItem = (item) =>
    setItems((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) return prev.map((i) => i.name === item.name ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <OrderContext.Provider value={{ items, addItem, totalItems }}>
      {children}
    </OrderContext.Provider>
  );
}

export const useOrder = () => useContext(OrderContext);
