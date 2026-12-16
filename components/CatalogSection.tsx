"use client";
import { useEffect, useMemo, useState } from "react";
import { LayoutGrid, SlidersHorizontal, Sparkles, X } from "lucide-react";
import { PRODUCT_CATEGORIES, SubOccasion } from "@/lib/data";
import { useStore } from "./Store";
import ProductCard from "./ProductCard";
import RackShowcase from "./RackShowcase";

type SortKey = "newest" | "price-asc" | "price-desc" | "best-selling";

const SUB_OCCASIONS: ("All" | SubOccasion)[] = ["All", "Regular Wear", "Party Wear", "Bridal Wear"];

/**
 * Main interactive catalogue supporting Hanger Rail & Grid views, Unstitched/Stitched
 * 3-subcategory shortlist pills (Regular Wear / Party Wear / Bridal Wear), and advanced filtering/sorting.
 */
export default function CatalogSection() {
  const { products, catalogFilterRequest } = useStore();

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedSubOccasion, setSelectedSubOccasion] = useState<"All" | SubOccasion>("All");
  const [stitchedFilter, setStitchedFilter] = useState<string>("All");
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [colorFilter, setColorFilter] = useState<string>("All");
  const [sizeFilter, setSizeFilter] = useState<string>("All");
  const [fabricFilter, setFabricFilter] = useState<string>("All");
  const [availabilityFilter, setAvailabilityFilter] = useState<string>("All");
  const [onlyNew, setOnlyNew] = useState(false);
  const [onlyBest, setOnlyBest] = useState(false);
  const [onlyFeatured, setOnlyFeatured] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [maxPriceBDT, setMaxPriceBDT] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<SortKey>("newest");
  const [filtersExpanded, setFiltersExpanded] = useState(false);
  const [viewMode, setViewMode] = useState<"rail" | "grid">("rail");

  // Sync external category/collection jumps from Nav or Hero Categories
  useEffect(() => {
    if (!catalogFilterRequest) return;
    setSelectedCategory(catalogFilterRequest.category || "All");
    setSelectedSubOccasion((catalogFilterRequest.subCategory as SubOccasion) || "All");
    setStitchedFilter(catalogFilterRequest.stitchedType || "All");
    setOnlyNew(Boolean(catalogFilterRequest.onlyNew));
    setOnlyBest(Boolean(catalogFilterRequest.onlyBest));
    setOnlyFeatured(Boolean(catalogFilterRequest.onlyFeatured));
  }, [catalogFilterRequest]);

  const uniqueBrands = useMemo(() => ["All", ...Array.from(new Set(products.map((p) => p.brand)))], [products]);
  const uniqueColors = useMemo(
    () => ["All", ...Array.from(new Set(products.flatMap((p) => p.colors.map((c) => c.name))))],
    [products]
  );
  const uniqueSizes = useMemo(
    () => ["All", ...Array.from(new Set(products.flatMap((p) => p.sizes)))],
    [products]
  );
  const uniqueFabrics = useMemo(
    () => ["All", "Silk", "Lawn", "Chiffon", "Organza", "Tissue", "Cotton", "Pearl / Brass"],
    []
  );

  const filteredProducts = useMemo(() => {
    const list = products.filter((p) => {
      const effectivePrice = p.discountPriceBDT ?? p.priceBDT;
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (selectedSubOccasion !== "All" && p.subCategory !== selectedSubOccasion) return false;
      if (stitchedFilter !== "All" && p.stitchedType !== stitchedFilter) return false;
      if (brandFilter !== "All" && p.brand !== brandFilter) return false;
      if (colorFilter !== "All" && !p.colors.some((c) => c.name === colorFilter)) return false;
      if (sizeFilter !== "All" && !p.sizes.includes(sizeFilter)) return false;
      if (fabricFilter !== "All" && !p.fabric.toLowerCase().includes(fabricFilter.toLowerCase().split(" ")[0])) {
        return false;
      }
      if (availabilityFilter !== "All" && p.availability !== availabilityFilter) return false;
      if (onlyNew && !p.isNewArrival) return false;
      if (onlyBest && !p.isBestSeller) return false;
      if (onlyFeatured && !p.isFeatured) return false;
      if (onlyDiscount && !p.discountPriceBDT) return false;
      if (effectivePrice > maxPriceBDT) return false;
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => (a.discountPriceBDT ?? a.priceBDT) - (b.discountPriceBDT ?? b.priceBDT));
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => (b.discountPriceBDT ?? b.priceBDT) - (a.discountPriceBDT ?? a.priceBDT));
    }
    if (sortBy === "best-selling") {
      return [...list].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.reviewsCount - a.reviewsCount);
    }
    return [...list].sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
  }, [
    products,
    selectedCategory,
    selectedSubOccasion,
    stitchedFilter,
    brandFilter,
    colorFilter,
    sizeFilter,
    fabricFilter,
    availabilityFilter,
    onlyNew,
    onlyBest,
    onlyFeatured,
    onlyDiscount,
    maxPriceBDT,
    sortBy,
  ]);

  // Clears all active category, occasion, fabric, price, and availability filters
  const resetAllFilters = () => {
    setSelectedCategory("All");
    setSelectedSubOccasion("All");
    setStitchedFilter("All");
    setBrandFilter("All");
    setColorFilter("All");
    setSizeFilter("All");
    setFabricFilter("All");
    setAvailabilityFilter("All");
    setOnlyNew(false);
    setOnlyBest(false);
    setOnlyFeatured(false);
    setOnlyDiscount(false);
    setMaxPriceBDT(100000);
  };

  return (
    <section id="collections" className="mx-auto max-w-[1400px] px-4 sm:px-8 py-14 sm:py-20">
      {/* Header + Quick Unstitched/Stitched Sub-Category Shortlist Controls (PDF Pages 3-4) */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
            Couture Catalogue &amp; Collections
          </p>
          <h2 className="mt-1 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
            Explore Every Collection
          </h2>
        </div>

        {/* View Mode Switcher + Sorting + Advanced Filters Toggle */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7] p-1">
            <button
              type="button"
              onClick={() => setViewMode("rail")}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === "rail" ? "bg-[#C8A45D] text-[#241A13]" : "text-[#5C4938]"
              }`}
            >
              Hanger Rail
            </button>
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                viewMode === "grid" ? "bg-[#C8A45D] text-[#241A13]" : "text-[#5C4938]"
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" /> Grid
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFiltersExpanded((v) => !v)}
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#261E1B] transition hover:border-[#C8A45D]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#967438]" />
            {filtersExpanded ? "Hide Filters" : "Advanced Filters"}
          </button>

          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7] px-4 py-2 text-xs font-semibold text-[#261E1B] focus:outline-none"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="best-selling">Sort: Best Selling</option>
            <option value="price-asc">Sort: Price Low to High</option>
            <option value="price-desc">Sort: Price High to Low</option>
          </select>
        </div>
      </div>

      {/* Category Pills with Live Counts (Horizontal swipe on mobile, wrap on desktop) */}
      <div className="mt-6 flex flex-nowrap sm:flex-wrap gap-2 overflow-x-auto pb-2 sm:overflow-visible sm:pb-0">
        {["All", ...PRODUCT_CATEGORIES].map((cat) => {
          const count = cat === "All" ? products.length : products.filter((p) => p.category === cat).length;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3.5 sm:px-4 py-2 text-xs font-medium transition ${
                selectedCategory === cat
                  ? "bg-[#261E1B] text-[#FAF6F0] shadow-sm"
                  : "border border-[#C8A45D]/30 bg-[#FDFBF7] text-[#4F4039] hover:border-[#C8A45D]"
              }`}
            >
              <span>{cat}</span>
              <em className={`not-italic rounded-full px-1.5 py-0.2 text-[10px] ${selectedCategory === cat ? "bg-[#C8A45D] text-[#241A13] font-bold" : "bg-[#FAF6F0] text-[#8E6C30]"}`}>
                {count}
              </em>
            </button>
          );
        })}
      </div>

      {/* Dedicated Unstitched / Stitched 3-Subcategory Shortlist Bar (Regular Wear / Party Wear / Bridal Wear) */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#C8A45D]/25 bg-[#FAF6F0] px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6C30] mr-1">
            <Sparkles className="h-3.5 w-3.5" /> Shortlist Occasion (Lawn / Party / Bridal):
          </span>
          {SUB_OCCASIONS.map((sub) => (
            <button
              key={sub}
              type="button"
              onClick={() => setSelectedSubOccasion(sub)}
              className={`rounded-full px-3.5 py-1 text-xs font-medium transition ${
                selectedSubOccasion === sub
                  ? "bg-[#C8A45D] text-[#241A13] font-semibold"
                  : "bg-white border border-[#C8A45D]/30 text-[#5C4938]"
              }`}
            >
              {sub === "Regular Wear" ? "1. Regular Wear (Lawn)" : sub === "Party Wear" ? "2. Party Wear" : sub === "Bridal Wear" ? "3. Bridal Wear" : "All Occasions"}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {["All", "Unstitched", "Stitched"].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStitchedFilter(st)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                stitchedFilter === st
                  ? "bg-[#E8B8C3] text-[#261E1B] font-semibold"
                  : "bg-white/80 border border-[#C8A45D]/25 text-[#5C4938]"
              }`}
            >
              {st === "All" ? "Both Stitched & Unstitched" : st}
            </button>
          ))}
        </div>
      </div>

      {/* Expandable Advanced Filter Panel (PDF Page 6) */}
      {filtersExpanded && (
        <div className="mt-4 rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-5 shadow-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Brand / House
              </label>
              <select
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2 text-xs"
              >
                {uniqueBrands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Colour
              </label>
              <select
                value={colorFilter}
                onChange={(e) => setColorFilter(e.target.value)}
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2 text-xs"
              >
                {uniqueColors.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Size
              </label>
              <select
                value={sizeFilter}
                onChange={(e) => setSizeFilter(e.target.value)}
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2 text-xs"
              >
                {uniqueSizes.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Fabric
              </label>
              <select
                value={fabricFilter}
                onChange={(e) => setFabricFilter(e.target.value)}
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2 text-xs"
              >
                {uniqueFabrics.map((f) => (
                  <option key={f}>{f}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Availability
              </label>
              <select
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2 text-xs"
              >
                <option>All</option>
                <option>In Stock</option>
                <option>Low Stock</option>
                <option>Pre-Order</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-wider text-[#8E6C30] mb-1">
                Max Price: ৳{maxPriceBDT.toLocaleString("en-IN")}
              </label>
              <input
                type="range"
                min={3000}
                max={100000}
                step={1000}
                value={maxPriceBDT}
                onChange={(e) => setMaxPriceBDT(Number(e.target.value))}
                className="w-full accent-[#C8A45D]"
              />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#C8A45D]/20 pt-3">
            <div className="flex flex-wrap gap-3 text-xs">
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="accent-[#C8A45D]" />
                New Arrivals
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={onlyBest} onChange={(e) => setOnlyBest(e.target.checked)} className="accent-[#C8A45D]" />
                Best Sellers
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={onlyFeatured} onChange={(e) => setOnlyFeatured(e.target.checked)} className="accent-[#C8A45D]" />
                Featured Products
              </label>
              <label className="inline-flex items-center gap-1.5 cursor-pointer">
                <input type="checkbox" checked={onlyDiscount} onChange={(e) => setOnlyDiscount(e.target.checked)} className="accent-[#C8A45D]" />
                Discounted Offers
              </label>
            </div>
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#967438] hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Reset all filters
            </button>
          </div>
        </div>
      )}

      {/* Results Count */}
      <div className="mt-6 flex items-center justify-between text-xs text-[#6E625C]">
        <span>Showing {filteredProducts.length} curated pieces</span>
        {(selectedCategory !== "All" || selectedSubOccasion !== "All" || onlyNew || onlyBest || onlyDiscount) && (
          <button type="button" onClick={resetAllFilters} className="font-semibold text-[#967438] hover:underline">
            Clear active filters
          </button>
        )}
      </div>

      {/* Product Rail or Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-[#C8A45D]/25 bg-[#FDFBF7] py-16 text-center">
          <p className="font-serif-luxury text-2xl text-[#261E1B]">No pieces match these exact filters</p>
          <button
            type="button"
            onClick={resetAllFilters}
            className="champagne-btn mt-4 rounded-full px-6 py-2.5 text-xs font-semibold"
          >
            Show Entire Collection
          </button>
        </div>
      ) : viewMode === "rail" ? (
        <RackShowcase products={filteredProducts} />
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
