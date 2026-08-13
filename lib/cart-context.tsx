"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  ReactNode,
} from "react";
import { CartItem } from "@/types";

const STORAGE_KEY = "finca-el-arroyo:cart";

type CartContextValue = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  updateQuantity: (productId: string, variantLabel: string | undefined, quantity: number) => void;
  removeItem: (productId: string, variantLabel?: string) => void;
  clearCart: () => void;
  subtotal: number;
  totalCount: number;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

function lineKey(productId: string, variantLabel?: string) {
  return `${productId}::${variantLabel ?? ""}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Cargar carrito persistido al montar (solo cliente)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
    } catch {
      // localStorage no disponible; el carrito seguirá funcionando en memoria
    }
    setHydrated(true);
  }, []);

  // Persistir cada cambio
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // almacenamiento no disponible, se ignora silenciosamente
    }
  }, [items, hydrated]);

  const addItem: CartContextValue["addItem"] = (item, quantity = 1) => {
    setItems((prev) => {
      const key = lineKey(item.productId, item.variantLabel);
      const existing = prev.find(
        (p) => lineKey(p.productId, p.variantLabel) === key
      );
      if (existing) {
        return prev.map((p) =>
          lineKey(p.productId, p.variantLabel) === key
            ? { ...p, quantity: p.quantity + quantity }
            : p
        );
      }
      return [...prev, { ...item, quantity }];
    });
  };

  const updateQuantity: CartContextValue["updateQuantity"] = (
    productId,
    variantLabel,
    quantity
  ) => {
    setItems((prev) => {
      if (quantity <= 0) {
        return prev.filter(
          (p) => lineKey(p.productId, p.variantLabel) !== lineKey(productId, variantLabel)
        );
      }
      return prev.map((p) =>
        lineKey(p.productId, p.variantLabel) === lineKey(productId, variantLabel)
          ? { ...p, quantity }
          : p
      );
    });
  };

  const removeItem: CartContextValue["removeItem"] = (productId, variantLabel) => {
    setItems((prev) =>
      prev.filter(
        (p) => lineKey(p.productId, p.variantLabel) !== lineKey(productId, variantLabel)
      )
    );
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((sum, i) => sum + i.unitPrice * i.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        subtotal,
        totalCount,
        isCartOpen,
        openCart: () => setIsCartOpen(true),
        closeCart: () => setIsCartOpen(false),
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de <CartProvider>");
  return ctx;
}
