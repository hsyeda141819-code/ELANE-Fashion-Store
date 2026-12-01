"use client";

import { useState } from "react";
import { Product } from "@/types/store";
import { useCart } from "@/context/CartContext";

export function LookbookAddButton({ product }: { product: Product }) {
  const { addItem } = useCart();
  const availableSizes = product.sizes.filter(
    (s) => !product.outOfStockSizes?.includes(s)
  );
  const [size, setSize] = useState(availableSizes[0] ?? "One Size");

  return (
    <div className="flex flex-col items-end gap-2 sm:flex-row sm:items-center">
      {availableSizes.length > 1 && (
        <select
          value={size}
          onChange={(e) => setSize(e.target.value)}
          aria-label={`Select size for ${product.name}`}
          className="border border-border bg-offwhite px-2.5 py-2 text-xs text-charcoal focus:border-charcoal focus:outline-none"
        >
          {availableSizes.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      )}
      <button
        type="button"
        onClick={() => addItem(product, size, product.colors[0], 1, true)}
        className="shrink-0 border border-charcoal bg-charcoal px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-charcoal-soft"
      >
        Add
      </button>
    </div>
  );
}
