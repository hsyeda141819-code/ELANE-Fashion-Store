import { FilterState, Product } from "@/types/store";

export const DEFAULT_FILTERS: FilterState = {
  category: "all",
  sizes: [],
  colors: [],
  maxPrice: 1200,
  badge: "all",
  sort: "featured",
  query: "",
};

export function filterAndSortProducts(
  products: Product[],
  filters: FilterState
): Product[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (filters.category !== "all" && product.category !== filters.category) {
      return false;
    }

    if (
      filters.sizes.length > 0 &&
      !filters.sizes.some(
        (size) =>
          product.sizes.includes(size) &&
          !product.outOfStockSizes?.includes(size)
      )
    ) {
      return false;
    }

    if (
      filters.colors.length > 0 &&
      !filters.colors.some((colorName) =>
        product.colors.some(
          (c) => c.name.toLowerCase() === colorName.toLowerCase()
        )
      )
    ) {
      return false;
    }

    if (product.price > filters.maxPrice) {
      return false;
    }

    if (filters.badge !== "all" && product.badge !== filters.badge) {
      return false;
    }

    if (normalizedQuery) {
      const searchable = [
        product.name,
        product.subtitle,
        product.categoryLabel,
        product.description,
        ...product.colors.map((c) => c.name),
      ]
        .join(" ")
        .toLowerCase();
      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (filters.sort) {
    case "price-asc":
      sorted.sort((a, b) => a.price - b.price);
      break;
    case "price-desc":
      sorted.sort((a, b) => b.price - a.price);
      break;
    case "newest":
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
    case "featured":
    default:
      sorted.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
      break;
  }

  return sorted;
}
