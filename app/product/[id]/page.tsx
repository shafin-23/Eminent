"use client";
import { use, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Heart, Share2, ShieldCheck, ShoppingBag, Truck, ZoomIn } from "lucide-react";
import { StoreProvider, useStore } from "@/components/Store";
import Nav from "@/components/Nav";
import MediaSlot from "@/components/MediaSlot";
import ProductCard from "@/components/ProductCard";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import WishlistDrawer from "@/components/WishlistDrawer";
import AccountModal from "@/components/AccountModal";
import QuickViewModal from "@/components/QuickViewModal";

/**
 * Full Product Details view with multi-image gallery, zoom, product video slot,
 * fabric/delivery details, size/colour selection, JSON-LD SEO structured data, and related items.
 */
function ProductDetailsView({ productId }: { productId: string }) {
  const { products, fmt, addToCart, wishlist, toggleWishlist, setCartOpen, toast } = useStore();
  const product = products.find((p) => p.id === productId) ?? products[0];

  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || "Standard");
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || "Default");
  const [activeMedia, setActiveMedia] = useState<"image" | "video">("image");
  const [activeIdx, setActiveIdx] = useState(0);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes[0] || "Standard");
    setSelectedColor(product.colors[0]?.name || "Default");
    setActiveIdx(0);
    setActiveMedia("image");
  }, [product]);

  const related = products.filter((p) => p.id !== product.id && (p.category === product.category || p.subCategory === product.subCategory)).slice(0, 4);
  const isWished = wishlist.includes(product.id);

  // Product Structured Data (SEO JSON-LD)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    brand: { "@type": "Brand", name: product.brand },
    description: product.description,
    offers: {
      "@type": "Offer",
      priceCurrency: "BDT",
      price: product.discountPriceBDT ?? product.priceBDT,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <main className="mx-auto max-w-[1400px] px-4 sm:px-8 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <Link href="/#collections" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6C30] hover:underline mb-6">
        <ArrowLeft className="h-4 w-4" /> Back to Eminent Queen&apos;s Attire Collections
      </Link>

      <div className="grid gap-10 lg:grid-cols-12">
        {/* High-Resolution Image Gallery + Image Zoom + Product Video */}
        <div className="lg:col-span-6 space-y-4">
          <div className="relative overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-[#FAF6F0]">
            {activeMedia === "video" && product.video ? (
              <MediaSlot
                src={product.video}
                alt={`${product.name} Runway Video`}
                slotLabel={`public${product.video}`}
                aspectClass="aspect-[3/4]"
                isVideo
                swatchHex={product.swatchHex}
              />
            ) : (
              <div
                onClick={() => setZoomed((z) => !z)}
                className={`cursor-zoom-in transition-transform duration-300 ${zoomed ? "scale-150" : "scale-100"}`}
              >
                <MediaSlot
                  src={product.images[activeIdx] || product.images[0]}
                  alt={product.name}
                  slotLabel={`public${product.images[activeIdx] || product.images[0]}`}
                  aspectClass="aspect-[3/4]"
                  swatchHex={product.swatchHex}
                />
              </div>
            )}
            <button
              type="button"
              onClick={() => setZoomed((z) => !z)}
              className="absolute bottom-4 right-4 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-[#261E1B] shadow"
            >
              <ZoomIn className="h-3.5 w-3.5" /> {zoomed ? "Reset Zoom" : "Zoom View"}
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            {product.images.map((img, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setActiveMedia("image");
                  setActiveIdx(i);
                }}
                className={`w-20 overflow-hidden rounded-2xl border-2 ${
                  activeMedia === "image" && activeIdx === i ? "border-[#C8A45D]" : "border-transparent opacity-70"
                }`}
              >
                <MediaSlot src={img} alt={`${product.name} angle ${i + 1}`} aspectClass="aspect-[3/4]" swatchHex={product.swatchHex} />
              </button>
            ))}

            {product.video && (
              <button
                type="button"
                onClick={() => setActiveMedia("video")}
                className={`flex w-20 flex-col items-center justify-center rounded-2xl border-2 bg-[#FAF6F0] text-[10px] font-semibold text-[#8E6C30] ${
                  activeMedia === "video" ? "border-[#C8A45D]" : "border-[#C8A45D]/25"
                }`}
              >
                ▶ Video
              </button>
            )}
          </div>
        </div>

        {/* Product Specifications */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967438]">
              {product.sku} • {product.brand} • {product.category}
            </p>
            <h1 className="mt-2 font-serif-luxury text-4xl sm:text-5xl font-semibold text-[#261E1B]">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-baseline gap-3">
              <span className="text-3xl font-semibold text-[#261E1B]">
                {fmt(product.discountPriceBDT ?? product.priceBDT)}
              </span>
              {product.discountPriceBDT && (
                <span className="text-lg line-through text-[#8E7F78]">{fmt(product.priceBDT)}</span>
              )}
              <span className="rounded-full bg-[#F5D7DC] px-3 py-1 text-xs font-semibold text-[#261E1B]">
                {product.availability} ({product.stock} left)
              </span>
            </div>
          </div>

          <p className="text-sm sm:text-base leading-relaxed text-[#5C4D46]">{product.description}</p>

          <div className="grid gap-3 rounded-2xl border border-[#C8A45D]/25 bg-[#FDFBF7] p-4 text-xs sm:text-sm">
            <div><strong className="text-[#8E6C30]">Fabric &amp; Craft:</strong> {product.fabric}</div>
            <div><strong className="text-[#8E6C30]">Format:</strong> {product.stitchedType} • {product.subCategory}</div>
            <div className="flex items-start gap-2">
              <Truck className="h-4 w-4 shrink-0 text-[#967438] mt-0.5" />
              <span>{product.deliveryInfo}</span>
            </div>
          </div>

          {/* Color & Size */}
          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E625C] mb-2">
                Colour: <span className="text-[#261E1B]">{selectedColor}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-xs ${
                      selectedColor === c.name ? "border-[#C8A45D] bg-white font-semibold shadow-sm" : "border-[#C8A45D]/25 bg-[#FAF6F0]"
                    }`}
                  >
                    <span className="h-3.5 w-3.5 rounded-full border border-black/15" style={{ backgroundColor: c.hex }} />
                    {c.name}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#6E625C] mb-2">
                Select Size: <span className="text-[#261E1B]">{selectedSize}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSelectedSize(s)}
                    className={`rounded-full border px-4 py-1.5 text-xs font-medium ${
                      selectedSize === s ? "bg-[#261E1B] text-[#FAF6F0] border-[#261E1B]" : "border-[#C8A45D]/35 bg-white"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => addToCart(product, { size: selectedSize, color: selectedColor })}
              className="champagne-btn flex-1 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold"
            >
              <ShoppingBag className="h-4 w-4" /> Add to Cart
            </button>
            <button
              type="button"
              onClick={() => {
                addToCart(product, { size: selectedSize, color: selectedColor, quiet: true });
                setCartOpen(true);
              }}
              className="rounded-full bg-[#261E1B] px-7 py-3.5 text-sm font-semibold text-[#FAF6F0]"
            >
              Buy Now
            </button>
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Wishlist"
              className={`rounded-full border px-4 ${isWished ? "bg-[#E8B8C3] border-[#C8A45D]" : "border-[#C8A45D]/40 bg-white"}`}
            >
              <Heart className={`h-4 w-4 ${isWished ? "fill-current" : ""}`} />
            </button>
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                toast("Product link copied for sharing");
              }}
              aria-label="Share product"
              className="rounded-full border border-[#C8A45D]/40 bg-white px-4"
            >
              <Share2 className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6E625C]">
            <ShieldCheck className="h-4 w-4 text-[#967438]" />
            100% Authentic Couture Guarantee • Shop 123, Rupayan Shopping Square, Bashundhara R/A
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 border-t border-[#C8A45D]/20 pt-12">
        <h2 className="font-serif-luxury text-3xl font-semibold text-[#261E1B] mb-6">Related Couture Pieces</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </main>
  );
}

/**
 * Dynamic Product Details page route (/product/[id]) wrapped with StoreProvider and shared drawers.
 */
export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  return (
    <StoreProvider>
      <Nav />
      <ProductDetailsView productId={id} />
      <CartDrawer />
      <SearchModal />
      <WishlistDrawer />
      <AccountModal />
      <QuickViewModal />
    </StoreProvider>
  );
}
