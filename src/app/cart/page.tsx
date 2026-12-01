"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import {
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  useCart,
} from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const {
    items,
    promoCode,
    subtotal,
    discountAmount,
    shippingRemaining,
    updateQuantity,
    removeItem,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [codeInput, setCodeInput] = useState("");
  const [promoStatus, setPromoStatus] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handlePromoSubmit = (e: FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(codeInput);
    setPromoStatus(res);
    if (res.ok) setCodeInput("");
  };

  const netSubtotal = subtotal - discountAmount;
  const estimatedShipping =
    netSubtotal === 0 || netSubtotal >= FREE_SHIPPING_THRESHOLD
      ? 0
      : STANDARD_SHIPPING_FEE;
  const estimatedTotal = netSubtotal + estimatedShipping;

  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-12 text-center sm:px-6 lg:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          Your Selection
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Shopping Bag
        </h1>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {items.length === 0 ? (
          <div className="border border-border bg-ivory px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige text-taupe">
              <ShoppingBag className="h-6 w-6 stroke-[1.5]" />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-charcoal">
              Your shopping bag is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-taupe">
              Discover our fluid silk dresses, tailored trousers, and handcrafted Italian leather bags.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block bg-charcoal px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Items Table */}
            <div className="lg:col-span-8">
              <div className="mb-6 border border-border bg-ivory px-5 py-3.5 text-xs tracking-wide text-charcoal-soft">
                {shippingRemaining === 0 ? (
                  <span>
                    Your order qualifies for{" "}
                    <strong className="font-medium text-charcoal">
                      complimentary international express shipping
                    </strong>
                    .
                  </span>
                ) : (
                  <span>
                    Add{" "}
                    <strong className="font-medium text-charcoal">
                      {formatPrice(shippingRemaining)}
                    </strong>{" "}
                    more to unlock complimentary international shipping.
                  </span>
                )}
              </div>

              <ul className="divide-y divide-border border-t border-border">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex flex-col gap-5 py-6 sm:flex-row sm:items-center"
                  >
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden bg-ivory"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="96px"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-4 sm:flex-row sm:items-center">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-taupe">
                          {item.categoryLabel}
                        </p>
                        <Link
                          href={`/products/${item.slug}`}
                          className="mt-1 block font-serif text-xl text-charcoal hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-taupe">
                          Color: {item.color.name} · Size: {item.size}
                        </p>
                        <p className="mt-1 text-xs text-charcoal-soft">
                          {formatPrice(item.price)} each
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-6 sm:justify-end">
                        <div className="inline-flex items-center border border-border bg-ivory">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            className="px-3 py-2 text-charcoal/80 hover:text-charcoal"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[32px] text-center text-xs font-medium text-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            className="px-3 py-2 text-charcoal/80 hover:text-charcoal"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="min-w-[68px] text-right text-sm font-medium text-charcoal">
                          {formatPrice(item.price * item.quantity)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          className="p-1 text-taupe transition-colors hover:text-charcoal"
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4 stroke-[1.5]" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Order Summary */}
            <aside className="lg:col-span-4">
              <div className="border border-border bg-ivory p-6 sm:p-8">
                <h2 className="font-serif text-2xl text-charcoal">
                  Order Summary
                </h2>

                {/* Promo Code */}
                <div className="mt-6 border-b border-border pb-6">
                  <label
                    htmlFor="promo-code"
                    className="block text-[10px] uppercase tracking-[0.2em] text-taupe"
                  >
                    Privilege Code (Try ELANE10)
                  </label>

                  {promoCode ? (
                    <div className="mt-2.5 flex items-center justify-between border border-charcoal/30 bg-offwhite px-3.5 py-2 text-xs">
                      <span className="font-medium tracking-wider text-charcoal">
                        {promoCode} APPLIED
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          removePromoCode();
                          setPromoStatus(null);
                        }}
                        aria-label="Remove privilege code"
                        className="text-taupe hover:text-charcoal"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handlePromoSubmit} className="mt-2 flex gap-2">
                      <input
                        id="promo-code"
                        type="text"
                        value={codeInput}
                        onChange={(e) => setCodeInput(e.target.value)}
                        placeholder="Enter code"
                        className="w-full border border-border bg-offwhite px-3 py-2 text-xs uppercase text-charcoal placeholder:normal-case placeholder:text-taupe focus:border-charcoal focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="shrink-0 border border-charcoal px-4 py-2 text-[10px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-ivory"
                      >
                        Apply
                      </button>
                    </form>
                  )}

                  {promoStatus && (
                    <p
                      className={`mt-2 text-xs ${
                        promoStatus.ok ? "text-charcoal" : "text-taupe"
                      }`}
                    >
                      {promoStatus.message}
                    </p>
                  )}
                </div>

                {/* Totals */}
                <div className="mt-6 space-y-3 text-sm">
                  <div className="flex justify-between text-taupe">
                    <span>Subtotal</span>
                    <span className="text-charcoal">
                      {formatPrice(subtotal)}
                    </span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-charcoal">
                      <span>Privilege Discount</span>
                      <span>−{formatPrice(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-taupe">
                    <span>Estimated Shipping</span>
                    <span className="text-charcoal">
                      {estimatedShipping === 0
                        ? "Complimentary"
                        : formatPrice(estimatedShipping)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-4 text-base font-medium text-charcoal">
                    <span>Estimated Total</span>
                    <span>{formatPrice(estimatedTotal)}</span>
                  </div>
                </div>

                <Link
                  href="/checkout"
                  className="mt-7 flex w-full items-center justify-center gap-2 bg-charcoal px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-charcoal-soft"
                >
                  Proceed to Checkout
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>

                <Link
                  href="/shop"
                  className="mt-3 block text-center text-xs uppercase tracking-[0.16em] text-taupe hover:text-charcoal"
                >
                  Continue Shopping
                </Link>
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
