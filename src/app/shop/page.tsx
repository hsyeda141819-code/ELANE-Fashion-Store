import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

export const metadata: Metadata = {
  title: "Shop All Pieces",
  description:
    "Explore the complete ÉLANE collection: silk dresses, cashmere tops, tailored wool trousers, co-ord sets, leather bags, and accessories.",
};

export default function ShopPage() {
  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-12 text-center sm:px-6 lg:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          Complete Collection
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          The ÉLANE Wardrobe
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-taupe">
          Seasonless silhouettes crafted in warm ivory, sand beige, off-white, and charcoal black.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-xs uppercase tracking-[0.2em] text-taupe">
            Loading collection...
          </div>
        }
      >
        <ShopCatalog />
      </Suspense>
    </div>
  );
}
