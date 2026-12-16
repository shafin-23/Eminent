"use client";
import { Heart, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Slide-over wishlist drawer allowing customers to review saved couture and add items straight to bag.
 */
export default function WishlistDrawer() {
  const { wishlist, toggleWishlist, wishlistOpen, setWishlistOpen, products, fmt, addToCart } = useStore();

  if (!wishlistOpen) return null;
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="fixed inset-0 z-[130] flex justify-end">
      <div className="absolute inset-0 bg-[#261E1B]/45 backdrop-blur-sm" onClick={() => setWishlistOpen(false)} />
      <aside className="relative flex h-[100dvh] w-full max-w-md flex-col bg-[#FDFBF7] shadow-2xl border-l border-[#C8A45D]/30">
        <div className="flex items-center justify-between border-b border-[#C8A45D]/20 px-6 py-4">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-[#C8A45D]" />
            <h2 className="font-serif-luxury text-2xl font-semibold text-[#261E1B]">Saved Wishlist</h2>
          </div>
          <button
            type="button"
            aria-label="Close wishlist"
            onClick={() => setWishlistOpen(false)}
            className="rounded-full p-1.5 text-[#5C4938] hover:bg-[#F5D7DC]/45"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3">
          {savedProducts.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-6">
              <Heart className="h-10 w-10 text-[#C8A45D]/50 mb-3" />
              <p className="font-serif-luxury text-2xl text-[#261E1B]">Your wishlist is empty</p>
              <p className="mt-1 text-sm text-[#6E625C]">
                Tap the heart icon on any Bridal, Party Wear, Unstitched, or Jewellery piece to shortlist it here.
              </p>
            </div>
          ) : (
            savedProducts.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-2xl border border-[#C8A45D]/25 bg-white p-3 shadow-sm"
              >
                <div className="w-16 shrink-0 overflow-hidden rounded-xl border border-[#C8A45D]/20">
                  <MediaSlot src={p.images[0]} alt={p.name} swatchHex={p.swatchHex} accentHex={p.accentHex} aspectClass="aspect-[3/4]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[10px] uppercase tracking-wider text-[#967438]">{p.sku}</p>
                  <p className="truncate font-serif-luxury text-lg font-semibold text-[#261E1B]">{p.name}</p>
                  <p className="text-xs font-semibold text-[#261E1B] mt-0.5">{fmt(p.discountPriceBDT ?? p.priceBDT)}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => addToCart(p)}
                      className="inline-flex items-center gap-1 rounded-full bg-[#C8A45D] px-3 py-1 text-[11px] font-semibold text-[#241A13]"
                    >
                      <ShoppingBag className="h-3 w-3" /> Add to bag
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleWishlist(p.id)}
                      aria-label="Remove from wishlist"
                      className="rounded-full p-1 text-[#8E7F78] hover:text-rose-600"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}
