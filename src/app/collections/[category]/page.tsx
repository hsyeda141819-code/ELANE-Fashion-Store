import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COLLECTIONS, getCollectionBySlug } from "@/data/collections";
import { ShopCatalog } from "@/components/shop/ShopCatalog";

interface CollectionPageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return COLLECTIONS.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { category } = await params;
  const collection = getCollectionBySlug(category);
  if (!collection) {
    return { title: "Collection Not Found" };
  }
  return {
    title: collection.name,
    description: collection.description,
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { category } = await params;
  const collection = getCollectionBySlug(category);

  if (!collection) {
    notFound();
  }

  return (
    <div>
      <section className="border-b border-border bg-ivory px-4 py-12 text-center sm:px-6 lg:py-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-taupe">
          {collection.tagline}
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          {collection.name}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-taupe">
          {collection.description}
        </p>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-xs uppercase tracking-[0.2em] text-taupe">
            Loading pieces...
          </div>
        }
      >
        <ShopCatalog lockedCategory={collection.slug} />
      </Suspense>
    </div>
  );
}
