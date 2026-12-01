"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { Product } from "@/types/store";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const saved = isWishlisted(product.id);
  const availableSizes = product.sizes.filter(
    (s) => !product.outOfStockSizes?.includes(s)
  );

  const handleQuickAdd = (size: string) => {
    addItem(product, size, product.colors[0], 1, true);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `${product.name} saved to wishlist`
        : `${product.name} removed from wishlist`
    );
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
        <Link
          href={`/products/${product.slug}`}
          className="relative block h-full w-full"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-700 ease-out ${
              product.images[1]
                ? "group-hover:scale-105 group-hover:opacity-0"
                : "group-hover:scale-105"
            }`}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} editorial view`}
              fill
              className="object-cover opacity-0 transition-all duration-700 ease-out group-hover:scale-105 group-hover:opacity-100"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          )}
        </Link>

        {/* Badge */}
        {product.badge && (
          <span className="pointer-events-none absolute left-3 top-3 bg-offwhite/92 px-2.5 py-1 text-[9px] uppercase tracking-[0.2em] text-charcoal backdrop-blur-sm">
            {product.badge}
          </span>
        )}

        {/* Wishlist Toggle */}
        <button
          type="button"
          onClick={handleToggleWishlist}
          aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-offwhite/85 text-charcoal backdrop-blur-sm transition-all hover:bg-offwhite"
        >
          <Heart
            className={`h-4 w-4 stroke-[1.5] ${
              saved ? "fill-charcoal text-charcoal" : ""
            }`}
          />
        </button>

        {/* Quick Add Bar (desktop hover) */}
        <div className="absolute inset-x-3 bottom-3 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:block">
          <div className="border border-border/80 bg-offwhite/95 px-2.5 py-2 backdrop-blur-md">
            <p className="mb-1.5 text-center text-[9px] uppercase tracking-[0.2em] text-taupe">
              Quick Add
            </p>
            <div className="flex flex-wrap items-center justify-center gap-1">
              {availableSizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleQuickAdd(size)}
                  className="min-w-[28px] border border-transparent px-1.5 py-1 text-[10px] font-medium uppercase tracking-wider text-charcoal transition-colors hover:border-charcoal hover:bg-charcoal hover:text-ivory"
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Quick Add Pill */}
        <button
          type="button"
          onClick={() => handleQuickAdd(availableSizes[0] ?? "One Size")}
          aria-label={`Quick add ${product.name}`}
          className="absolute bottom-2.5 right-2.5 flex h-8 w-8 items-center justify-center bg-charcoal text-ivory shadow-sm md:hidden"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Product Info */}
      <div className="mt-3.5 flex flex-1 flex-col">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="font-serif text-lg leading-snug text-charcoal hover:underline"
          >
            {product.name}
          </Link>
          <span className="shrink-0 text-sm font-medium text-charcoal">
            {formatPrice(product.price)}
          </span>
        </div>

        <p className="mt-0.5 text-xs text-taupe">{product.subtitle}</p>

        {/* Color Swatches */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3 w-3 rounded-full border border-charcoal/20"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
      </div>
    </article>
  );
}
