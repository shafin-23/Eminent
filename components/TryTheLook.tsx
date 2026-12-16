"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShoppingBag, Sparkles } from "lucide-react";
import { TRY_THE_LOOK_SETS } from "@/lib/data";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Complete Outfit Stylist pairing a signature dress with matching jewellery, footwear, and clutch,
 * recommending accessories based on cart contents and supporting one-click full-look checkout.
 */
export default function TryTheLook() {
  const { products, cart, fmt, addBundleToCart, addToCart } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeSet = TRY_THE_LOOK_SETS[activeIndex];
  const dress = products.find((p) => p.id === activeSet.dressId) ?? products[0];
  const jewellery = products.find((p) => p.id === activeSet.jewelleryId) ?? products[0];
  const shoes = products.find((p) => p.id === activeSet.shoesId) ?? products[0];
  const clutch = products.find((p) => p.id === activeSet.clutchId) ?? products[0];

  const bundlePieces = [dress, jewellery, shoes, clutch];
  const rawTotal = bundlePieces.reduce((sum, p) => sum + (p.discountPriceBDT ?? p.priceBDT), 0);
  const bundleTotal = Math.round(rawTotal * (1 - activeSet.bundleDiscountPct / 100));

  // Smart recommendations matched to whatever dress the customer currently added to Cart
  const cartRecommendedAccessories = useMemo(() => {
    if (!cart.length) return [];
    const inCartIds = new Set(cart.map((c) => c.productId));
    return products
      .filter(
        (p) =>
          (p.category === "Pakistani Jewellery" || p.category === "Luxury Accessories (Shoes, Bags)") &&
          !inCartIds.has(p.id)
      )
      .slice(0, 3);
  }, [cart, products]);

  return (
    <section id="try-the-look" className="marble-surface border-y border-[#C8A45D]/25 py-16 sm:py-22">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
              Complete Outfit Stylist
            </p>
            <h2 className="mt-1 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
              Try the Complete Look
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#6E625C]">
              Pair each signature dress with curated Pakistani jewellery, handcrafted heels, and a pearl clutch—and add the entire ensemble to your bag in one click.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TRY_THE_LOOK_SETS.map((set, idx) => (
              <button
                key={set.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  activeIndex === idx
                    ? "bg-[#C8A45D] text-[#241A13] shadow-sm"
                    : "border border-[#C8A45D]/35 bg-white text-[#4F4039]"
                }`}
              >
                {set.occasion}
              </button>
            ))}
          </div>
        </div>

        {/* Look Showcase Grid */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Full Look Visual Frame */}
          <div className="min-w-0 lg:col-span-5 rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-4 shadow-xl">
            <MediaSlot
              src={activeSet.imageSlot}
              alt={activeSet.title}
              slotLabel={`public${activeSet.imageSlot}`}
              aspectClass="aspect-[3/4] rounded-2xl"
              swatchHex="#F5D7DC"
            />
            <div className="mt-4 px-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#967438]">
                {activeSet.occasion}
              </span>
              <h3 className="mt-1 font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
                {activeSet.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#6E625C]">{activeSet.tagline}</p>
            </div>
          </div>

          {/* 4 Matching Pieces + Add Full Look */}
          <div className="min-w-0 lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bundlePieces.map((piece, idx) => {
                const roleLabel = ["1. Signature Dress", "2. Matching Jewellery", "3. Bridal / Party Footwear", "4. Pearl Clutch Bag"][idx];
                return (
                  <div
                    key={piece.id}
                    className="flex items-center gap-3.5 rounded-2xl border border-[#C8A45D]/30 bg-white p-3 shadow-sm"
                  >
                    <Link href={`/product/${piece.id}`} className="w-20 shrink-0 overflow-hidden rounded-xl border border-[#C8A45D]/20">
                      <MediaSlot
                        src={piece.images[0]}
                        alt={piece.name}
                        slotLabel={`public${piece.images[0]}`}
                        aspectClass="aspect-[3/4]"
                        swatchHex={piece.swatchHex}
                      />
                    </Link>
                    <div className="flex-1 min-w-0">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#967438]">{roleLabel}</p>
                      <Link href={`/product/${piece.id}`} className="font-serif-luxury text-lg font-semibold text-[#261E1B] hover:underline line-clamp-1">
                        {piece.name}
                      </Link>
                      <p className="text-xs font-semibold text-[#261E1B] mt-0.5">
                        {fmt(piece.discountPriceBDT ?? piece.priceBDT)}
                      </p>
                      <button
                        type="button"
                        onClick={() => addToCart(piece)}
                        className="mt-1.5 text-[11px] font-semibold text-[#8E6C30] hover:underline"
                      >
                        + Add individually
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Complete Look Checkout Summary Box */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#C8A45D]/40 bg-[#FDFBF7] p-5 shadow-md">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6C30]">
                  <CheckCircle2 className="h-4 w-4" /> Save {activeSet.bundleDiscountPct}% when adding the complete 4-piece ensemble
                </p>
                <div className="mt-1 flex items-baseline gap-3">
                  <span className="font-serif-luxury text-3xl font-semibold text-[#261E1B]">{fmt(bundleTotal)}</span>
                  <span className="text-sm line-through text-[#8E7F78]">{fmt(rawTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => addBundleToCart(bundlePieces, activeSet.title)}
                className="champagne-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs sm:text-sm font-semibold"
              >
                <ShoppingBag className="h-4 w-4" />
                Add Full Look to Bag (4 Pieces)
              </button>
            </div>

            {/* Cart-Aware Accessory Recommendations */}
            {cartRecommendedAccessories.length > 0 && (
              <div className="rounded-2xl border border-[#E8B8C3] bg-[#FAF2F1] p-4">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-[#6D3B4B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#C8A45D]" />
                  Recommended Accessories for Items in Your Bag
                </p>
                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {cartRecommendedAccessories.map((acc) => (
                    <div key={acc.id} className="flex items-center justify-between gap-2 rounded-xl bg-white/90 p-2.5 border border-[#C8A45D]/25">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-[#261E1B]">{acc.name}</p>
                        <p className="text-[11px] text-[#7D5E29]">{fmt(acc.discountPriceBDT ?? acc.priceBDT)}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(acc)}
                        className="shrink-0 rounded-full bg-[#C8A45D] px-2.5 py-1 text-[10px] font-semibold text-[#241A13]"
                      >
                        + Add
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
