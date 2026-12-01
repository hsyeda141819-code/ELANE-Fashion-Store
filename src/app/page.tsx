import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COLLECTIONS } from "@/data/collections";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/shop/ProductCard";

export default function HomePage() {
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <div>
      {/* 1. Editorial Hero */}
      <section className="relative flex min-h-[78vh] items-end overflow-hidden bg-charcoal sm:min-h-[86vh]">
        <Image
          src="/images/hero-editorial.jpg"
          alt="ÉLANE Autumn Winter Campaign in warm ivory silk and sand tailoring"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-14 pt-28 sm:px-6 lg:px-8 lg:pb-20">
          <p className="text-[11px] uppercase tracking-[0.28em] text-ivory/85">
            Autumn / Winter Capsule 2026
          </p>
          <h1 className="mt-3 max-w-2xl font-serif text-4xl font-normal leading-[1.08] text-ivory sm:text-6xl lg:text-7xl">
            Quiet Architecture in Silk &amp; Wool
          </h1>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/85 sm:text-base">
            Effortless silhouettes sculpted in warm ivory, sand, and charcoal black—designed for unhurried movement across seasons.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2.5 bg-ivory px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-beige"
            >
              Shop Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/lookbook"
              className="inline-flex items-center border border-ivory/60 bg-charcoal/25 px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory backdrop-blur-sm transition-colors hover:bg-ivory hover:text-charcoal"
            >
              View Lookbook
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Category Showcase */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
              The Wardrobe
            </p>
            <h2 className="mt-1.5 font-serif text-3xl text-charcoal sm:text-4xl">
              Shop by Category
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-taupe"
          >
            Explore All Pieces
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {COLLECTIONS.map((collection) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className="group block"
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
                <Image
                  src={collection.image}
                  alt={collection.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
                />
                <div className="absolute inset-0 bg-charcoal/10 transition-opacity group-hover:opacity-0" />
              </div>
              <h3 className="mt-3 font-serif text-xl text-charcoal group-hover:underline">
                {collection.name}
              </h3>
              <p className="mt-0.5 text-[11px] text-taupe">
                {collection.tagline}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Capsule Grid */}
      <section className="border-y border-border bg-ivory/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
                Curated Edit
              </p>
              <h2 className="mt-1.5 font-serif text-3xl text-charcoal sm:text-4xl">
                Signature Silhouettes
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-charcoal underline underline-offset-4 hover:text-taupe"
            >
              Shop Full Catalog
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Editorial Lookbook Split */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
              <Image
                src="/images/lookbook-1.jpg"
                alt="ÉLANE Look 01 Ivory Silk Dress & Sand Blazer"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
            </div>
            <div className="relative mt-8 aspect-[3/4] overflow-hidden bg-ivory">
              <Image
                src="/images/lookbook-2.jpg"
                alt="ÉLANE Look 02 Tailored Wool Trousers & Silk Blouse"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 28vw"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
              Editorial Study
            </p>
            <h2 className="mt-2 font-serif text-3xl leading-tight text-charcoal sm:text-5xl">
              Proportion, Light &amp; Restraint
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-soft">
              Each ÉLANE capsule is conceived as a modular wardrobe: fluid bias-cut silks layered beneath double-faced tailoring, grounded by matte calfskin leather goods and brushed Mongolian cashmere.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
              Explore our seasonal lookbook to inspect full silhouettes and shop individual garments directly from each editorial frame.
            </p>
            <Link
              href="/lookbook"
              className="mt-8 inline-flex items-center gap-2.5 border border-charcoal bg-charcoal px-8 py-3.5 text-[11px] uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-charcoal-soft"
            >
              Explore the Lookbook
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. Atelier Craftsmanship Banner */}
      <section className="border-t border-border bg-beige/45">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 lg:order-1 lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
                The Atelier
              </p>
              <h2 className="mt-2 font-serif text-3xl leading-tight text-charcoal sm:text-4xl">
                Material Provenance First
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
                We partner directly with heritage family mills in Como, Biella, and Flanders—selecting natural, unblended fibers that age with grace and drape effortlessly over time.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
                <div>
                  <p className="font-serif text-2xl text-charcoal">30mm</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                    Mulberry Silk
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-charcoal">100%</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                    Natural Fibers
                  </p>
                </div>
                <div>
                  <p className="font-serif text-2xl text-charcoal">Small</p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-taupe">
                    Batch Runs
                  </p>
                </div>
              </div>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-charcoal underline underline-offset-4 hover:text-taupe"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="order-1 relative aspect-[4/3] overflow-hidden bg-ivory lg:order-2 lg:col-span-7">
              <Image
                src="/images/atelier-craft.jpg"
                alt="ÉLANE Paris and Milan pattern making and fabric atelier"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 58vw"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
