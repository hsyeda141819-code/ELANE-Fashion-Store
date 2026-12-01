"use client";

import { useEffect } from "react";
import { X } from "lucide-react";

interface SizeGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SIZE_ROWS = [
  { size: "XS", us: "0–2", eu: "32–34", uk: "4–6", bust: "80–84", waist: "62–66", hip: "88–92" },
  { size: "S", us: "4", eu: "36", uk: "8", bust: "85–88", waist: "67–70", hip: "93–96" },
  { size: "M", us: "6–8", eu: "38–40", uk: "10–12", bust: "89–94", waist: "71–76", hip: "97–102" },
  { size: "L", us: "10", eu: "42", uk: "14", bust: "95–100", waist: "77–82", hip: "103–108" },
  { size: "XL", us: "12–14", eu: "44–46", uk: "16–18", bust: "101–107", waist: "83–89", hip: "109–115" },
];

export function SizeGuideModal({ isOpen, onClose }: SizeGuideModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="ÉLANE International Size Guide"
    >
      <div
        className="fixed inset-0 bg-charcoal/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl border border-border bg-offwhite p-6 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between border-b border-border pb-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-taupe">
              Atelier Measurements
            </p>
            <h2 className="mt-1 font-serif text-2xl text-charcoal">
              International Size & Fit Guide
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-charcoal/70 hover:text-charcoal"
            aria-label="Close size guide"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-xs leading-relaxed text-taupe">
          All measurements below are body measurements in centimeters (cm). ÉLANE silhouettes are cut for an effortless drape; if you are between sizes, select the smaller size for tailored garments or your true size for relaxed silhouettes.
        </p>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border bg-ivory text-[10px] uppercase tracking-[0.16em] text-taupe">
                <th className="px-3 py-3">ÉLANE</th>
                <th className="px-3 py-3">US</th>
                <th className="px-3 py-3">EU</th>
                <th className="px-3 py-3">UK</th>
                <th className="px-3 py-3">Bust (cm)</th>
                <th className="px-3 py-3">Waist (cm)</th>
                <th className="px-3 py-3">Hip (cm)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70 text-charcoal">
              {SIZE_ROWS.map((row) => (
                <tr key={row.size}>
                  <td className="px-3 py-3 font-medium">{row.size}</td>
                  <td className="px-3 py-3 text-taupe">{row.us}</td>
                  <td className="px-3 py-3 text-taupe">{row.eu}</td>
                  <td className="px-3 py-3 text-taupe">{row.uk}</td>
                  <td className="px-3 py-3">{row.bust}</td>
                  <td className="px-3 py-3">{row.waist}</td>
                  <td className="px-3 py-3">{row.hip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
