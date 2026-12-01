export type CategorySlug =
  | "dresses"
  | "tops"
  | "trousers"
  | "co-ord-sets"
  | "bags"
  | "accessories";

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  category: CategorySlug;
  categoryLabel: string;
  price: number;
  compareAtPrice?: number;
  badge?: "New Arrival" | "Bestseller" | "Limited";
  colors: ProductColor[];
  sizes: string[];
  outOfStockSizes?: string[];
  images: string[];
  description: string;
  fabricAndCare: string[];
  fitNotes: string;
  featured?: boolean;
  createdAt: string;
}

export interface CollectionInfo {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
}

export interface LookbookEntry {
  id: string;
  title: string;
  season: string;
  editorialNote: string;
  image: string;
  productSlugs: string[];
}

export interface CartItem {
  key: string; // `${productId}__${size}__${colorName}`
  productId: string;
  slug: string;
  name: string;
  categoryLabel: string;
  price: number;
  image: string;
  size: string;
  color: ProductColor;
  quantity: number;
}

export type SortOption = "featured" | "newest" | "price-asc" | "price-desc";

export interface FilterState {
  category: CategorySlug | "all";
  sizes: string[];
  colors: string[];
  maxPrice: number;
  badge: string | "all";
  sort: SortOption;
  query: string;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  email: string;
  fullName: string;
  shippingAddress: string;
  city: string;
  country: string;
  postalCode: string;
  deliveryMethod: "standard" | "express";
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}
