"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { SearchModal } from "@/components/search/SearchModal";

const NAV_LINKS = [
  { href: "/shop", label: "Shop All" },
  { href: "/collections/dresses", label: "Dresses" },
  { href: "/collections/tops", label: "Tops" },
  { href: "/collections/trousers", label: "Trousers" },
  { href: "/collections/co-ord-sets", label: "Co-ord Sets" },
  { href: "/collections/bags", label: "Bags" },
  { href: "/lookbook", label: "Lookbook" },
  { href: "/about", label: "Atelier" },
];

export function Header() {
  const pathname = usePathname();
  const { totalItems, openDrawer } = useCart();
  const { wishlistIds } = useWishlist();
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = mobileOpenPath === pathname;
  const setMobileOpen = (open: boolean) =>
    setMobileOpenPath(open ? pathname : null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-charcoal px-4 py-2 text-center text-[10px] uppercase tracking-[0.22em] text-ivory">
        Complimentary International Express Shipping Over $350 · Code{" "}
        <span className="underline underline-offset-4">ELANE10</span> for 10%
        Welcome Privilege
      </div>

      {/* Main Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-300 ${
          scrolled
            ? "border-border bg-offwhite/95 backdrop-blur-md"
            : "border-border/70 bg-offwhite"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger + Left Search (mobile) */}
          <div className="flex items-center gap-3 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="p-1.5 text-charcoal"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5 stroke-[1.5]" />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="p-1.5 text-charcoal"
              aria-label="Search catalog"
            >
              <Search className="h-4.5 w-4.5 stroke-[1.5]" />
            </button>
          </div>

          {/* Desktop Left Links */}
          <nav
            aria-label="Primary categories"
            className="hidden items-center gap-4 lg:flex xl:gap-6"
          >
            {NAV_LINKS.slice(0, 5).map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`whitespace-nowrap text-[11px] uppercase tracking-[0.18em] transition-colors ${
                    active
                      ? "text-charcoal underline underline-offset-8"
                      : "text-charcoal/75 hover:text-charcoal"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Brand Wordmark */}
          <Link
            href="/"
            className="font-serif text-2xl font-medium tracking-[0.28em] text-charcoal sm:text-[28px]"
          >
            ÉLANE
          </Link>

          {/* Desktop Right Links + Actions */}
          <div className="flex items-center gap-5 sm:gap-6">
            <nav
              aria-label="Editorial and bags"
              className="hidden items-center gap-6 lg:flex"
            >
              {NAV_LINKS.slice(5).map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`text-[11px] uppercase tracking-[0.18em] transition-colors ${
                      active
                        ? "text-charcoal underline underline-offset-8"
                        : "text-charcoal/75 hover:text-charcoal"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="hidden p-1 text-charcoal/80 transition-colors hover:text-charcoal lg:block"
                aria-label="Search catalog"
              >
                <Search className="h-4.5 w-4.5 stroke-[1.5]" />
              </button>

              <Link
                href="/wishlist"
                className="relative p-1 text-charcoal/80 transition-colors hover:text-charcoal"
                aria-label="Wishlist"
              >
                <Heart className="h-4.5 w-4.5 stroke-[1.5]" />
                {wishlistIds.length > 0 && (
                  <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-charcoal px-1 text-[9px] font-medium text-ivory">
                    {wishlistIds.length}
                  </span>
                )}
              </Link>

              <button
                type="button"
                onClick={openDrawer}
                className="relative flex items-center gap-1.5 p-1 text-charcoal/80 transition-colors hover:text-charcoal"
                aria-label="Open shopping bag"
              >
                <ShoppingBag className="h-4.5 w-4.5 stroke-[1.5]" />
                <span className="text-[11px] font-medium tracking-wider text-charcoal">
                  ({totalItems})
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div
            className="fixed inset-0 bg-charcoal/40 backdrop-blur-[2px]"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col bg-offwhite px-6 py-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-serif text-xl tracking-[0.25em] text-charcoal">
                ÉLANE
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1 text-charcoal/70 hover:text-charcoal"
                aria-label="Close navigation menu"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="elane-scroll flex-1 overflow-y-auto py-6">
              <ul className="space-y-4">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-1 font-serif text-2xl text-charcoal transition-colors hover:text-taupe"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <Link
                    href="/collections/accessories"
                    onClick={() => setMobileOpen(false)}
                    className="block py-1 font-serif text-2xl text-charcoal transition-colors hover:text-taupe"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>

              <div className="mt-8 space-y-3 border-t border-border pt-6 text-xs uppercase tracking-[0.18em] text-taupe">
                <Link
                  href="/wishlist"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 hover:text-charcoal"
                >
                  Saved Wishlist ({wishlistIds.length})
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 hover:text-charcoal"
                >
                  Shopping Bag ({totalItems})
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block py-1 hover:text-charcoal"
                >
                  Client Care & Boutiques
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Search Overlay */}
      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
