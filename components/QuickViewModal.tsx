"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ExternalLink, Heart, ShoppingBag, X, ZoomIn } from "lucide-react";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Product Quick View modal featuring multi-image switching, click-to-zoom,
 * colour/size selection, Add to Cart, Buy Now, and full product page link.
 */
export default function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, fmt, addToCart, wishlist, toggleWishlist, setCartOpen } = useStore();
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!quickViewProduct) return;
    setSelectedSize(quickViewProduct.sizes[0] || "Standard");
    setSelectedColor(quickViewProduct.colors[0]?.name || "Default");
    setActiveImageIdx(0);
    setZoomed(false);
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const p = quickViewProduct;
  const isWished = wishlist.includes(p.id);

  return (
    <div className="fixed inset-0 z-[130] flex items-start sm:items-center justify-center overflow-y-auto bg-[#261E1B]/55 p-3 sm:p-4 backdrop-blur-sm">
      <div className="relative my-auto grid max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-[#C8A45D]/40 bg-[#FDFBF7] shadow-2xl md:grid-cols-2">
        <button
          type="button"
          aria-label="Close quick view"
          onClick={() => setQuickViewProduct(null)}
          className="absolute top-4 right-4 z-10 rounded-full border border-[#C8A45D]/35 bg-white/90 p-2 text-[#261E1B]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Image Gallery + Zoom */}
        <div className="bg-[#FAF6F0] p-5 flex flex-col gap-3">
          <div
            onClick={() => setZoomed((z) => !z)}
            className={`relative overflow-hidden rounded-2xl border border-[#C8A45D]/30 cursor-zoom-in transition-transform duration-300 ${
              zoomed ? "scale-125 z-20" : "scale-100"
            }`}
          >
            <MediaSlot
              src={p.images[activeImageIdx] || p.images[0]}
              alt={p.name}
              slotLabel={`public${p.images[activeImageIdx] || p.images[0]}`}
              aspectClass="aspect-[3/4]"
              swatchHex={p.swatchHex}
            />
            <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-medium text-[#261E1B]">
              <ZoomIn className="h-3 w-3" /> {zoomed ? "Click to Reset" : "Click to Zoom"}
            </span>
          </div>

          <div className="flex gap-2 overflow-x-auto">
            {p.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setActiveImageIdx(i)}
                className={`w-16 shrink-0 overflow-hidden rounded-xl border-2 ${
                  activeImageIdx === i ? "border-[#C8A45D]" : "border-transparent opacity-70"
                }`}
              >
                <MediaSlot src={img} alt={`${p.name} view ${i + 1}`} aspectClass="aspect-[3/4]" swatchHex={p.swatchHex} />
              </button>
            ))}
          </div>
        </div>

        {/* Right Product Details */}
        <div className="flex flex-col justify-between p-6 space-y-4">
          <div className="space-y-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#967438]">
              {p.sku} • {p.category}
            </p>
            <h2 className="font-serif-luxury text-3xl font-semibold text-[#261E1B] leading-tight">{p.name}</h2>

            <div className="flex items-baseline gap-3">
              <span className="text-2xl font-semibold text-[#261E1B]">{fmt(p.discountPriceBDT ?? p.priceBDT)}</span>
              {p.discountPriceBDT && (
                <span className="text-sm line-through text-[#8E7F78]">{fmt(p.priceBDT)}</span>
              )}
              <span className="rounded-full bg-[#F5D7DC]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[#261E1B]">
                {p.availability}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-[#5C4D46] leading-relaxed">{p.description}</p>

            <div className="rounded-2xl bg-[#FAF6F0] p-3 text-xs space-y-1 border border-[#C8A45D]/20">
              <p><strong className="text-[#7D5E29]">Fabric:</strong> {p.fabric}</p>
              <p><strong className="text-[#7D5E29]">Delivery:</strong> {p.deliveryInfo}</p>
            </div>

            {/* Colour Selector */}
            <div>
              <p className="text-xs font-semibold text-[#4F4039] mb-1.5">Colour: {selectedColor}</p>
              <div className="flex flex-wrap gap-2">
                {p.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${
                      selectedColor === c.name ? "border-[#C8A45D] bg-[#FAF6F0] font-semibold" : "border-[#C8A45D]/25"
                    }`}
                  >
                    <span className="h-3 w-3 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <p className="text-xs font-semibold text-[#4F4039] mb-1.5">Size: {selectedSize}</p>
              <div className="flex flex-wrap gap-2">
                {p.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-full border px-3.5 py-1 text-xs font-medium ${
                      selectedSize === s ? "bg-[#261E1B] text-[#FAF6F0] border-[#261E1B]" : "border-[#C8A45D]/35 bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 pt-3 border-t border-[#C8A45D]/20">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  addToCart(p, { size: selectedSize, color: selectedColor });
                  setQuickViewProduct(null);
                }}
                className="champagne-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3 text-xs sm:text-sm font-semibold"
              >
                <ShoppingBag className="h-4 w-4" /> Add to Cart
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(p, { size: selectedSize, color: selectedColor, quiet: true });
                  setQuickViewProduct(null);
                  setCartOpen(true);
                }}
                className="rounded-full bg-[#261E1B] px-5 py-3 text-xs sm:text-sm font-semibold text-[#FAF6F0]"
              >
                Buy Now
              </button>
              <button
                type="button"
                aria-label="Toggle wishlist"
                onClick={() => toggleWishlist(p.id)}
                className={`rounded-full border px-3.5 ${isWished ? "bg-[#E8B8C3] border-[#C8A45D]" : "border-[#C8A45D]/40"}`}
              >
                <Heart className={`h-4 w-4 ${isWished ? "fill-current" : ""}`} />
              </button>
            </div>

            <Link
              href={`/product/${p.id}`}
              onClick={() => setQuickViewProduct(null)}
              className="flex items-center justify-center gap-1 text-xs font-semibold text-[#8E6C30] hover:underline"
            >
              Open Full Product Details &amp; Video <ExternalLink className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
