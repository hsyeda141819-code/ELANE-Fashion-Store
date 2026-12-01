"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const WISHLIST_STORAGE_KEY = "elane_wishlist_v1";
const WISHLIST_EVENT = "elane-wishlist-sync";

const EMPTY_IDS: string[] = [];
let cachedRaw: string | null = null;
let cachedIds: string[] = EMPTY_IDS;

function readWishlistSnapshot(): string[] {
  if (typeof window === "undefined") return EMPTY_IDS;
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (raw === cachedRaw) return cachedIds;
    cachedRaw = raw;
    if (!raw) {
      cachedIds = EMPTY_IDS;
      return cachedIds;
    }
    const parsed = JSON.parse(raw);
    cachedIds = Array.isArray(parsed) ? parsed : EMPTY_IDS;
    return cachedIds;
  } catch {
    return EMPTY_IDS;
  }
}

function subscribeWishlist(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(WISHLIST_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(WISHLIST_EVENT, handler);
  };
}

function writeWishlist(next: string[]) {
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedIds = next;
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    window.dispatchEvent(new Event(WISHLIST_EVENT));
  } catch {
    // Ignore storage errors
  }
}

interface WishlistContextValue {
  wishlistIds: string[];
  isWishlisted: (productId: string) => boolean;
  toggleWishlist: (productId: string) => boolean;
  removeFromWishlist: (productId: string) => void;
}

const WishlistContext = createContext<WishlistContextValue | undefined>(
  undefined
);

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const wishlistIds = useSyncExternalStore(
    subscribeWishlist,
    readWishlistSnapshot,
    () => EMPTY_IDS
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback((productId: string) => {
    const prev = readWishlistSnapshot();
    if (prev.includes(productId)) {
      writeWishlist(prev.filter((id) => id !== productId));
      return false;
    }
    writeWishlist([...prev, productId]);
    return true;
  }, []);

  const removeFromWishlist = useCallback((productId: string) => {
    const prev = readWishlistSnapshot();
    writeWishlist(prev.filter((id) => id !== productId));
  }, []);

  const value = useMemo(
    () => ({
      wishlistIds,
      isWishlisted,
      toggleWishlist,
      removeFromWishlist,
    }),
    [wishlistIds, isWishlisted, toggleWishlist, removeFromWishlist]
  );

  return (
    <WishlistContext.Provider value={value}>
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (!ctx) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return ctx;
}
