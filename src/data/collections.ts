import { CollectionInfo } from "@/types/store";

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: "dresses",
    name: "Dresses",
    tagline: "Fluid Bias & Architectural Columns",
    description:
      "Cut from weighted mulberry silk and double-faced wool crepe, designed to move effortlessly from daylight gallery openings to evening gatherings.",
    image: "/images/products/dress-silk-slip.jpg",
  },
  {
    slug: "tops",
    name: "Tops",
    tagline: "Draped Silk & Fine Cashmere",
    description:
      "Refined foundational silhouettes crafted in breathable Italian silk charmeuse and Mongolian cashmere rib.",
    image: "/images/products/top-draped-silk.jpg",
  },
  {
    slug: "trousers",
    name: "Trousers",
    tagline: "Elongated Tailoring",
    description:
      "Precision high-waisted tailoring with double front pleats and sweeping wide-leg proportions in virgin wool and crisp linen.",
    image: "/images/products/trousers-charcoal-pleated.jpg",
  },
  {
    slug: "co-ord-sets",
    name: "Co-ord Sets",
    tagline: "Harmonized Separates",
    description:
      "Monochromatic two-piece silhouettes engineered for quiet presence—tailored linen suiting and lofty fine-gauge knits.",
    image: "/images/products/coord-sand-tailored.jpg",
  },
  {
    slug: "bags",
    name: "Bags",
    tagline: "Sculptural Leather Goods",
    description:
      "Architectural totes and curved crescent shoulder bags hand-finished in full-grain Italian calfskin with brushed brass hardware.",
    image: "/images/products/bag-charcoal-tote.jpg",
  },
  {
    slug: "accessories",
    name: "Accessories",
    tagline: "Quiet Finishing Notes",
    description:
      "Tactile brushed cashmere wraps and lustrous mulberry silk stoles conceived to anchor an enduring wardrobe.",
    image: "/images/products/acc-cashmere-scarf.jpg",
  },
];

export function getCollectionBySlug(slug: string): CollectionInfo | undefined {
  return COLLECTIONS.find((collection) => collection.slug === slug);
}
