"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { CartItem, Product, ProductColor } from "@/types/store";

export const FREE_SHIPPING_THRESHOLD = 350;
export const STANDARD_SHIPPING_FEE = 20;
export const EXPRESS_SHIPPING_FEE = 40;

const STORAGE_KEY = "elane_cart_v1";
const PROMO_STORAGE_KEY = "elane_promo_v1";
const CART_EVENT = "elane-cart-sync";

const PROMO_CODES: Record<string, number> = {
  ELANE10: 0.1,
  ATELIER15: 0.15,
};

const EMPTY_ITEMS: CartItem[] = [];
let cachedItemsRaw: string | null = null;
let cachedItemsValue: CartItem[] = EMPTY_ITEMS;

function readItemsSnapshot(): CartItem[] {
  if (typeof window === "undefined") return EMPTY_ITEMS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedItemsRaw) return cachedItemsValue;
    cachedItemsRaw = raw;
    if (!raw) {
      cachedItemsValue = EMPTY_ITEMS;
      return cachedItemsValue;
    }
    const parsed = JSON.parse(raw);
    cachedItemsValue = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedItemsValue;
  } catch {
    return EMPTY_ITEMS;
  }
}

function readPromoSnapshot(): string {
  if (typeof window === "undefined") return "";
  try {
    const saved = localStorage.getItem(PROMO_STORAGE_KEY) ?? "";
    return PROMO_CODES[saved] ? saved : "";
  } catch {
    return "";
  }
}

function subscribeStorage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(CART_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(CART_EVENT, handler);
  };
}

function writeItems(next: CartItem[]) {
  const serialized = JSON.stringify(next);
  cachedItemsRaw = serialized;
  cachedItemsValue = next;
  try {
    localStorage.setItem(STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore quota errors
  }
}

function writePromo(code: string) {
  try {
    if (code) {
      localStorage.setItem(PROMO_STORAGE_KEY, code);
    } else {
      localStorage.removeItem(PROMO_STORAGE_KEY);
    }
    window.dispatchEvent(new Event(CART_EVENT));
  } catch {
    // Ignore storage errors
  }
}

interface CartContextValue {
  items: CartItem[];
  isDrawerOpen: boolean;
  promoCode: string;
  discountRate: number;
  toastMessage: string | null;
  totalItems: number;
  subtotal: number;
  discountAmount: number;
  shippingRemaining: number;
  openDrawer: () => void;
  closeDrawer: () => void;
  addItem: (
    product: Product,
    size: string,
    color: ProductColor,
    quantity?: number,
    openCart?: boolean
  ) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  showToast: (message: string) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(
    subscribeStorage,
    readItemsSnapshot,
    () => EMPTY_ITEMS
  );
  const promoCode = useSyncExternalStore(
    subscribeStorage,
    readPromoSnapshot,
    () => ""
  );

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const openDrawer = useCallback(() => setIsDrawerOpen(true), []);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);

  const addItem = useCallback(
    (
      product: Product,
      size: string,
      color: ProductColor,
      quantity = 1,
      openCart = true
    ) => {
      const key = `${product.id}__${size}__${color.name}`;
      const prev = readItemsSnapshot();
      const existing = prev.find((item) => item.key === key);
      const next = existing
        ? prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, item.quantity + quantity) }
              : item
          )
        : [
            ...prev,
            {
              key,
              productId: product.id,
              slug: product.slug,
              name: product.name,
              categoryLabel: product.categoryLabel,
              price: product.price,
              image: product.images[0],
              size,
              color,
              quantity,
            },
          ];
      writeItems(next);
      setToastMessage(`${product.name} added to your bag`);
      if (openCart) {
        setIsDrawerOpen(true);
      }
    },
    []
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    const prev = readItemsSnapshot();
    const next =
      quantity <= 0
        ? prev.filter((item) => item.key !== key)
        : prev.map((item) =>
            item.key === key
              ? { ...item, quantity: Math.min(10, Math.max(1, quantity)) }
              : item
          );
    writeItems(next);
  }, []);

  const removeItem = useCallback((key: string) => {
    const prev = readItemsSnapshot();
    writeItems(prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    writeItems([]);
    writePromo("");
  }, []);

  const applyPromoCode = useCallback((rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Please enter a privilege code." };
    }
    const rate = PROMO_CODES[normalized];
    if (!rate) {
      return {
        ok: false,
        message: "Code not recognized. Try ELANE10 for 10% off.",
      };
    }
    writePromo(normalized);
    return {
      ok: true,
      message: `${normalized} applied (${Math.round(rate * 100)}% off).`,
    };
  }, []);

  const removePromoCode = useCallback(() => {
    writePromo("");
  }, []);

  const discountRate = promoCode ? (PROMO_CODES[promoCode] ?? 0) : 0;

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const discountAmount = useMemo(
    () => Math.round(subtotal * discountRate),
    [subtotal, discountRate]
  );

  const shippingRemaining = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - (subtotal - discountAmount)
  );

  const value = useMemo(
    () => ({
      items,
      isDrawerOpen,
      promoCode,
      discountRate,
      toastMessage,
      totalItems,
      subtotal,
      discountAmount,
      shippingRemaining,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
      showToast,
    }),
    [
      items,
      isDrawerOpen,
      promoCode,
      discountRate,
      toastMessage,
      totalItems,
      subtotal,
      discountAmount,
      shippingRemaining,
      openDrawer,
      closeDrawer,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
      applyPromoCode,
      removePromoCode,
      showToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
