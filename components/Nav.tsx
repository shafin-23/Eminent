"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";
import { CURRENCIES, CurrencyCode } from "@/lib/data";
import { useStore } from "./Store";
import BrandMark from "./BrandMark";
import { INTRO_DONE_EVENT } from "./CinematicIntro";

const NAV_ITEMS: { label: string; href: string; filter?: { category?: string; onlyNew?: boolean } }[] = [
  { label: "Home", href: "/#home" },
  { label: "New Arrivals", href: "/#collections", filter: { onlyNew: true } },
  { label: "Bridal", href: "/#bridal-spotlight" },
  { label: "Party Wear", href: "/#collections", filter: { category: "Pakistani Party Wear" } },
  { label: "Unstitched", href: "/#collections", filter: { category: "Luxury Unstitched Dresses" } },
  { label: "Stitched", href: "/#collections", filter: { category: "Stitched Dresses" } },
  { label: "Jewellery", href: "/#collections", filter: { category: "Pakistani Jewellery" } },
  { label: "Clutch Bags", href: "/#collections", filter: { category: "Luxury Accessories (Shoes, Bags)" } },
  { label: "Shoes Collections", href: "/#collections", filter: { category: "Luxury Accessories (Shoes, Bags)" } },
  { label: "Collections", href: "/#collections" },
  { label: "About Us", href: "/#about-us" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Sticky luxury header bar with currency switcher (BDT/PKR/EUR), centered brand logo,
 * full category navigation, search/account/wishlist/cart triggers, and mobile drawer.
 */
export default function Nav() {
  const {
    cartCount,
    wishlist,
    currency,
    setCurrency,
    setCartOpen,
    setWishlistOpen,
    setSearchOpen,
    setAccountOpen,
    jumpToCatalog,
  } = useStore();

  const [visible, setVisible] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const show = () => setVisible(true);
    window.addEventListener(INTRO_DONE_EVENT, show);
    const fallback = setTimeout(show, 4800);
    return () => {
      window.removeEventListener(INTRO_DONE_EVENT, show);
      clearTimeout(fallback);
    };
  }, []);

  // Closes the mobile menu and applies any category filter attached to the nav link
  const handleNavClick = (item: (typeof NAV_ITEMS)[number]) => {
    setMobileOpen(false);
    if (item.filter) {
      jumpToCatalog(item.filter);
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-[#C8A45D]/25 bg-[#FDFBF7]/92 backdrop-blur-lg transition-all duration-700 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        {/* Top bar matching reference video header */}
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-2 sm:gap-3 px-3 sm:px-8 py-2.5">
          {/* Left: Hamburger (mobile) + Currency Switcher */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex lg:hidden h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C8A45D]/35 bg-white/80 text-[#3F312A]"
            >
              <Menu className="h-4 w-4" />
            </button>

            <div className="relative flex items-center">
              <select
                aria-label="Select currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                className="appearance-none rounded-full border border-[#C8A45D]/40 bg-white/85 px-2.5 sm:px-3 py-1 sm:py-1.5 pr-5 sm:pr-6 text-[11px] sm:text-xs font-semibold text-[#3F312A] focus:outline-none focus:border-[#C8A45D]"
              >
                {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                  <option key={code} value={code}>
                    {CURRENCIES[code].symbol} {code}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-2 text-[10px] text-[#967438]">▾</span>
            </div>
          </div>

          {/* Center: Permanent Brand Logo settled cleanly from Intro */}
          <Link href="/#home" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <BrandMark size={34} />
            <div className="hidden sm:block leading-tight">
              <p className="font-serif-luxury text-lg md:text-xl font-semibold tracking-wide text-[#261E1B]">
                Eminent Queen&apos;s Attire
              </p>
              <p className="text-[10px] italic tracking-[0.14em] text-[#967438]">
                never Compromise with Quality
              </p>
            </div>
          </Link>

          {/* Right: Search, My Account, Wishlist, Shopping Cart */}
          <div className="flex items-center gap-1 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search products"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-transparent text-[#3F312A] transition hover:border-[#C8A45D]/35 hover:bg-white"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setAccountOpen(true)}
              aria-label="My Account"
              className="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-transparent text-[#3F312A] transition hover:border-[#C8A45D]/35 hover:bg-white"
            >
              <User className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setWishlistOpen(true)}
              aria-label="Wishlist"
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-transparent text-[#3F312A] transition hover:border-[#C8A45D]/35 hover:bg-white"
            >
              <Heart className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E8B8C3] px-1 text-[10px] font-bold text-[#261E1B]">
                {wishlist.length}
              </span>
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              aria-label="Shopping Cart"
              className="relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-[#FAF6F0] text-[#261E1B] transition hover:bg-[#C8A45D] hover:text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#C8A45D] px-1 text-[10px] font-bold text-[#241A13]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Navigation Menu Row (All PDF Categories) */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex mx-auto max-w-[1440px] items-center justify-center gap-1 border-t border-[#C8A45D]/15 px-6 py-1.5"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className="whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium tracking-wide text-[#4D3F39] transition hover:bg-[#F5D7DC]/45 hover:text-[#261E1B]"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      {/* Mobile Responsive Hamburger Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[130] lg:hidden">
          <div className="absolute inset-0 bg-[#261E1B]/45 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <aside className="relative flex h-[100dvh] w-[82%] max-w-xs flex-col bg-[#FDFBF7] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#C8A45D]/25 px-5 py-4">
              <div className="flex items-center gap-2">
                <BrandMark size={30} />
                <span className="font-serif-luxury text-lg font-semibold">Eminent Queen&apos;s</span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMobileOpen(false)}
                className="rounded-full p-1.5 text-[#5C4938] hover:bg-[#F5D7DC]/40"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0 overflow-y-auto px-4 py-4 space-y-1">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => handleNavClick(item)}
                  className="block rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#3F312A] hover:bg-[#F5D7DC]/40"
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-3 mt-3 border-t border-[#C8A45D]/20">
                <Link
                  href="/cart"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-[#C8A45D] px-4 py-2.5 text-sm font-semibold text-[#241A13]"
                >
                  <ShoppingBag className="h-4 w-4" /> View Bag &amp; Checkout ({cartCount})
                </Link>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
