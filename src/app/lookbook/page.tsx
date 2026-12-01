import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { LOOKBOOK_ENTRIES } from "@/data/lookbook";
import { getProductBySlug } from "@/data/products";
import { formatPrice } from "@/lib/format";
import { LookbookAddButton } from "@/components/lookbook/LookbookAddButton";

export const metadata: Metadata = {
  title: "Editorial Lookbook",
  description:
    "Explore ÉLANE seasonal silhouettes and shop complete monochrome looks in ivory, beige, and charcoal.",
};

export default function LookbookPage() {
  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-14 text-center sm:px-6 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.24em] text-taupe">
          Autumn / Winter 2026
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          The Editorial Lookbook
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-taupe">
          Architectural studies in natural light, fluid silk, and double-faced tailoring. Select any piece below to inspect details or add directly to your bag.
        </p>
      </section>

      <div className="mx-auto max-w-7xl divide-y divide-border px-4 sm:px-6 lg:px-8">
        {LOOKBOOK_ENTRIES.map((look, index) => {
          const items = look.productSlugs
            .map((slug) => getProductBySlug(slug))
            .filter((p): p is NonNullable<typeof p> => Boolean(p));

          const reversed = index % 2 === 1;

          return (
            <section
              key={look.id}
              className="grid grid-cols-1 items-start gap-10 py-16 lg:grid-cols-12 lg:gap-14 lg:py-20"
            >
              <div
                className={`relative aspect-[3/4] overflow-hidden bg-ivory lg:col-span-6 ${
                  reversed ? "lg:order-2" : ""
                }`}
              >
                <Image
                  src={look.image}
                  alt={look.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>

              <div
                className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
                  {look.season}
                </p>
                <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                  {look.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                  {look.editorialNote}
                </p>

                <div className="mt-8 border-t border-border pt-6">
                  <p className="mb-4 text-[11px] uppercase tracking-[0.2em] text-taupe">
                    Featured in This Look
                  </p>
                  <ul className="space-y-4">
                    {items.map((product) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between gap-4 border border-border bg-ivory/70 p-3.5"
                      >
                        <div className="flex items-center gap-4">
                          <Link
                            href={`/products/${product.slug}`}
                            className="relative h-20 w-16 shrink-0 overflow-hidden bg-beige"
                          >
                            <Image
                              src={product.images[0]}
                              alt={product.name}
                              fill
                              className="object-cover"
                              sizes="64px"
                            />
                          </Link>
                          <div>
                            <Link
                              href={`/products/${product.slug}`}
                              className="font-serif text-lg text-charcoal hover:underline"
                            >
                              {product.name}
                            </Link>
                            <p className="text-xs text-taupe">
                              {product.subtitle}
                            </p>
                            <p className="mt-1 text-xs font-medium text-charcoal">
                              {formatPrice(product.price)}
                            </p>
                          </div>
                        </div>

                        <LookbookAddButton product={product} />
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href="/shop"
                  className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-charcoal underline underline-offset-4 hover:text-taupe"
                >
                  Explore Full Collection
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
