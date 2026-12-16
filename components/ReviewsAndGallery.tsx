"use client";
import { Camera, Star } from "lucide-react";
import { CUSTOMER_REVIEWS } from "@/lib/data";
import { PHOTO_SLOTS } from "@/lib/photos";
import MediaSlot from "./MediaSlot";

/**
 * Displays verified client testimonials alongside the 6-slot Instagram lookbook gallery.
 */
export default function ReviewsAndGallery() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 sm:px-8 py-16 sm:py-22 space-y-20">
      {/* Customer Reviews */}
      <div>
        <div className="text-center max-w-xl mx-auto mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
            Verified Client Love
          </p>
          <h2 className="mt-1 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
            Customer Reviews
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {CUSTOMER_REVIEWS.map((rev) => (
            <div
              key={rev.id}
              className="flex flex-col justify-between rounded-3xl border border-[#C8A45D]/25 bg-[#FDFBF7] p-6 shadow-sm"
            >
              <div>
                <div className="flex items-center gap-1 text-[#C8A45D] mb-3">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#4B3D37]">&ldquo;{rev.quote}&rdquo;</p>
              </div>
              <div className="mt-5 border-t border-[#C8A45D]/15 pt-3">
                <p className="font-serif-luxury text-lg font-semibold text-[#261E1B]">{rev.name}</p>
                <p className="text-[11px] text-[#8E6C30]">{rev.city}</p>
                <p className="text-[11px] text-[#8E7F78] mt-0.5 truncate">{rev.product}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Instagram Gallery */}
      <div>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
              @eminentqueensattire
            </p>
            <h2 className="mt-1 font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#261E1B]">
              Instagram Gallery
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-[#C8A45D]/40 bg-[#FDFBF7] px-5 py-2.5 text-xs font-semibold text-[#261E1B] hover:bg-white"
          >
            <Camera className="h-4 w-4 text-[#967438]" /> Follow Our Atelier
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
          {PHOTO_SLOTS.instagram.map((slot, i) => (
            <div key={slot} className="group overflow-hidden rounded-2xl border border-[#C8A45D]/25 bg-[#FDFBF7]">
              <MediaSlot
                src={slot}
                alt={`Eminent Queen Look ${i + 1}`}
                slotLabel={`public${slot}`}
                aspectClass="aspect-square"
                swatchHex={i % 2 === 0 ? "#F5D7DC" : "#EADBC6"}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
