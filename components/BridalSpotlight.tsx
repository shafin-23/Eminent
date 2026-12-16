"use client";
import { Crown, Eye, ShoppingBag } from "lucide-react";
import { PHOTO_SLOTS } from "@/lib/photos";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Scoped Bridal Dark Mode Spotlight section highlighting bridal couture & custom fitting
 * under warm champagne spotlighting without altering the main light luxury theme.
 */
export default function BridalSpotlight() {
  const { products, banners, fmt, addToCart, setQuickViewProduct, jumpToCatalog } = useStore();

  const bridalItems = products.filter(
    (p) =>
      p.category === "Pakistani Bridal Collection" ||
      p.category === "Semi-Bridal Collection" ||
      p.subCategory === "Bridal Wear"
  ).slice(0, 4);

  return (
    <section id="bridal-spotlight" className="bridal-spotlight-bg relative overflow-hidden py-16 sm:py-24 text-[#FAF6F0]">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#C8A45D]/25 pb-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DFC28C]/40 bg-white/5 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#DFC28C]">
              <Crown className="h-3.5 w-3.5" /> Bridal Dark Mode Spotlight
            </span>
            <h2 className="mt-3 font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#FDFBF7]">
              {banners.bridalTitle}
            </h2>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#D7CCC4]">
              {banners.bridalSubtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => jumpToCatalog({ category: "Pakistani Bridal Collection" })}
            className="champagne-btn self-start lg:self-auto rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
          >
            View All Bridal Couture
          </button>
        </div>

        {/* Highlight Banner + Bridal Cards under warm spotlights */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-4 overflow-hidden rounded-3xl border border-[#DFC28C]/35 bg-[#1B1317] p-3 shadow-2xl">
            <MediaSlot
              src={PHOTO_SLOTS.bridalSpotlightBanner}
              alt="Bridal Spotlight Couture"
              slotLabel="public/photos/bridal-spotlight.jpg"
              aspectClass="aspect-[3/4] rounded-2xl"
              isDark
              accentHex="#DFC28C"
            />
            <div className="p-4">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#DFC28C]">Private Salon Fitting</p>
              <p className="mt-1 font-serif-luxury text-2xl text-[#FDFBF7]">
                Custom Lehenga &amp; Nikah Tailoring
              </p>
              <p className="mt-1 text-xs text-[#C8BBB3]">
                Book a private bridal consultation at Shop 123, Rupayan Shopping Square, Bashundhara R/A.
              </p>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {bridalItems.map((item) => (
              <div
                key={item.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-[#DFC28C]/25 bg-[#1B1418]/90 p-3 shadow-xl transition hover:border-[#DFC28C]/60"
              >
                <button
                  type="button"
                  onClick={() => setQuickViewProduct(item)}
                  className="relative overflow-hidden rounded-2xl text-left cursor-pointer"
                >
                  <MediaSlot
                    src={item.images[0]}
                    alt={item.name}
                    slotLabel={`public${item.images[0]}`}
                    aspectClass="aspect-[4/3]"
                    isDark
                    swatchHex={item.swatchHex}
                    accentHex="#DFC28C"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-[#130E11]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#DFC28C] border border-[#DFC28C]/35">
                    {item.sku}
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-3 pt-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#DFC28C]">{item.category}</p>
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(item)}
                      className="mt-1 text-left font-serif-luxury text-2xl font-semibold text-[#FDFBF7] leading-snug hover:underline"
                    >
                      {item.name}
                    </button>
                    <p className="mt-1 text-xs text-[#BFB2AA] line-clamp-2">{item.fabric}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#DFC28C]/15 pt-3">
                    <div>
                      <span className="text-base font-semibold text-[#DFC28C]">
                        {fmt(item.discountPriceBDT ?? item.priceBDT)}
                      </span>
                      {item.discountPriceBDT && (
                        <span className="ml-2 text-xs line-through text-[#8E7F78]">{fmt(item.priceBDT)}</span>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuickViewProduct(item)}
                        aria-label={`Quick view ${item.name}`}
                        className="rounded-full border border-[#DFC28C]/35 p-2 text-[#DFC28C] hover:bg-white/10"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => addToCart(item)}
                        className="champagne-btn inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" /> Add
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
