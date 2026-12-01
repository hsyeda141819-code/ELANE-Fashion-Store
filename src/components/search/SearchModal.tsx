"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Search, X } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { formatPrice } from "@/lib/format";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = ["Silk", "Cashmere", "Trousers", "Co-ord", "Tote", "Ivory"];

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const text = `${p.name} ${p.subtitle} ${p.categoryLabel} ${p.description} ${p.colors
        .map((c) => c.name)
        .join(" ")}`.toLowerCase();
      return text.includes(trimmed);
    });
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-offwhite/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search ÉLANE catalog"
    >
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between border-b border-border px-6 py-5">
        <div className="flex flex-1 items-center gap-3">
          <Search className="h-4 w-4 text-taupe" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search dresses, silk tops, cashmere, leather bags..."
            autoFocus
            className="w-full bg-transparent text-base text-charcoal placeholder:text-taupe focus:outline-none sm:text-lg"
          />
        </div>
        <button
          type="button"
          onClick={onClose}
          className="ml-4 p-2 text-charcoal/70 transition-colors hover:text-charcoal"
          aria-label="Close search"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="elane-scroll mx-auto w-full max-w-5xl flex-1 overflow-y-auto px-6 py-8">
        <div className="mb-8 flex flex-wrap items-center gap-2">
          <span className="mr-2 text-[11px] uppercase tracking-[0.18em] text-taupe">
            Popular:
          </span>
          {SUGGESTED_TERMS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="border border-border bg-ivory px-3.5 py-1.5 text-xs text-charcoal transition-colors hover:border-charcoal"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="mb-5 flex items-center justify-between">
          <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
            {query.trim()
              ? `${results.length} ${results.length === 1 ? "Piece" : "Pieces"} Found`
              : "Curated Highlights"}
          </p>
          {query.trim() && (
            <Link
              href={`/shop?q=${encodeURIComponent(query.trim())}`}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-charcoal hover:underline"
            >
              View all in shop
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        {results.length === 0 ? (
          <div className="border border-border bg-ivory px-6 py-12 text-center">
            <p className="font-serif text-2xl text-charcoal">
              No pieces matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-sm text-taupe">
              Try searching for silk, cashmere, trousers, or explore our full collection.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {results.slice(0, 8).map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.slug}`}
                onClick={onClose}
                className="group block"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-ivory">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 50vw, 25vw"
                  />
                </div>
                <p className="mt-3 text-[10px] uppercase tracking-[0.18em] text-taupe">
                  {product.categoryLabel}
                </p>
                <h3 className="mt-1 font-serif text-base text-charcoal group-hover:underline">
                  {product.name}
                </h3>
                <p className="mt-0.5 text-xs text-charcoal-soft">
                  {formatPrice(product.price)}
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
