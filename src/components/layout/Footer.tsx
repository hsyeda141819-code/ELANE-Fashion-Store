"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="border-t border-border bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand & Newsletter */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="font-serif text-3xl font-medium tracking-[0.28em] text-ivory"
            >
              ÉLANE
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sand/80">
              Quietly architectural womenswear crafted in small seasonal batches from mulberry silk, virgin wool, and traceable Mongolian cashmere.
            </p>

            <div className="mt-8">
              <p className="text-[11px] uppercase tracking-[0.2em] text-sand">
                The Atelier Journal
              </p>
              <p className="mt-1.5 text-xs text-sand/75">
                Receive early access to private capsules and seasonal lookbooks.
              </p>

              {subscribed ? (
                <p className="mt-4 border border-sand/30 bg-charcoal-soft px-4 py-3 text-xs tracking-wide text-ivory">
                  Thank you. Welcome to the ÉLANE Private List — use code{" "}
                  <span className="font-semibold underline">ELANE10</span> on
                  your first order.
                </p>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="mt-4 flex max-w-md border-b border-sand/40 pb-2"
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    className="w-full bg-transparent text-sm text-ivory placeholder:text-sand/50 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="ml-3 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-ivory transition-colors hover:text-sand"
                  >
                    Join
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-sand">
                Collections
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li>
                  <Link href="/shop" className="hover:text-ivory">
                    All Pieces
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/dresses"
                    className="hover:text-ivory"
                  >
                    Dresses
                  </Link>
                </li>
                <li>
                  <Link href="/collections/tops" className="hover:text-ivory">
                    Tops & Knitwear
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/trousers"
                    className="hover:text-ivory"
                  >
                    Tailored Trousers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/co-ord-sets"
                    className="hover:text-ivory"
                  >
                    Co-ord Sets
                  </Link>
                </li>
                <li>
                  <Link href="/collections/bags" className="hover:text-ivory">
                    Leather Bags
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/accessories"
                    className="hover:text-ivory"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-sand">
                Maison ÉLANE
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li>
                  <Link href="/about" className="hover:text-ivory">
                    Our Atelier & Craft
                  </Link>
                </li>
                <li>
                  <Link href="/lookbook" className="hover:text-ivory">
                    Editorial Lookbook
                  </Link>
                </li>
                <li>
                  <Link href="/wishlist" className="hover:text-ivory">
                    Saved Wishlist
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="hover:text-ivory">
                    Shopping Bag
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-sand">
                Client Care
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-ivory/80">
                <li>
                  <Link href="/contact" className="hover:text-ivory">
                    Contact Concierge
                  </Link>
                </li>
                <li>
                  <Link href="/contact#shipping" className="hover:text-ivory">
                    International Shipping
                  </Link>
                </li>
                <li>
                  <Link href="/contact#returns" className="hover:text-ivory">
                    Returns & Exchanges
                  </Link>
                </li>
                <li>
                  <Link href="/contact#boutiques" className="hover:text-ivory">
                    Paris & Milan Boutiques
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-sand/15 pt-8 text-xs text-sand/65 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} ÉLANE Maison. All prices in USD ($).</p>
          <p className="tracking-wider">
            Worldwide DHL Express Delivery · Simulated Demonstration Storefront
          </p>
        </div>
      </div>
    </footer>
  );
}
