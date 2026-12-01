"use client";

import { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  useCart,
} from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export function CartDrawer() {
  const {
    items,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeItem,
    subtotal,
    discountAmount,
    shippingRemaining,
    totalItems,
  } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeDrawer();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  const netSubtotal = subtotal - discountAmount;
  const progressPercent = Math.min(
    100,
    Math.round((netSubtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px] transition-opacity"
        onClick={closeDrawer}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-offwhite shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <div className="flex items-center gap-2.5">
            <span className="font-serif text-xl tracking-wide text-charcoal">
              Shopping Bag
            </span>
            <span className="text-xs uppercase tracking-[0.16em] text-taupe">
              ({totalItems})
            </span>
          </div>
          <button
            type="button"
            onClick={closeDrawer}
            className="p-1.5 text-charcoal/70 transition-colors hover:text-charcoal"
            aria-label="Close shopping bag"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Complimentary Shipping Progress */}
        <div className="border-b border-border bg-ivory px-6 py-3.5">
          <p className="text-[11px] uppercase tracking-[0.14em] text-charcoal-soft">
            {shippingRemaining === 0
              ? "Complimentary international express shipping unlocked"
              : `Add ${formatPrice(shippingRemaining)} more for complimentary shipping`}
          </p>
          <div className="mt-2 h-1 w-full overflow-hidden bg-beige">
            <div
              className="h-full bg-charcoal transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Cart Items */}
        <div className="elane-scroll flex-1 overflow-y-auto px-6 py-6">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-ivory text-taupe">
                <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
              </div>
              <p className="mt-5 font-serif text-2xl text-charcoal">
                Your bag is currently empty
              </p>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-taupe">
                Explore our seasonal dresses, tailored separates, and sculptural leather goods.
              </p>
              <Link
                href="/shop"
                onClick={closeDrawer}
                className="mt-7 inline-block border border-charcoal bg-charcoal px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-4 border-b border-border/70 pb-6 last:border-b-0"
                >
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={closeDrawer}
                    className="relative h-28 w-22 shrink-0 overflow-hidden bg-ivory"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                      sizes="88px"
                    />
                  </Link>

                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={closeDrawer}
                          className="font-serif text-base leading-snug text-charcoal hover:underline"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="text-taupe transition-colors hover:text-charcoal"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      </div>
                      <div className="mt-1 flex items-center gap-2 text-xs text-taupe">
                        <span>{item.color.name}</span>
                        <span>·</span>
                        <span>Size {item.size}</span>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-border bg-ivory">
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity - 1)
                          }
                          className="px-2.5 py-1.5 text-charcoal/80 transition-colors hover:text-charcoal"
                          aria-label="Decrease quantity"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[26px] text-center text-xs font-medium text-charcoal">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateQuantity(item.key, item.quantity + 1)
                          }
                          className="px-2.5 py-1.5 text-charcoal/80 transition-colors hover:text-charcoal"
                          aria-label="Increase quantity"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>

                      <span className="text-sm font-medium text-charcoal">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Actions */}
        {items.length > 0 && (
          <div className="border-t border-border bg-ivory px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-taupe">
                <span>Subtotal</span>
                <span className="text-charcoal">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex items-center justify-between text-charcoal">
                  <span>Privilege Discount</span>
                  <span>−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <p className="text-[11px] text-taupe">
                Taxes and shipping calculated at checkout.
              </p>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={closeDrawer}
                className="flex items-center justify-center border border-charcoal bg-transparent px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-beige"
              >
                View Bag
              </Link>
              <Link
                href="/checkout"
                onClick={closeDrawer}
                className="flex items-center justify-center border border-charcoal bg-charcoal px-4 py-3 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
