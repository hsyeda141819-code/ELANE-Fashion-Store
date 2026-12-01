"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Heart, Ruler, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types/store";
import { formatPrice } from "@/lib/format";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { ProductCard } from "@/components/shop/ProductCard";
import { SizeGuideModal } from "@/components/product/SizeGuideModal";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem, showToast } = useCart();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const firstAvailableSize =
    product.sizes.find((s) => !product.outOfStockSizes?.includes(s)) ??
    product.sizes[0];

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState(firstAvailableSize);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("fabric");

  const saved = isWishlisted(product.id);

  const handleAddToBag = () => {
    addItem(product, selectedSize, selectedColor, 1, true);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    showToast(
      added
        ? `${product.name} saved to wishlist`
        : `${product.name} removed from wishlist`
    );
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-8 flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-taupe"
      >
        <Link href="/" className="hover:text-charcoal">
          Home
        </Link>
        <span>/</span>
        <Link
          href={`/collections/${product.category}`}
          className="hover:text-charcoal"
        >
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-charcoal">{product.name}</span>
      </nav>

      {/* Main Product Layout */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Image Gallery */}
        <div className="lg:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            {product.images.length > 1 && (
              <div className="order-2 flex gap-3 sm:order-1 sm:col-span-2 sm:flex-col">
                {product.images.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveImageIdx(idx)}
                    className={`relative aspect-[3/4] w-20 overflow-hidden border bg-ivory transition-all sm:w-full ${
                      activeImageIdx === idx
                        ? "border-charcoal"
                        : "border-transparent opacity-65 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} thumbnail ${idx + 1}`}
                      fill
                      className="object-cover"
                      sizes="100px"
                    />
                  </button>
                ))}
              </div>
            )}

            <div
              className={`order-1 relative aspect-[3/4] overflow-hidden bg-ivory sm:order-2 ${
                product.images.length > 1 ? "sm:col-span-10" : "sm:col-span-12"
              }`}
            >
              <Image
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
              {product.badge && (
                <span className="absolute left-4 top-4 bg-offwhite/92 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-charcoal">
                  {product.badge}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Product Details Panel */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              {product.categoryLabel}
            </p>
            <h1 className="mt-2 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
              {product.name}
            </h1>
            <p className="mt-1.5 text-sm text-taupe">{product.subtitle}</p>
            <p className="mt-4 text-xl font-medium text-charcoal">
              {formatPrice(product.price)}
            </p>

            <p className="mt-6 text-sm leading-relaxed text-charcoal-soft">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mt-7">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-taupe">
                  Color:{" "}
                  <span className="font-medium text-charcoal">
                    {selectedColor.name}
                  </span>
                </span>
              </div>
              <div className="mt-3 flex items-center gap-3">
                {product.colors.map((color) => {
                  const active = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select color ${color.name}`}
                      className={`h-7 w-7 rounded-full border transition-all ${
                        active
                          ? "border-charcoal ring-2 ring-charcoal ring-offset-2 ring-offset-offwhite"
                          : "border-charcoal/25 hover:scale-105"
                      }`}
                      style={{ backgroundColor: color.hex }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mt-7">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.18em] text-taupe">
                  Size:{" "}
                  <span className="font-medium text-charcoal">
                    {selectedSize}
                  </span>
                </span>
                {product.sizes[0] !== "One Size" && (
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(true)}
                    className="inline-flex items-center gap-1.5 text-xs text-charcoal underline underline-offset-4 hover:text-taupe"
                  >
                    <Ruler className="h-3.5 w-3.5" />
                    Size Guide
                  </button>
                )}
              </div>

              <div className="mt-3 grid grid-cols-5 gap-2">
                {product.sizes.map((size) => {
                  const unavailable = product.outOfStockSizes?.includes(size);
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={unavailable}
                      onClick={() => setSelectedSize(size)}
                      className={`border py-2.5 text-xs font-medium tracking-wider transition-colors ${
                        product.sizes.length === 1 ? "col-span-5" : ""
                      } ${
                        unavailable
                          ? "cursor-not-allowed border-border/60 bg-ivory/60 text-taupe/50 line-through"
                          : active
                            ? "border-charcoal bg-charcoal text-ivory"
                            : "border-border bg-ivory text-charcoal hover:border-charcoal"
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex gap-3">
              <button
                type="button"
                onClick={handleAddToBag}
                className="flex-1 bg-charcoal px-6 py-4 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-charcoal-soft"
              >
                Add to Bag — {formatPrice(product.price)}
              </button>
              <button
                type="button"
                onClick={handleWishlist}
                aria-label={saved ? "Remove from wishlist" : "Save to wishlist"}
                className="flex items-center justify-center border border-border bg-ivory px-4 text-charcoal transition-colors hover:border-charcoal"
              >
                <Heart
                  className={`h-5 w-5 stroke-[1.5] ${
                    saved ? "fill-charcoal text-charcoal" : ""
                  }`}
                />
              </button>
            </div>

            {/* Service Highlights */}
            <div className="mt-7 space-y-2.5 border-y border-border py-5 text-xs text-charcoal-soft">
              <div className="flex items-center gap-3">
                <Truck className="h-4 w-4 shrink-0 text-taupe" />
                <span>
                  Complimentary DHL Express shipping on orders over $350
                </span>
              </div>
              <div className="flex items-center gap-3">
                <ShieldCheck className="h-4 w-4 shrink-0 text-taupe" />
                <span>
                  30-day complimentary returns & international exchanges
                </span>
              </div>
            </div>

            {/* Accordions */}
            <div className="divide-y divide-border">
              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === "fabric" ? "" : "fabric"
                    )
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.18em] text-charcoal"
                >
                  <span>Fabric & Care</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === "fabric" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "fabric" && (
                  <ul className="space-y-1.5 pb-5 text-xs leading-relaxed text-taupe">
                    {product.fabricAndCare.map((line) => (
                      <li key={line}>• {line}</li>
                    ))}
                  </ul>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(openAccordion === "fit" ? "" : "fit")
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.18em] text-charcoal"
                >
                  <span>Size & Fit Notes</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === "fit" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "fit" && (
                  <p className="pb-5 text-xs leading-relaxed text-taupe">
                    {product.fitNotes}
                  </p>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenAccordion(
                      openAccordion === "shipping" ? "" : "shipping"
                    )
                  }
                  className="flex w-full items-center justify-between py-4 text-left text-xs uppercase tracking-[0.18em] text-charcoal"
                >
                  <span>Shipping & Packaging</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      openAccordion === "shipping" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openAccordion === "shipping" && (
                  <p className="pb-5 text-xs leading-relaxed text-taupe">
                    Dispatched in ÉLANE signature recycled cotton garment bags or dust pouches within 24 hours. Express delivery arrives in 2–4 business days worldwide.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 border-t border-border pt-14">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              Curated Pairings
            </p>
            <h2 className="mt-1 font-serif text-3xl text-charcoal">
              Complete the Silhouette
            </h2>
          </div>
          <Link
            href="/shop"
            className="text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-taupe"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      <SizeGuideModal
        isOpen={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />
    </div>
  );
}
