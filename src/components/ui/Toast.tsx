"use client";

import { Check } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Toast() {
  const { toastMessage, isDrawerOpen } = useCart();

  if (!toastMessage || isDrawerOpen) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-charcoal/15 bg-charcoal px-5 py-3.5 text-xs tracking-wider text-ivory shadow-xl transition-all duration-300"
    >
      <Check className="h-3.5 w-3.5 text-sand" />
      <span className="uppercase tracking-[0.14em]">{toastMessage}</span>
    </div>
  );
}
