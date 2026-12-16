"use client";
import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Instant search overlay filtering products by name, SKU, category, fabric, or brand.
 */
export default function SearchModal() {
  const { searchOpen, setSearchOpen, products, fmt, setQuickViewProduct } = useStore();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 6);
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.fabric.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q)
    );
  }, [query, products]);

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-[130] flex items-start justify-center bg-[#261E1B]/50 p-3 sm:p-4 pt-6 sm:pt-16 backdrop-blur-sm">
      <div className="flex max-h-[88dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] shadow-2xl">
        <div className="flex items-center gap-3 border-b border-[#C8A45D]/20 px-5 py-4">
          <Search className="h-5 w-5 text-[#967438]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by dress name, SKU (e.g. EQ-BR-001), fabric, bridal, lawn..."
            className="w-full bg-transparent text-sm text-[#261E1B] placeholder:text-[#8E7F78] focus:outline-none"
          />
          <button
            type="button"
            aria-label="Close search"
            onClick={() => setSearchOpen(false)}
            className="rounded-full p-1.5 text-[#5C4938] hover:bg-[#F5D7DC]/45"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-2">
          {results.length === 0 ? (
            <p className="py-8 text-center text-sm text-[#6E625C]">
              No matching couture found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            results.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setQuickViewProduct(p);
                }}
                className="flex w-full items-center gap-3 rounded-2xl border border-transparent p-2 text-left transition hover:border-[#C8A45D]/35 hover:bg-[#FAF6F0]"
              >
                <div className="w-14 shrink-0 overflow-hidden rounded-xl border border-[#C8A45D]/20">
                  <MediaSlot src={p.images[0]} alt={p.name} swatchHex={p.swatchHex} accentHex={p.accentHex} aspectClass="aspect-[3/4]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#967438]">
                    {p.sku} • {p.category}
                  </p>
                  <p className="truncate font-serif-luxury text-lg font-semibold text-[#261E1B]">{p.name}</p>
                  <p className="text-xs text-[#6E625C] truncate">{p.fabric}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-[#261E1B]">{fmt(p.discountPriceBDT ?? p.priceBDT)}</p>
                  {p.discountPriceBDT && (
                    <p className="text-[11px] line-through text-[#8E7F78]">{fmt(p.priceBDT)}</p>
                  )}
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
