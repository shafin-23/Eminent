"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Eye, Heart, RotateCw, ShoppingBag, X } from "lucide-react";
import { Product } from "@/lib/data";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Renders the sculpted wood-and-brass hanger SVG anchored onto the champagne showcase rod.
 */
function WoodenHangerSVG() {
  return (
    <svg viewBox="0 0 180 62" className="w-[144px] h-[50px] shrink-0 drop-shadow-sm select-none" aria-hidden="true">
      {/* Champagne metallic hook gripping the rod */}
      <path
        d="M90 16 C90 7, 101 5, 101 13 C101 18, 92 20, 90 26"
        fill="none"
        stroke="#B89149"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="90" cy="27" r="3.5" fill="#DFC28C" stroke="#8F6D2E" strokeWidth="1" />
      {/* Sculpted luxury wood hanger shoulders */}
      <defs>
        <linearGradient id="woodHanger" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A67B51" />
          <stop offset="35%" stopColor="#D4A97E" />
          <stop offset="50%" stopColor="#E6C39B" />
          <stop offset="75%" stopColor="#C19367" />
          <stop offset="100%" stopColor="#8E653E" />
        </linearGradient>
      </defs>
      <path
        d="M90 28 C72 28, 30 43, 14 52 C10 54, 12 59, 18 58 L90 42 L162 58 C168 59, 170 54, 166 52 C150 43, 108 28, 90 28 Z"
        fill="url(#woodHanger)"
        stroke="#7A5432"
        strokeWidth="1.2"
      />
      {/* Brass crossbar */}
      <line x1="34" y1="51" x2="146" y2="51" stroke="#C8A45D" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Interactive Hanger Rail showcase matching the reference video: garments hang on wooden hangers,
 * sway on hover, and lift forward into a center spotlight while blurring the remaining rail.
 */
export default function RackShowcase({ products }: { products: Product[] }) {
  const { fmt, addToCart, wishlist, toggleWishlist, setQuickViewProduct } = useStore();
  const trackRef = useRef<HTMLDivElement>(null);

  const [picked, setPicked] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [viewSide, setViewSide] = useState<"front" | "detail">("front");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Reset spotlight if filtered list removes picked item
  useEffect(() => {
    if (picked && !products.some((p) => p.id === picked.id)) {
      setPicked(null);
    }
  }, [products, picked]);

  // Lifts a garment off the hanger rail into the center spotlight with default size & colour selected
  const openFromRail = (product: Product) => {
    setPicked(product);
    setSelectedSize(product.sizes[0] || "Standard");
    setSelectedColor(product.colors[0]?.name || "Default");
    setViewSide("front");
  };

  // Scrolls the hanger rail smoothly left or right
  const scrollRail = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 380, behavior: "smooth" });
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPicked(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (products.length === 0) {
    return null;
  }

  const hasAltImage = Boolean(picked?.images[1]);
  const spotlightImg =
    picked && viewSide === "detail" && hasAltImage
      ? picked.images[1]
      : picked?.images[0];
  const detailZoom = viewSide === "detail" && !hasAltImage;

  const spotlightModal = picked ? (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={picked.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) setPicked(null);
      }}
      className={
        isMobile
          ? "fixed inset-0 z-[200] overflow-y-auto flex items-start justify-center bg-[#261E1B]/60 p-3 backdrop-blur-sm"
          : "absolute inset-0 z-20 overflow-y-auto flex items-center justify-center rounded-[28px] bg-[#FAF6F0]/60 p-4 backdrop-blur-sm"
      }
    >
      <div className="relative my-auto grid w-full max-w-3xl grid-cols-1 gap-5 sm:gap-6 overflow-hidden rounded-3xl border border-[#C8A45D]/50 bg-[#FDFBF7] p-4 sm:p-6 shadow-[0_28px_70px_rgba(38,30,27,0.28)] md:grid-cols-12 items-center">
        <button
          type="button"
          aria-label="Return piece to rail"
          onClick={() => setPicked(null)}
          className="absolute top-3.5 right-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[#C8A45D]/40 bg-white text-[#261E1B] shadow hover:bg-[#FAF6F0]"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Focused Hanger + Garment */}
        <div className="md:col-span-5 flex flex-col items-center">
          <div className="-mb-2 z-10">
            <WoodenHangerSVG />
          </div>
          <div className="w-full max-w-[220px] sm:max-w-[240px] overflow-hidden rounded-2xl border border-[#C8A45D]/35 bg-white shadow-xl">
            <div className={`transition-transform duration-500 ${detailZoom ? "scale-125 origin-top" : "scale-100"}`}>
              <MediaSlot
                src={spotlightImg}
                alt={picked.name}
                slotLabel={`public${spotlightImg || ""}`}
                aspectClass="aspect-[3/4]"
                swatchHex={picked.swatchHex}
                accentHex={picked.accentHex}
              />
            </div>
          </div>

          {/* Front / Detail View Toggle */}
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setViewSide("front")}
              className={`rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                viewSide === "front"
                  ? "bg-[#261E1B] text-[#FAF6F0]"
                  : "border border-[#C8A45D]/50 bg-white text-[#261E1B]"
              }`}
            >
              Front View
            </button>
            <button
              type="button"
              onClick={() => setViewSide("detail")}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-colors ${
                viewSide === "detail"
                  ? "bg-[#261E1B] text-[#FAF6F0]"
                  : "border border-[#C8A45D]/50 bg-white text-[#261E1B]"
              }`}
            >
              <RotateCw className="h-3 w-3" /> Back / Detail
            </button>
          </div>
        </div>

        {/* Right: Product Specifications & Actions */}
        <div className="md:col-span-7 space-y-3.5">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#967438]">
              {picked.sku} • {picked.category}
            </p>
            <h3 className="mt-1 font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
              {picked.name}
            </h3>
            <div className="mt-2 flex flex-wrap items-baseline gap-2.5">
              <span className="text-2xl font-semibold text-[#261E1B]">
                {fmt(picked.discountPriceBDT ?? picked.priceBDT)}
              </span>
              {picked.discountPriceBDT && (
                <span className="text-sm line-through text-[#8E7F78]">{fmt(picked.priceBDT)}</span>
              )}
              <span className="rounded-full bg-[#F5D7DC] px-2.5 py-0.5 text-[10px] font-semibold text-[#261E1B]">
                {picked.availability}
              </span>
            </div>
          </div>

          <p className="text-xs text-[#5C4D46] leading-relaxed line-clamp-2">{picked.description}</p>
          <p className="text-[11px] text-[#7D5E29]">
            <strong>Fabric:</strong> {picked.fabric}
          </p>

          {/* Colour Options */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold text-[#5C4938]">Colour:</span>
            {picked.colors.map((c) => (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColor(c.name)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] ${
                  selectedColor === c.name ? "border-[#C8A45D] bg-[#FAF6F0] font-semibold" : "border-[#C8A45D]/25"
                }`}
              >
                <span className="h-2.5 w-2.5 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                {c.name}
              </button>
            ))}
          </div>

          {/* Size Options */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-semibold text-[#5C4938] mr-1">Size:</span>
            {picked.sizes.map((sz) => (
              <button
                key={sz}
                type="button"
                onClick={() => setSelectedSize(sz)}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium ${
                  selectedSize === sz
                    ? "bg-[#261E1B] text-[#FAF6F0] border-[#261E1B]"
                    : "border-[#C8A45D]/35 bg-white text-[#3F312A]"
                }`}
              >
                {sz}
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={() => {
                addToCart(picked, { size: selectedSize, color: selectedColor });
                setPicked(null);
              }}
              className="champagne-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Bag
            </button>
            <button
              type="button"
              onClick={() => {
                const target = picked;
                setPicked(null);
                setQuickViewProduct(target);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-[#C8A45D]/45 bg-white px-4 py-2.5 text-xs font-semibold text-[#261E1B]"
            >
              <Eye className="h-3.5 w-3.5 text-[#967438]" /> Quick View
            </button>
            <button
              type="button"
              aria-label="Toggle wishlist"
              onClick={() => toggleWishlist(picked.id)}
              className={`rounded-full border p-2.5 ${
                wishlist.includes(picked.id) ? "bg-[#E8B8C3] border-[#C8A45D]" : "border-[#C8A45D]/35 bg-white"
              }`}
            >
              <Heart className={`h-4 w-4 ${wishlist.includes(picked.id) ? "fill-current" : ""}`} />
            </button>
          </div>

          <div className="flex items-center justify-between text-[11px] pt-1">
            <Link href={`/product/${picked.id}`} className="font-semibold text-[#8E6C30] hover:underline">
              Full Product Page →
            </Link>
            <button
              type="button"
              onClick={() => setPicked(null)}
              className="text-[#6E625C] hover:underline"
            >
              Back to Rail
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="relative mt-6">
      <div className="eq-rail-stage">
        {/* Horizontal Champagne Metallic Rod */}
        <div className="eq-rod" aria-hidden="true" />

        {/* Left / Right Rail Navigation Buttons */}
        {!picked && (
          <>
            <button
              type="button"
              aria-label="Scroll rack left"
              onClick={() => scrollRail(-1)}
              className="absolute left-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7]/92 text-[#261E1B] shadow-lg backdrop-blur-md transition hover:bg-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Scroll rack right"
              onClick={() => scrollRail(1)}
              className="absolute right-3 top-1/2 z-10 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#C8A45D]/45 bg-[#FDFBF7]/92 text-[#261E1B] shadow-lg backdrop-blur-md transition hover:bg-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}

        {/* Hanging Garments Track */}
        <div ref={trackRef} className={`eq-hangers-track${picked ? " blurred" : ""}`}>
          {products.map((product) => {
            const hasDiscount = Boolean(product.discountPriceBDT && product.discountPriceBDT < product.priceBDT);
            return (
              <button
                key={product.id}
                type="button"
                onClick={() => openFromRail(product)}
                className="eq-hanger-item group text-center"
              >
                {/* Wooden hanger hooked directly on the metallic rod */}
                <WoodenHangerSVG />

                {/* Hanging Couture Piece Frame */}
                <div className="relative -mt-2 w-[166px] overflow-hidden rounded-b-2xl rounded-t-md border border-[#C8A45D]/35 bg-white shadow-[0_16px_30px_rgba(62,43,24,0.14)] transition group-hover:shadow-[0_22px_38px_rgba(150,116,56,0.25)]">
                  {/* Silk shoulder straps */}
                  <div className="flex justify-between px-5 pt-1 pb-0.5 bg-[#FAF6F0]">
                    <span className="h-2.5 w-1.5 rounded-full bg-[#C8A45D]/70" />
                    <span className="text-[9px] font-semibold uppercase tracking-widest text-[#967438]">
                      {product.sku}
                    </span>
                    <span className="h-2.5 w-1.5 rounded-full bg-[#C8A45D]/70" />
                  </div>

                  <div className="relative">
                    <MediaSlot
                      src={product.images[0]}
                      alt={product.name}
                      slotLabel={`public${product.images[0]}`}
                      aspectClass="aspect-[3/4]"
                      swatchHex={product.swatchHex}
                      accentHex={product.accentHex}
                    />
                    {hasDiscount && (
                      <span className="absolute top-2 left-2 rounded-full bg-[#E8B8C3] px-2 py-0.5 text-[9px] font-bold uppercase text-[#261E1B]">
                        Sale
                      </span>
                    )}
                  </div>

                  <div className="bg-[#FDFBF7] px-2.5 py-2.5 border-t border-[#C8A45D]/20">
                    <p className="font-serif-luxury text-sm font-semibold leading-tight text-[#261E1B] line-clamp-1">
                      {product.name}
                    </p>
                    <div className="mt-1 flex items-center justify-center gap-1.5">
                      <span className="text-xs font-semibold text-[#8E6C30]">
                        {fmt(product.discountPriceBDT ?? product.priceBDT)}
                      </span>
                      {hasDiscount && (
                        <span className="text-[10px] line-through text-[#8E7F78]">{fmt(product.priceBDT)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Bottom Hint Bar when browsing rail */}
        {!picked && (
          <div className="flex items-center justify-between border-t border-[#C8A45D]/20 bg-[#FDFBF7]/85 px-6 py-2.5 text-xs text-[#6E625C]">
            <span>Tap any outfit on the hanger rail to pull it forward, switch views &amp; choose size.</span>
            <span className="font-semibold text-[#967438]">{products.length} pieces on rail</span>
          </div>
        )}
      </div>

      {/* Center Spotlight Overlay: Portal to document.body on mobile so nothing ever clips or obscures it */}
      {spotlightModal && (isMobile && typeof document !== "undefined" ? createPortal(spotlightModal, document.body) : spotlightModal)}
    </div>
  );
}
