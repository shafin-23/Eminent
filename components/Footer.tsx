"use client";
import Link from "next/link";
import BrandMark from "./BrandMark";
import { ACTIVE_BRAND } from "@/lib/brands";

/**
 * Storefront footer with brand emblem, quick collection links, showroom address, and customer care details.
 */
export default function Footer() {
  return (
    <footer className="border-t border-[#C8A45D]/30 bg-[#F7F1E7] text-[#3F312A]">
      <div className="mx-auto grid max-w-[1400px] gap-8 px-4 sm:px-8 py-10 sm:py-12 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <BrandMark size={36} />
            <div>
              <p className="font-serif-luxury text-xl font-semibold text-[#261E1B]">Eminent Queen&apos;s Attire</p>
              <p className="text-[11px] italic text-[#967438]">never Compromise with Quality</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#6E625C]">
            Flagship Digital &amp; Physical Couture Showroom under RS Group. Multi-currency BDT, PKR &amp; EUR luxury shopping.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967438] mb-3">Collections</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/#bridal-spotlight" className="hover:underline">Pakistani Bridal Collection</Link></li>
            <li><Link href="/#collections" className="hover:underline">Pakistani Party Wear</Link></li>
            <li><Link href="/#collections" className="hover:underline">Luxury Unstitched &amp; Stitched</Link></li>
            <li><Link href="/#try-the-look" className="hover:underline">Try the Complete Look</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967438] mb-3">Showroom</h4>
          <p className="text-xs leading-relaxed text-[#5C4D46]">{ACTIVE_BRAND.contact.address}</p>
          <p className="mt-2 text-xs font-semibold text-[#261E1B]">
            WhatsApp: {ACTIVE_BRAND.contact.whatsappNumbers.join(" / ")}
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#967438] mb-3">Client Care &amp; Payments</h4>
          <ul className="space-y-2 text-xs">
            <li><Link href="/cart" className="font-semibold text-[#8E6C30] hover:underline">Shopping Bag &amp; Checkout →</Link></li>
            <li><Link href="/#contact" className="hover:underline">Book Private Fitting (Shop 123)</Link></li>
            <li><span className="text-[#6E625C]">SSL Secured • bKash • SSLCommerz • Cards • COD</span></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#C8A45D]/20 py-4 px-4 text-center text-[11px] text-[#6E625C]">
        © {new Date().getFullYear()} Eminent Queen&apos;s Attire — A Concern of RS Group. All rights reserved.
      </div>
    </footer>
  );
}
