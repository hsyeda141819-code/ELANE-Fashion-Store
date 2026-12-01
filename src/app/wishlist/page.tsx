"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Trash2 } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { Product } from "@/types/store";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/format";

function WishlistRow({ product }: { product: Product }) {
  const { removeFromWishlist } = useWishlist();
  const { addItem } = useCart();
  const availableSizes = product.sizes.filter(
    (s) => !product.outOfStockSizes?.includes(s)
  );
  const [selectedSize, setSelectedSize] = useState(
    availableSizes[0] ?? "One Size"
  );

  return (
    <article className="flex flex-col border border-border bg-ivory/60">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[3/4] overflow-hidden bg-ivory"
      >
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-700 hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <Link
              href={`/products/${product.slug}`}
              className="font-serif text-lg text-charcoal hover:underline"
            >
              {product.name}
            </Link>
            <button
              type="button"
              onClick={() => removeFromWishlist(product.id)}
              aria-label={`Remove ${product.name} from wishlist`}
              className="p-1 text-taupe hover:text-charcoal"
            >
              <Trash2 className="h-4 w-4 stroke-[1.5]" />
            </button>
          </div>
          <p className="mt-1 text-xs text-taupe">{product.subtitle}</p>
          <p className="mt-2 text-sm font-medium text-charcoal">
            {formatPrice(product.price)}
          </p>
        </div>

        <div className="mt-4 flex items-center gap-2">
          {availableSizes.length > 1 && (
            <select
              value={selectedSize}
              onChange={(e) => setSelectedSize(e.target.value)}
              aria-label={`Select size for ${product.name}`}
              className="border border-border bg-offwhite px-2.5 py-2.5 text-xs text-charcoal focus:border-charcoal focus:outline-none"
            >
              {availableSizes.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          )}
          <button
            type="button"
            onClick={() => {
              addItem(product, selectedSize, product.colors[0], 1, true);
              removeFromWishlist(product.id);
            }}
            className="flex-1 bg-charcoal px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-charcoal-soft"
          >
            Move to Bag
          </button>
        </div>
      </div>
    </article>
  );
}

export default function WishlistPage() {
  const { wishlistIds } = useWishlist();
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-12 text-center sm:px-6 lg:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          Private Curation
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Saved Wishlist
        </h1>
        <p className="mt-2 text-xs uppercase tracking-[0.18em] text-taupe">
          {savedProducts.length}{" "}
          {savedProducts.length === 1 ? "Piece Saved" : "Pieces Saved"}
        </p>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        {savedProducts.length === 0 ? (
          <div className="border border-border bg-ivory px-6 py-16 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-beige text-taupe">
              <Heart className="h-6 w-6 stroke-[1.5]" />
            </div>
            <h2 className="mt-5 font-serif text-3xl text-charcoal">
              Your wishlist is empty
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-taupe">
              Save favorite dresses, tailored separates, and leather bags as you browse the ÉLANE collection.
            </p>
            <Link
              href="/shop"
              className="mt-7 inline-block bg-charcoal px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
            >
              Browse Collection
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {savedProducts.map((product) => (
              <WishlistRow key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
