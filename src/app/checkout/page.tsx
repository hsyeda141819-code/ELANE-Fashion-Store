"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Lock, ShieldCheck } from "lucide-react";
import {
  EXPRESS_SHIPPING_FEE,
  FREE_SHIPPING_THRESHOLD,
  STANDARD_SHIPPING_FEE,
  useCart,
} from "@/context/CartContext";
import { OrderRecord } from "@/types/store";
import { formatPrice } from "@/lib/format";

const COUNTRIES = [
  "United States",
  "United Kingdom",
  "France",
  "Italy",
  "Germany",
  "Canada",
  "Australia",
  "Japan",
  "United Arab Emirates",
  "Switzerland",
];

export default function CheckoutPage() {
  const { items, subtotal, discountAmount, clearCart } = useCart();

  const [email, setEmail] = useState("");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("United States");
  const [deliveryMethod, setDeliveryMethod] = useState<"standard" | "express">(
    "standard"
  );
  const [cardHolder, setCardHolder] = useState("");
  const [cardNumber, setCardNumber] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvc, setCardCvc] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(
    null
  );

  const netSubtotal = subtotal - discountAmount;
  const standardFee =
    netSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const shippingFee =
    deliveryMethod === "express" ? EXPRESS_SHIPPING_FEE : standardFee;
  const orderTotal = netSubtotal + shippingFee;

  const handleCardNumberChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 16);
    const grouped = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
    setCardNumber(grouped);
  };

  const handleExpiryChange = (val: string) => {
    const digits = val.replace(/\D/g, "").slice(0, 4);
    if (digits.length >= 3) {
      setCardExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
    } else {
      setCardExpiry(digits);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError("Your shopping bag is empty.");
      return;
    }

    if (
      !email.trim() ||
      !fullName.trim() ||
      !address.trim() ||
      !city.trim() ||
      !postalCode.trim()
    ) {
      setError("Please complete all required shipping details.");
      return;
    }

    const rawDigits = cardNumber.replace(/\s+/g, "");
    if (!cardHolder.trim() || rawDigits.length < 12 || cardExpiry.length < 4 || cardCvc.length < 3) {
      setError(
        "Please fill in the simulated demonstration payment fields (any 12–16 digit test number)."
      );
      return;
    }

    const randomCode = Math.floor(100000 + Math.random() * 900000);
    const order: OrderRecord = {
      orderNumber: `EL-${randomCode}`,
      createdAt: new Date().toISOString(),
      email: email.trim(),
      fullName: fullName.trim(),
      shippingAddress: address.trim(),
      city: city.trim(),
      country,
      postalCode: postalCode.trim(),
      deliveryMethod,
      items: [...items],
      subtotal,
      discount: discountAmount,
      shipping: shippingFee,
      total: orderTotal,
    };

    setConfirmedOrder(order);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="border border-border bg-ivory p-8 sm:p-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-charcoal text-ivory">
            <Check className="h-5 w-5" />
          </div>

          <p className="mt-6 text-[11px] uppercase tracking-[0.22em] text-taupe">
            Simulated Order Confirmation
          </p>
          <h1 className="mt-2 font-serif text-4xl text-charcoal">
            Thank you, {confirmedOrder.fullName}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
            Your demonstration order{" "}
            <strong className="font-medium text-charcoal">
              {confirmedOrder.orderNumber}
            </strong>{" "}
            has been recorded. No real payment was charged.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 border-y border-border py-6 text-xs sm:grid-cols-2">
            <div>
              <p className="uppercase tracking-[0.18em] text-taupe">
                Shipping Destination
              </p>
              <p className="mt-2 leading-relaxed text-charcoal">
                {confirmedOrder.fullName}
                <br />
                {confirmedOrder.shippingAddress}
                <br />
                {confirmedOrder.city}, {confirmedOrder.postalCode}
                <br />
                {confirmedOrder.country}
              </p>
            </div>
            <div>
              <p className="uppercase tracking-[0.18em] text-taupe">
                Delivery &amp; Contact
              </p>
              <p className="mt-2 leading-relaxed text-charcoal">
                {confirmedOrder.deliveryMethod === "express"
                  ? "DHL Express Priority (1–2 Business Days)"
                  : "International Standard (2–4 Business Days)"}
                <br />
                Confirmation sent to: {confirmedOrder.email}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              Items Ordered
            </p>
            <ul className="mt-4 space-y-4">
              {confirmedOrder.items.map((item) => (
                <li
                  key={item.key}
                  className="flex items-center justify-between gap-4 text-sm"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative h-14 w-11 shrink-0 overflow-hidden bg-beige">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover"
                        sizes="44px"
                      />
                    </div>
                    <div>
                      <p className="font-serif text-base text-charcoal">
                        {item.name}
                      </p>
                      <p className="text-xs text-taupe">
                        {item.color.name} · Size {item.size} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-medium text-charcoal">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-2 border-t border-border pt-4 text-sm">
              <div className="flex justify-between text-taupe">
                <span>Subtotal</span>
                <span className="text-charcoal">
                  {formatPrice(confirmedOrder.subtotal)}
                </span>
              </div>
              {confirmedOrder.discount > 0 && (
                <div className="flex justify-between text-charcoal">
                  <span>Privilege Discount</span>
                  <span>−{formatPrice(confirmedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-taupe">
                <span>Shipping</span>
                <span className="text-charcoal">
                  {confirmedOrder.shipping === 0
                    ? "Complimentary"
                    : formatPrice(confirmedOrder.shipping)}
                </span>
              </div>
              <div className="flex justify-between border-t border-border pt-3 text-base font-medium text-charcoal">
                <span>Total (Simulated)</span>
                <span>{formatPrice(confirmedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="bg-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
            >
              Continue Exploring
            </Link>
            <Link
              href="/"
              className="border border-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-charcoal hover:bg-beige"
            >
              Return Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          Checkout
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal">
          Your bag is empty
        </h1>
        <p className="mt-3 text-sm text-taupe">
          Add a piece to your shopping bag before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="mt-7 inline-block bg-charcoal px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
        >
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-10 text-center sm:px-6">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          ÉLANE Private Concierge Checkout
        </p>
        <h1 className="mt-1.5 font-serif text-3xl text-charcoal sm:text-4xl">
          Complete Your Order
        </h1>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="mb-8 flex items-center gap-3 border border-sand bg-ivory px-4 py-3 text-xs text-charcoal-soft">
          <ShieldCheck className="h-4 w-4 shrink-0 text-charcoal" />
          <span>
            <strong className="font-medium text-charcoal">
              Demonstration Checkout Only:
            </strong>{" "}
            Payment is simulated for portfolio demonstration. Do not enter real
            payment card credentials.
          </span>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Form Steps */}
          <div className="space-y-10 lg:col-span-7">
            {/* Step 1: Contact & Shipping */}
            <section>
              <h2 className="border-b border-border pb-3 font-serif text-2xl text-charcoal">
                1. Contact &amp; Shipping Address
              </h2>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-email"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-name"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Laurent"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Street Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="24 Rue Saint-Honoré, Apt 4B"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    City *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="New York"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="checkout-postal"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Postal Code *
                  </label>
                  <input
                    id="checkout-postal"
                    type="text"
                    required
                    value={postalCode}
                    onChange={(e) => setPostalCode(e.target.value)}
                    placeholder="10012"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-country"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Country / Region *
                  </label>
                  <select
                    id="checkout-country"
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  >
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Step 2: Delivery Method */}
            <section>
              <h2 className="border-b border-border pb-3 font-serif text-2xl text-charcoal">
                2. International Delivery
              </h2>

              <div className="mt-5 space-y-3">
                <label
                  className={`flex cursor-pointer items-center justify-between border p-4 transition-colors ${
                    deliveryMethod === "standard"
                      ? "border-charcoal bg-ivory"
                      : "border-border bg-offwhite"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === "standard"}
                      onChange={() => setDeliveryMethod("standard")}
                      className="accent-charcoal"
                    />
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        International Standard Courier
                      </p>
                      <p className="text-xs text-taupe">
                        2–4 business days · Tracked &amp; insured
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-charcoal">
                    {standardFee === 0
                      ? "Complimentary"
                      : formatPrice(standardFee)}
                  </span>
                </label>

                <label
                  className={`flex cursor-pointer items-center justify-between border p-4 transition-colors ${
                    deliveryMethod === "express"
                      ? "border-charcoal bg-ivory"
                      : "border-border bg-offwhite"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="delivery"
                      checked={deliveryMethod === "express"}
                      onChange={() => setDeliveryMethod("express")}
                      className="accent-charcoal"
                    />
                    <div>
                      <p className="text-sm font-medium text-charcoal">
                        DHL Express Priority Air
                      </p>
                      <p className="text-xs text-taupe">
                        1–2 business days · Signature garment box
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-medium text-charcoal">
                    {formatPrice(EXPRESS_SHIPPING_FEE)}
                  </span>
                </label>
              </div>
            </section>

            {/* Step 3: Simulated Payment */}
            <section>
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="font-serif text-2xl text-charcoal">
                  3. Simulated Payment
                </h2>
                <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-taupe">
                  <Lock className="h-3.5 w-3.5" />
                  Demo Mode
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="card-holder"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Name on Card (Demo) *
                  </label>
                  <input
                    id="card-holder"
                    type="text"
                    required
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    placeholder="Claire Laurent"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="card-number"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Test Card Number *
                  </label>
                  <input
                    id="card-number"
                    type="text"
                    inputMode="numeric"
                    required
                    value={cardNumber}
                    onChange={(e) => handleCardNumberChange(e.target.value)}
                    placeholder="4242 4242 4242 4242"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="card-expiry"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Expiry (MM/YY) *
                  </label>
                  <input
                    id="card-expiry"
                    type="text"
                    inputMode="numeric"
                    required
                    value={cardExpiry}
                    onChange={(e) => handleExpiryChange(e.target.value)}
                    placeholder="08/29"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="card-cvc"
                    className="block text-[11px] uppercase tracking-[0.18em] text-taupe"
                  >
                    Security Code *
                  </label>
                  <input
                    id="card-cvc"
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={4}
                    value={cardCvc}
                    onChange={(e) =>
                      setCardCvc(e.target.value.replace(/\D/g, "").slice(0, 4))
                    }
                    placeholder="123"
                    className="mt-1.5 w-full border border-border bg-ivory px-3.5 py-2.5 text-sm text-charcoal focus:border-charcoal focus:outline-none"
                  />
                </div>
              </div>

              {error && (
                <p className="mt-4 border border-charcoal/40 bg-beige px-4 py-3 text-xs text-charcoal">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="mt-7 w-full bg-charcoal px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Place Simulated Order — {formatPrice(orderTotal)}
              </button>
            </section>
          </div>

          {/* Right Order Review */}
          <aside className="lg:col-span-5">
            <div className="border border-border bg-ivory p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-serif text-2xl text-charcoal">
                Order Review ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>

              <ul className="mt-6 max-h-80 space-y-4 overflow-y-auto border-b border-border pb-6 pr-1 elane-scroll">
                {items.map((item) => (
                  <li
                    key={item.key}
                    className="flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative h-16 w-12 shrink-0 overflow-hidden bg-beige">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="48px"
                        />
                      </div>
                      <div>
                        <p className="font-serif text-base text-charcoal">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-taupe">
                          {item.color.name} · Size {item.size} × {item.quantity}
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-charcoal">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex justify-between text-taupe">
                  <span>Subtotal</span>
                  <span className="text-charcoal">{formatPrice(subtotal)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-charcoal">
                    <span>Privilege Discount</span>
                    <span>−{formatPrice(discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-taupe">
                  <span>Shipping</span>
                  <span className="text-charcoal">
                    {shippingFee === 0
                      ? "Complimentary"
                      : formatPrice(shippingFee)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-border pt-4 text-base font-medium text-charcoal">
                  <span>Total (USD)</span>
                  <span>{formatPrice(orderTotal)}</span>
                </div>
              </div>
            </div>
          </aside>
        </form>
      </div>
    </div>
  );
}
