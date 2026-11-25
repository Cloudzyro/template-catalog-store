"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

export type CartItem = {
  slug: string;
  sku: string;
  name: string;
  brand: string;
  price: number;
  kind: string;
  tone: string;
  quantity: number;
};

type CartValue = {
  items: CartItem[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  open: () => void;
  close: () => void;
  add: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  setQuantity: (slug: string, quantity: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "catalog-cart-v1";
const CartContext = createContext<CartValue | null>(null);

function read(): CartItem[] {
  try {
    const parsed = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    setItems(read());
    loaded.current = true;
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setItems(read());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (!loaded.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage can be unavailable (private windows); the cart still works for this visit.
    }
  }, [items]);

  const add = useCallback<CartValue["add"]>((item, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((i) => i.slug === item.slug);
      if (existing) {
        return current.map((i) => (i.slug === item.slug ? { ...i, quantity: Math.min(99, i.quantity + quantity) } : i));
      }
      return [...current, { ...item, quantity }];
    });
    setOpen(true);
  }, []);

  const setQuantity = useCallback((slug: string, quantity: number) => {
    setItems((current) =>
      quantity <= 0
        ? current.filter((i) => i.slug !== slug)
        : current.map((i) => (i.slug === slug ? { ...i, quantity: Math.min(99, quantity) } : i)),
    );
  }, []);

  const value = useMemo<CartValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.quantity, 0),
      subtotal: Math.round(items.reduce((n, i) => n + i.quantity * i.price, 0) * 100) / 100,
      isOpen,
      open: () => setOpen(true),
      close: () => setOpen(false),
      add,
      setQuantity,
      clear: () => setItems([]),
    }),
    [items, isOpen, add, setQuantity],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}

/** Where Check out goes: a hosted cart if one is set, otherwise the order request page. */
export function checkoutHref(items: CartItem[], checkoutUrl: string) {
  if (!checkoutUrl) return "/order/";
  const list = items.map((i) => `${i.sku}:${i.quantity}`).join(",");
  if (checkoutUrl.includes("{items}")) return checkoutUrl.replace("{items}", encodeURIComponent(list));
  return `${checkoutUrl}${checkoutUrl.includes("?") ? "&" : "?"}items=${encodeURIComponent(list)}`;
}
