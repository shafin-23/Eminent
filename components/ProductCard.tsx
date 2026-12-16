"use client";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { Product } from "@/lib/data";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Luxury product card displaying image slot, SKU, stock availability, discount pricing,
 * wishlist toggle, Quick View trigger, and direct Add-to-Bag action.
 */
export default function ProductCard({ product }: { product: Product }) {
  const { fmt, addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const isWished = wishlist.includes(product.id);
  const hasDiscount = Boolean(product.discountPriceBDT && product.discountPriceBDT < product.priceBDT);
  const discountPct = hasDiscount
    ? Math.round(((product.priceBDT - (product.discountPriceBDT ?? product.priceBDT)) / product.priceBDT) * 100)
    : 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-[#C8A45D]/25 bg-[#FDFBF7] shadow-[0_10px_28px_rgba(120,90,42,0.06)] transition hover:-translate-y-1 hover:border-[#C8A45D]/60 hover:shadow-[0_20px_44px_rgba(120,90,42,0.12)]">
      {/* High-Res Product Image Slot */}
      <div className="relative overflow-hidden">
        <Link href={`/product/${product.id}`} className="block">
          <MediaSlot
            src={product.images[0]}
            alt={product.name}
            slotLabel={`public${product.images[0] || `/photos/products/${product.sku}-1.jpg`}`}
            aspectClass="aspect-[3/4]"
            swatchHex={product.swatchHex}
            accentHex={product.accentHex}
          />
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNewArrival && (
            <span className="rounded-full bg-[#FDFBF7]/95 border border-[#C8A45D]/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#7D5E29]">
              New Arrival
            </span>
          )}
          {hasDiscount && (
            <span className="rounded-full bg-[#E8B8C3] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#261E1B]">
              -{discountPct}% Off
            </span>
          )}
        </div>

        {/* Wishlist Heart */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id)}
          aria-label={`Save ${product.name} to wishlist`}
          className={`absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full border backdrop-blur-md transition ${
            isWished
              ? "border-[#C8A45D] bg-[#E8B8C3] text-[#261E1B]"
              : "border-[#C8A45D]/35 bg-white/85 text-[#5C4938] hover:bg-white"
          }`}
        >
          <Heart className={`h-4 w-4 ${isWished ? "fill-current" : ""}`} />
        </button>

        {/* Hover Quick View Bar */}
        <div className="absolute inset-x-3 bottom-3 flex gap-2 opacity-100 sm:opacity-0 sm:translate-y-2 transition duration-300 sm:group-hover:opacity-100 sm:group-hover:translate-y-0">
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C8A45D]/50 bg-[#FDFBF7]/95 py-2 text-xs font-semibold text-[#261E1B] shadow-md backdrop-blur-md hover:bg-white"
          >
            <Eye className="h-3.5 w-3.5 text-[#967438]" /> Quick View
          </button>
          <button
            type="button"
            disabled={product.availability === "Out of Stock"}
            onClick={() => addToCart(product)}
            className="champagne-btn flex items-center justify-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold disabled:opacity-45"
          >
            <ShoppingBag className="h-3.5 w-3.5" /> Add
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <div>
          <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#967438]">
            <span>{product.sku}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[9px] ${
                product.availability === "In Stock"
                  ? "bg-emerald-50 text-emerald-700"
                  : product.availability === "Low Stock"
                  ? "bg-amber-50 text-amber-800"
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {product.availability}
            </span>
          </div>

          <Link href={`/product/${product.id}`} className="mt-1.5 block">
            <h3 className="font-serif-luxury text-xl font-semibold leading-snug text-[#261E1B] group-hover:text-[#8E6C30] transition">
              {product.name}
            </h3>
          </Link>

          <p className="mt-1 text-xs text-[#6E625C] line-clamp-1">
            {product.stitchedType} • {product.subCategory}
          </p>
        </div>

        <div className="mt-3 flex items-baseline justify-between border-t border-[#C8A45D]/15 pt-3">
          <div>
            <span className="text-base font-semibold text-[#261E1B]">
              {fmt(product.discountPriceBDT ?? product.priceBDT)}
            </span>
            {hasDiscount && (
              <span className="ml-2 text-xs line-through text-[#8E7F78]">{fmt(product.priceBDT)}</span>
            )}
          </div>
          <span className="text-[11px] text-[#7D5E29]">{product.brand}</span>
        </div>
      </div>
    </article>
  );
}
