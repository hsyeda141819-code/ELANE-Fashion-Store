import { Product } from "@/types/store";

const COLORS = {
  warmIvory: { name: "Warm Ivory", hex: "#F3EDE2" },
  offWhite: { name: "Off-White", hex: "#FAF8F3" },
  sandBeige: { name: "Sand Beige", hex: "#D6CBB8" },
  oatmeal: { name: "Oatmeal", hex: "#C8BCA8" },
  charcoal: { name: "Charcoal Black", hex: "#1C1B19" },
  espresso: { name: "Deep Taupe", hex: "#5C5349" },
};

export const PRODUCTS: Product[] = [
  {
    id: "elane-001",
    slug: "aurelia-bias-silk-slip-dress",
    name: "Aurelia Bias Silk Slip Dress",
    subtitle: "100% 30-momme mulberry silk satin",
    category: "dresses",
    categoryLabel: "Dresses",
    price: 490,
    badge: "Bestseller",
    colors: [COLORS.warmIvory, COLORS.charcoal, COLORS.sandBeige],
    sizes: ["XS", "S", "M", "L", "XL"],
    outOfStockSizes: ["XL"],
    images: [
      "/images/products/dress-silk-slip.jpg",
      "/images/lookbook-1.jpg",
    ],
    description:
      "Cut on the true 45-degree bias to skim the figure with liquid fluidity, the Aurelia Slip Dress features ultra-fine rouleau straps and a clean, unlined French-seamed finish.",
    fabricAndCare: [
      "100% Grade-6A mulberry silk (30-momme weight)",
      "French-seamed interior for gentle skin contact",
      "Dry clean only with specialist silk care",
      "Crafted in our Milan partner atelier",
    ],
    fitNotes:
      "Relaxed bias cut skims the body without clinging. Take your usual size; model is 177 cm wearing size S.",
    featured: true,
    createdAt: "2026-10-18",
  },
  {
    id: "elane-002",
    slug: "solene-crepe-column-dress",
    name: "Solène Crepe Column Dress",
    subtitle: "Double-faced virgin wool crepe",
    category: "dresses",
    categoryLabel: "Dresses",
    price: 620,
    badge: "New Arrival",
    colors: [COLORS.charcoal, COLORS.warmIvory],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/dress-charcoal-column.jpg",
      "/images/hero-editorial.jpg",
    ],
    description:
      "An architectural sleeveless column dress defined by sculpted darting, a crisp bateau neckline, and a discreet back vent for effortless stride.",
    fabricAndCare: [
      "96% virgin wool, 4% elastane double-faced crepe",
      "Breathable cupro lining in matching charcoal",
      "Cool iron under cloth or specialist dry clean",
    ],
    fitNotes:
      "Structured through the shoulder with an elongated straight silhouette. Fits true to size.",
    featured: true,
    createdAt: "2026-11-04",
  },
  {
    id: "elane-003",
    slug: "celeste-draped-silk-blouse",
    name: "Céleste Draped Silk Blouse",
    subtitle: "Asymmetric fluid silk charmeuse",
    category: "tops",
    categoryLabel: "Tops",
    price: 340,
    badge: "New Arrival",
    colors: [COLORS.offWhite, COLORS.sandBeige, COLORS.charcoal],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/top-draped-silk.jpg",
      "/images/lookbook-2.jpg",
    ],
    description:
      "Designed with a softly structured boat neckline and fluid long sleeves, the Céleste Blouse drapes naturally over tailored trousers or tucked softly into a bias skirt.",
    fabricAndCare: [
      "100% Italian silk charmeuse",
      "Clean French-seamed hem and wrist finish",
      "Dry clean only; steam lightly to release creases",
    ],
    fitNotes:
      "Fluid, slightly generous cut through the bodice. Select your normal size for intended drape.",
    featured: true,
    createdAt: "2026-11-10",
  },
  {
    id: "elane-004",
    slug: "noemi-ribbed-cashmere-shell",
    name: "Noémi Ribbed Cashmere Shell",
    subtitle: "Fine-gauge Mongolian cashmere knit",
    category: "tops",
    categoryLabel: "Tops",
    price: 295,
    badge: "Bestseller",
    colors: [COLORS.sandBeige, COLORS.warmIvory, COLORS.charcoal],
    sizes: ["XS", "S", "M", "L"],
    images: [
      "/images/products/top-ribbed-cashmere.jpg",
      "/images/products/trousers-ivory-linen.jpg",
    ],
    description:
      "Spun from 12-gauge combed cashmere in a fine vertical rib, offering weightless warmth beneath tailored outerwear or worn solo across transitional seasons.",
    fabricAndCare: [
      "100% Grade-A traceable Mongolian cashmere",
      "Hand wash cold with neutral wool detergent, dry flat",
      "Fold to store rather than hanging",
    ],
    fitNotes:
      "Slim, gently contoured rib knit with natural stretch. Size up if you prefer a looser fit.",
    featured: false,
    createdAt: "2026-10-05",
  },
  {
    id: "elane-005",
    slug: "veronique-pleated-wool-trousers",
    name: "Véronique Pleated Wool Trousers",
    subtitle: "High-waisted tailored virgin wool",
    category: "trousers",
    categoryLabel: "Trousers",
    price: 420,
    badge: "Bestseller",
    colors: [COLORS.charcoal, COLORS.espresso, COLORS.warmIvory],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/trousers-charcoal-pleated.jpg",
      "/images/lookbook-2.jpg",
    ],
    description:
      "Signature wide-leg trousers tailored with deep double front pleats, a clean extended waist tab, and full-length pooling hem.",
    fabricAndCare: [
      "100% fine merino virgin wool suiting",
      "Half-lined to the knee in breathable cupro",
      "Dry clean only; press along center crease",
    ],
    fitNotes:
      "High-rise tailored waist with a generous wide leg. Inseam measures 82 cm (32.3 in).",
    featured: true,
    createdAt: "2026-10-22",
  },
  {
    id: "elane-006",
    slug: "camille-ivory-linen-trousers",
    name: "Camille Ivory Linen Trousers",
    subtitle: "Relaxed Belgian linen-viscose blend",
    category: "trousers",
    categoryLabel: "Trousers",
    price: 360,
    colors: [COLORS.warmIvory, COLORS.sandBeige],
    sizes: ["XS", "S", "M", "L", "XL"],
    outOfStockSizes: ["XS"],
    images: ["/images/products/trousers-ivory-linen.jpg"],
    description:
      "Woven from a crease-resistant Belgian linen and silk-viscose blend that holds a crisp drape while staying airy in warmer climates.",
    fabricAndCare: [
      "68% Belgian flax linen, 32% breathable viscose",
      "Horn button fastening and side seam pockets",
      "Gentle machine wash cold or dry clean",
    ],
    fitNotes:
      "Mid-to-high rise with a relaxed straight-wide leg. True to size.",
    featured: false,
    createdAt: "2026-09-28",
  },
  {
    id: "elane-007",
    slug: "marais-linen-tailored-coord",
    name: "Marais Tailored Linen Co-ord Set",
    subtitle: "Sculpted waistcoat & pleated trousers",
    category: "co-ord-sets",
    categoryLabel: "Co-ord Sets",
    price: 580,
    badge: "New Arrival",
    colors: [COLORS.sandBeige, COLORS.warmIvory, COLORS.charcoal],
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      "/images/products/coord-sand-tailored.jpg",
      "/images/atelier-craft.jpg",
    ],
    description:
      "A two-piece architectural tailoring set pairing a sleek V-neck sleeveless vest with matching high-rise pleated wide-leg trousers.",
    fabricAndCare: [
      "75% European linen, 25% Tencel lyocell",
      "Covered tonal buttons & adjustable back waist cinch",
      "Dry clean recommended to preserve tailoring structure",
    ],
    fitNotes:
      "Sold as a matched two-piece set. Vest has subtle waist shaping; trousers sit cleanly at the natural waist.",
    featured: true,
    createdAt: "2026-11-12",
  },
  {
    id: "elane-008",
    slug: "louise-ivory-knit-coord-set",
    name: "Louise Ribbed Knit Co-ord Set",
    subtitle: "Relaxed cardigan & wide-leg knit trousers",
    category: "co-ord-sets",
    categoryLabel: "Co-ord Sets",
    price: 460,
    colors: [COLORS.offWhite, COLORS.oatmeal],
    sizes: ["XS", "S", "M", "L"],
    images: ["/images/products/coord-ivory-knit.jpg"],
    description:
      "Designed for elevated travel and unhurried days, combining an elongated button cardigan with fluid ribbed knit trousers in soft off-white.",
    fabricAndCare: [
      "70% extra-fine merino wool, 30% organic silk",
      "Hand wash cold separately, reshape and dry flat",
    ],
    fitNotes:
      "Relaxed, cozy drape with elasticated knit waistband. Choose your usual size.",
    featured: false,
    createdAt: "2026-10-14",
  },
  {
    id: "elane-009",
    slug: "atelier-structured-calfskin-tote",
    name: "Atelier Structured Leather Tote",
    subtitle: "Full-grain Italian calfskin",
    category: "bags",
    categoryLabel: "Bags",
    price: 780,
    badge: "Bestseller",
    colors: [COLORS.charcoal, COLORS.espresso],
    sizes: ["One Size"],
    images: [
      "/images/products/bag-charcoal-tote.jpg",
      "/images/lookbook-2.jpg",
    ],
    description:
      "Hand-crafted from smooth vegetable-tanned Italian calfskin with clean architectural gussets, suede-lined interior, and room for a 14-inch laptop.",
    fabricAndCare: [
      "100% full-grain Italian calfskin exterior",
      "Bonded tonal micro-suede lining with zipped pocket",
      "Store inside provided cotton dust bag; condition annually",
    ],
    fitNotes:
      "Dimensions: 38 cm W × 30 cm H × 14 cm D. Handle drop: 25 cm for effortless shoulder carry.",
    featured: true,
    createdAt: "2026-10-30",
  },
  {
    id: "elane-010",
    slug: "ivoire-crescent-shoulder-bag",
    name: "Ivoire Crescent Shoulder Bag",
    subtitle: "Supple nappa leather & brushed brass",
    category: "bags",
    categoryLabel: "Bags",
    price: 640,
    badge: "New Arrival",
    colors: [COLORS.warmIvory, COLORS.sandBeige, COLORS.charcoal],
    sizes: ["One Size"],
    images: ["/images/products/bag-ivory-shoulder.jpg"],
    description:
      "A softly sculpted crescent silhouette crafted in matte-finish warm ivory nappa leather, finished with a custom brushed champagne-brass clasp.",
    fabricAndCare: [
      "100% supple French lambskin nappa leather",
      "Adjustable buckle strap for shoulder or underarm wear",
      "Wipe gently with a dry, soft cotton cloth",
    ],
    fitNotes:
      "Dimensions: 27 cm W × 17 cm H × 8 cm D. Accommodates phone, compact wallet, keys, and sunglasses.",
    featured: true,
    createdAt: "2026-11-15",
  },
  {
    id: "elane-011",
    slug: "vallee-brushed-cashmere-wrap",
    name: "Vallée Brushed Cashmere Scarf",
    subtitle: "Oversized Mongolian cashmere wrap",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 245,
    badge: "Bestseller",
    colors: [COLORS.oatmeal, COLORS.warmIvory, COLORS.charcoal],
    sizes: ["One Size"],
    images: ["/images/products/acc-cashmere-scarf.jpg"],
    description:
      "Generously proportioned for layering over coats or evening dresses, teazel-brushed for a whisper-soft halo and finished with hand-twisted fringe.",
    fabricAndCare: [
      "100% brushed Mongolian cashmere",
      "Dry clean only; gently brush along the nap",
    ],
    fitNotes: "Generous wrap dimensions: 210 cm × 70 cm.",
    featured: false,
    createdAt: "2026-10-08",
  },
  {
    id: "elane-012",
    slug: "atelier-mulberry-silk-stole",
    name: "Atelier Mulberry Silk Stole",
    subtitle: "Sculpted evening silk twill drape",
    category: "accessories",
    categoryLabel: "Accessories",
    price: 210,
    badge: "Limited",
    colors: [COLORS.warmIvory, COLORS.offWhite, COLORS.sandBeige],
    sizes: ["One Size"],
    images: [
      "/images/products/acc-silk-stole.jpg",
      "/images/atelier-craft.jpg",
    ],
    description:
      "Loomed in Como from heavy-drape mulberry silk twill with hand-rolled edges, conceived to cascade effortlessly across bare shoulders or tailored lapels.",
    fabricAndCare: [
      "100% hand-rolled Italian mulberry silk twill",
      "Specialist dry clean only",
      "Store flat or loosely draped in acid-free tissue",
    ],
    fitNotes: "Generous evening proportions: 200 cm × 58 cm.",
    featured: true,
    createdAt: "2026-11-18",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const complementary = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...complementary].slice(0, limit);
}
