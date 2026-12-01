"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { CategorySlug, FilterState, SortOption } from "@/types/store";
import { PRODUCTS } from "@/data/products";
import { COLLECTIONS } from "@/data/collections";
import { DEFAULT_FILTERS, filterAndSortProducts } from "@/lib/filters";
import { formatPrice } from "@/lib/format";
import { ProductCard } from "@/components/shop/ProductCard";

interface ShopCatalogProps {
  lockedCategory?: CategorySlug;
}

const SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "One Size"];
const COLOR_OPTIONS = [
  { name: "Warm Ivory", hex: "#F3EDE2" },
  { name: "Off-White", hex: "#FAF8F3" },
  { name: "Sand Beige", hex: "#D6CBB8" },
  { name: "Oatmeal", hex: "#C8BCA8" },
  { name: "Deep Taupe", hex: "#5C5349" },
  { name: "Charcoal Black", hex: "#1C1B19" },
];

export function ShopCatalog({ lockedCategory }: ShopCatalogProps) {
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";

  const [filters, setFilters] = useState<FilterState>({
    ...DEFAULT_FILTERS,
    category: lockedCategory ?? "all",
    query: urlQuery,
  });
  const [queryOverride, setQueryOverride] = useState<string | null>(null);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const effectiveFilters: FilterState = useMemo(
    () => ({
      ...filters,
      category: lockedCategory ?? filters.category,
      query: queryOverride ?? urlQuery,
    }),
    [filters, lockedCategory, queryOverride, urlQuery]
  );

  const results = useMemo(
    () => filterAndSortProducts(PRODUCTS, effectiveFilters),
    [effectiveFilters]
  );

  const toggleSize = (size: string) => {
    setFilters((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter((s) => s !== size)
        : [...prev.sizes, size],
    }));
  };

  const toggleColor = (colorName: string) => {
    setFilters((prev) => ({
      ...prev,
      colors: prev.colors.includes(colorName)
        ? prev.colors.filter((c) => c !== colorName)
        : [...prev.colors, colorName],
    }));
  };

  const resetFilters = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      category: lockedCategory ?? "all",
    });
    setQueryOverride("");
  };

  const activeFilterCount =
    (!lockedCategory && effectiveFilters.category !== "all" ? 1 : 0) +
    effectiveFilters.sizes.length +
    effectiveFilters.colors.length +
    (effectiveFilters.badge !== "all" ? 1 : 0) +
    (effectiveFilters.maxPrice < 1200 ? 1 : 0) +
    (effectiveFilters.query.trim() ? 1 : 0);

  const FilterPanel = (
    <div className="space-y-8">
      {/* Search within catalog */}
      <div>
        <label
          htmlFor="catalog-search"
          className="block text-[11px] uppercase tracking-[0.2em] text-charcoal"
        >
          Search
        </label>
        <div className="relative mt-3">
          <input
            id="catalog-search"
            type="text"
            value={effectiveFilters.query}
            onChange={(e) => setQueryOverride(e.target.value)}
            placeholder="Silk, cashmere, wool..."
            className="w-full border border-border bg-ivory px-3.5 py-2.5 text-xs text-charcoal placeholder:text-taupe focus:border-charcoal focus:outline-none"
          />
          {effectiveFilters.query && (
            <button
              type="button"
              onClick={() => setQueryOverride("")}
              className="absolute right-2.5 top-2.5 text-taupe hover:text-charcoal"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category */}
      {!lockedCategory && (
        <div>
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal">
            Category
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <button
                type="button"
                onClick={() =>
                  setFilters((prev) => ({ ...prev, category: "all" }))
                }
                className={`transition-colors ${
                  filters.category === "all"
                    ? "font-medium text-charcoal underline underline-offset-4"
                    : "text-taupe hover:text-charcoal"
                }`}
              >
                All Pieces
              </button>
            </li>
            {COLLECTIONS.map((col) => (
              <li key={col.slug}>
                <button
                  type="button"
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, category: col.slug }))
                  }
                  className={`transition-colors ${
                    filters.category === col.slug
                      ? "font-medium text-charcoal underline underline-offset-4"
                      : "text-taupe hover:text-charcoal"
                  }`}
                >
                  {col.name}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Size */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal">
          Size
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {SIZE_OPTIONS.map((size) => {
            const active = filters.sizes.includes(size);
            return (
              <button
                key={size}
                type="button"
                onClick={() => toggleSize(size)}
                className={`border px-3 py-1.5 text-xs transition-colors ${
                  active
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

      {/* Color Palette */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal">
          Color
        </h3>
        <ul className="mt-3 space-y-2.5">
          {COLOR_OPTIONS.map((color) => {
            const active = filters.colors.includes(color.name);
            return (
              <li key={color.name}>
                <button
                  type="button"
                  onClick={() => toggleColor(color.name)}
                  className="flex items-center gap-2.5 text-xs text-charcoal"
                >
                  <span
                    className={`h-4 w-4 rounded-full border transition-transform ${
                      active
                        ? "scale-110 border-charcoal ring-1 ring-charcoal ring-offset-2 ring-offset-offwhite"
                        : "border-charcoal/25"
                    }`}
                    style={{ backgroundColor: color.hex }}
                  />
                  <span className={active ? "font-medium" : "text-taupe"}>
                    {color.name}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Price Ceiling */}
      <div>
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal">
            Max Price
          </h3>
          <span className="text-xs font-medium text-charcoal">
            {formatPrice(filters.maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={200}
          max={1200}
          step={20}
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              maxPrice: Number(e.target.value),
            }))
          }
          aria-label="Maximum price filter"
          className="mt-3 w-full accent-charcoal"
        />
        <div className="mt-1 flex justify-between text-[10px] text-taupe">
          <span>$200</span>
          <span>$1,200</span>
        </div>
      </div>

      {/* Curation */}
      <div>
        <h3 className="text-[11px] uppercase tracking-[0.2em] text-charcoal">
          Edit
        </h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {["all", "New Arrival", "Bestseller", "Limited"].map((badge) => {
            const active = filters.badge === badge;
            return (
              <button
                key={badge}
                type="button"
                onClick={() => setFilters((prev) => ({ ...prev, badge }))}
                className={`border px-3 py-1.5 text-[11px] transition-colors ${
                  active
                    ? "border-charcoal bg-charcoal text-ivory"
                    : "border-border bg-ivory text-charcoal hover:border-charcoal"
                }`}
              >
                {badge === "all" ? "All Edits" : badge}
              </button>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="w-full border border-charcoal py-2.5 text-[11px] uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-ivory"
        >
          Reset All Filters
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Toolbar */}
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-4">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-border bg-ivory px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-charcoal lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <p className="text-xs uppercase tracking-[0.16em] text-taupe">
            Showing {results.length} {results.length === 1 ? "Piece" : "Pieces"}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="sort-select"
            className="text-[11px] uppercase tracking-[0.18em] text-taupe"
          >
            Sort By
          </label>
          <select
            id="sort-select"
            value={filters.sort}
            onChange={(e) =>
              setFilters((prev) => ({
                ...prev,
                sort: e.target.value as SortOption,
              }))
            }
            className="border border-border bg-ivory px-3 py-2 text-xs text-charcoal focus:border-charcoal focus:outline-none"
          >
            <option value="featured">Featured</option>
            <option value="newest">Newest Arrivals</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:col-span-3 lg:block">{FilterPanel}</aside>

        <div className="lg:col-span-9">
          {results.length === 0 ? (
            <div className="border border-border bg-ivory px-6 py-16 text-center">
              <p className="font-serif text-3xl text-charcoal">
                No pieces match your current selection
              </p>
              <p className="mt-2 text-sm text-taupe">
                Try clearing a filter or expanding your price range.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 border border-charcoal bg-charcoal px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-charcoal-soft"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3">
              {results.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter products"
        >
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px]"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-offwhite shadow-2xl">
            <div className="flex items-center justify-between border-b border-border px-6 py-5">
              <span className="font-serif text-xl text-charcoal">
                Filter Collection
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="p-1 text-charcoal/70 hover:text-charcoal"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="elane-scroll flex-1 overflow-y-auto px-6 py-6">
              {FilterPanel}
            </div>
            <div className="border-t border-border bg-ivory p-4">
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="w-full bg-charcoal py-3 text-[11px] uppercase tracking-[0.2em] text-ivory"
              >
                View {results.length} Pieces
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
