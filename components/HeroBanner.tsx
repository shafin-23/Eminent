"use client";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { PHOTO_SLOTS } from "@/lib/photos";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

const SHOP_CATEGORIES = [
  {
    title: "Bridal Dress",
    subtitle: "Zardozi & Nikah Couture",
    image: PHOTO_SLOTS.catBridal,
    filter: { category: "Pakistani Bridal Collection" },
    swatch: "#EADBC6",
  },
  {
    title: "Party Dress",
    subtitle: "Chiffon, Organza & Sharara",
    image: PHOTO_SLOTS.catParty,
    filter: { category: "Pakistani Party Wear" },
    swatch: "#F5D7DC",
  },
  {
    title: "Lawn Collections",
    subtitle: "Swiss Voile & Unstitched",
    image: PHOTO_SLOTS.catLawn,
    filter: { category: "Lawn Collection" },
    swatch: "#F8F3EA",
  },
  {
    title: "Shoes",
    subtitle: "Embroidered Khussa & Heels",
    image: PHOTO_SLOTS.catShoes,
    filter: { category: "Luxury Accessories (Shoes, Bags)" },
    swatch: "#E4C997",
  },
  {
    title: "Clutch Bags",
    subtitle: "Pearl & Silk Minaudières",
    image: PHOTO_SLOTS.catClutch,
    filter: { category: "Luxury Accessories (Shoes, Bags)" },
    swatch: "#F3CCD4",
  },
  {
    title: "Panjabi Collections",
    subtitle: "Royal Chikankari & Koti",
    image: PHOTO_SLOTS.catPanjabi,
    filter: { category: "Panjabi Collections" },
    swatch: "#F6EFE4",
  },
];

/**
 * Renders the bokeh-pink editorial hero campaign banner and the 6-department Shop by Category grid.
 */
export default function HeroBanner() {
  const { banners, jumpToCatalog } = useStore();

  return (
    <>
      {/* Premium Editorial Hero Banner + Featured Collections */}
      <section className="bokeh-pink-glow border-b border-[#C8A45D]/20 py-14 sm:py-20">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/45 bg-white/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#8E6C30] backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#C8A45D]" />
              {banners.heroEyebrow}
            </span>
            <h2 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.05] text-[#261E1B]">
              {banners.heroTitle}
            </h2>
            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#5C4D46]">
              {banners.heroSubtitle}
            </p>

            {/* Quick Spotlight Pills */}
            <div className="flex flex-wrap gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => jumpToCatalog({ onlyNew: true })}
                className="champagne-btn rounded-full px-6 py-3 text-xs sm:text-sm font-semibold"
              >
                Explore New Arrivals
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalog({ onlyFeatured: true })}
                className="rounded-full border border-[#C8A45D]/50 bg-white/85 px-5 py-3 text-xs sm:text-sm font-medium text-[#261E1B] transition hover:bg-white"
              >
                Featured Collections
              </button>
              <button
                type="button"
                onClick={() => jumpToCatalog({ onlyBest: true })}
                className="rounded-full border border-[#C8A45D]/50 bg-white/85 px-5 py-3 text-xs sm:text-sm font-medium text-[#261E1B] transition hover:bg-white"
              >
                Best Sellers
              </button>
            </div>

            {/* Marquee strip */}
            <div className="overflow-hidden rounded-full border border-[#C8A45D]/30 bg-white/60 py-2">
              <div className="animate-luxury-marquee text-[11px] font-medium uppercase tracking-[0.22em] text-[#8E6C30]">
                {[0, 1].map((dup) => (
                  <div key={dup} className="flex items-center gap-8 pr-8">
                    <span>Pakistani Bridal Couture</span>
                    <span>•</span>
                    <span>Luxury Unstitched &amp; Stitched</span>
                    <span>•</span>
                    <span>Polki &amp; Kundan Jewellery</span>
                    <span>•</span>
                    <span>BDT • PKR • EUR Checkout</span>
                    <span>•</span>
                    <span>Shop 123 Bashundhara R/A</span>
                    <span>•</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-white shadow-xl">
              <MediaSlot
                src={PHOTO_SLOTS.heroBanner}
                alt="Signature Couture Campaign Banner"
                slotLabel="public/photos/hero-banner.jpg"
                aspectClass="aspect-[3/4]"
                swatchHex="#F5D7DC"
              />
            </div>
            <div className="mt-8 overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-white shadow-xl">
              <MediaSlot
                src={PHOTO_SLOTS.partyWearBanner}
                alt="Pakistani Party Wear Edit"
                slotLabel="public/photos/party-wear-banner.jpg"
                aspectClass="aspect-[3/4]"
                swatchHex="#EADBC6"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category Grid (Bridal, Party, Lawn, Shoes, Clutch Bags, Panjabi) */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-8 py-14 sm:py-18">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
              Shop By Category
            </p>
            <h2 className="mt-1 font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#261E1B]">
              Curated House Departments
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#6E625C] max-w-md">
            Tap any department to shortlist Unstitched, Stitched, Bridal, Party Wear, Jewellery, Footwear, Clutch Bags, or Panjabi collections.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {SHOP_CATEGORIES.map((cat) => (
            <button
              key={cat.title}
              type="button"
              onClick={() => jumpToCatalog(cat.filter)}
              className="group text-left rounded-2xl border border-[#C8A45D]/25 bg-[#FDFBF7] p-2.5 transition hover:-translate-y-1 hover:border-[#C8A45D] hover:shadow-lg"
            >
              <div className="overflow-hidden rounded-xl border border-[#C8A45D]/20">
                <MediaSlot
                  src={cat.image}
                  alt={cat.title}
                  slotLabel={`public${cat.image}`}
                  aspectClass="aspect-[3/4]"
                  swatchHex={cat.swatch}
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between gap-1 px-1">
                <div>
                  <h3 className="font-serif-luxury text-lg font-semibold leading-tight text-[#261E1B]">
                    {cat.title}
                  </h3>
                  <p className="text-[11px] text-[#6E625C]">{cat.subtitle}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#967438] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </button>
          ))}
        </div>
      </section>
    </>
  );
}
