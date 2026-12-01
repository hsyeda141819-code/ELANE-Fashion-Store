import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Atelier",
  description:
    "Discover the ÉLANE philosophy: restrained silhouettes, heritage Italian & Belgian textiles, and small-batch craftsmanship.",
};

const PILLARS = [
  {
    number: "01",
    title: "Architectural Restraint",
    copy: "Every ÉLANE garment begins with line and proportion. Rather than chasing seasonal ornament, we refine collarbones, pleats, and bias seams until each silhouette feels timeless.",
  },
  {
    number: "02",
    title: "Noble Natural Fibers",
    copy: "We source 30-momme mulberry silk in Como, virgin merino wool in Biella, Belgian flax linen, and traceable Mongolian cashmere—avoiding synthetic shortcuts.",
  },
  {
    number: "03",
    title: "Responsible Small Batches",
    copy: "Collections are produced in numbered seasonal runs alongside family-owned European ateliers, minimizing excess stock while ensuring enduring seamwork.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-border bg-ivory px-4 py-14 text-center sm:px-6 lg:py-20">
        <p className="text-[11px] uppercase tracking-[0.24em] text-taupe">
          Maison ÉLANE
        </p>
        <h1 className="mt-2 font-serif text-4xl text-charcoal sm:text-5xl">
          Designed for Quiet Permanence
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-taupe">
          Founded between Paris and Milan, ÉLANE builds a calm, cohesive womenswear wardrobe rooted in warm ivory, sand, and charcoal black.
        </p>
      </section>

      {/* Atelier Image + Narrative */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="relative aspect-[4/3] overflow-hidden bg-ivory lg:col-span-7">
            <Image
              src="/images/atelier-craft.jpg"
              alt="ÉLANE Atelier draping table and natural textiles"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.2em] text-taupe">
              The Craft
            </p>
            <h2 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
              From Raw Silk to Tailored Form
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-charcoal-soft">
              Our pattern studio works directly on linen dress forms, testing how bias-cut silk moves in natural daylight and how double-pleated wool holds its crisp vertical line from morning through evening.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-charcoal-soft">
              Inside every piece, you will find French seams, cupro linings, mother-of-pearl buttons, and vegetable-tanned Italian calfskin—details meant to be felt only by the wearer.
            </p>
            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-2 bg-charcoal px-7 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-charcoal-soft"
            >
              Explore the Collection
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Three Pillars */}
      <section className="border-t border-border bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="border-t border-charcoal/20 pt-6"
              >
                <span className="text-[11px] uppercase tracking-[0.22em] text-taupe">
                  {pillar.number}
                </span>
                <h3 className="mt-2 font-serif text-2xl text-charcoal">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-soft">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
