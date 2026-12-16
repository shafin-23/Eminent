"use client";
import { useState } from "react";
import { Clock, ExternalLink, MapPin, MessageCircle, Send } from "lucide-react";
import { ACTIVE_BRAND } from "@/lib/brands";
import { PHOTO_SLOTS } from "@/lib/photos";
import MediaSlot from "./MediaSlot";
import { useStore } from "./Store";

/**
 * About RS Group heritage section and physical Bashundhara R/A flagship contact section
 * with Google Maps redirect, WhatsApp concierge links, and appointment booking form.
 */
export default function ShowroomContact() {
  const { toast } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  // Handles showroom appointment / stylist inquiry submission
  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Your showroom appointment / message has been logged. Our concierge will reply on WhatsApp.");
    setName("");
    setPhone("");
    setMessage("");
  };

  return (
    <>
      {/* About Us / RS Group Heritage */}
      <section id="about-us" className="bokeh-pink-glow border-t border-[#C8A45D]/20 py-14 sm:py-18">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-center">
          <div className="min-w-0 lg:col-span-6 space-y-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
              About Eminent Queen&apos;s Attire • RS Group
            </p>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
              Never Compromise with Quality
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#5C4D46]">
              Born in Bashundhara R/A under RS Group, Eminent Queen&apos;s Attire curates authentic Pakistani Bridal Couture, Party Wear, Luxury Unstitched &amp; Stitched Lawn, Polki Jewellery, Handcrafted Footwear, and Panjabi ensembles—delivering an unhurried boutique experience both in-store and in 3D online.
            </p>
          </div>
          <div className="min-w-0 lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4">
            <div className="overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-white shadow-md">
              <MediaSlot
                src={PHOTO_SLOTS.showroomExterior}
                alt="Actual Showroom Exterior"
                slotLabel="public/photos/showroom-exterior.jpg"
                aspectClass="aspect-[4/3]"
              />
            </div>
            <div className="overflow-hidden rounded-3xl border border-[#C8A45D]/35 bg-white shadow-md">
              <MediaSlot
                src={PHOTO_SLOTS.showroomInteriorMain}
                alt="Actual Showroom Interior"
                slotLabel="public/photos/showroom-interior-1.jpg"
                aspectClass="aspect-[4/3]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Physical Showroom Information & Contact */}
      <section id="contact" className="marble-surface border-t border-[#C8A45D]/25 py-16 sm:py-22">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7 space-y-6">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#967438]">
                Visit Our Physical Flagship
              </p>
              <h2 className="mt-1 font-serif-luxury text-3xl sm:text-5xl font-semibold text-[#261E1B]">
                Showroom Information &amp; Location
              </h2>
            </div>

            <div className="rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-6 shadow-md space-y-5">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-[#967438] mt-1" />
                <div>
                  <h3 className="font-serif-luxury text-2xl font-semibold text-[#261E1B]">
                    Eminent Queen&apos;s Attire — Shop 123
                  </h3>
                  <p className="mt-1 text-sm text-[#5C4D46] leading-relaxed">
                    {ACTIVE_BRAND.contact.address}
                  </p>
                  <a
                    href={ACTIVE_BRAND.contact.googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="champagne-btn mt-3 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
                  >
                    Open Location in Google Maps <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 border-t border-[#C8A45D]/20 pt-4">
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">
                    WhatsApp Concierge
                  </p>
                  {ACTIVE_BRAND.contact.whatsappNumbers.map((num) => (
                    <a
                      key={num}
                      href={`https://wa.me/88${num.replace(/[^0-9]/g, "")}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 rounded-2xl border border-[#C8A45D]/30 bg-white px-4 py-2.5 text-sm font-semibold text-[#261E1B] hover:border-[#C8A45D]"
                    >
                      <MessageCircle className="h-4 w-4 text-emerald-600" />
                      {num}
                    </a>
                  ))}
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">
                    Showroom Hours
                  </p>
                  <div className="rounded-2xl border border-[#C8A45D]/25 bg-white px-4 py-3 text-xs text-[#5C4D46] space-y-1">
                    <p className="flex items-center gap-1.5 font-semibold text-[#261E1B]">
                      <Clock className="h-3.5 w-3.5 text-[#967438]" /> Daily 11:00 AM – 9:30 PM
                    </p>
                    <p>Private Bridal Trials available by WhatsApp booking.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact / Book Appointment Form */}
          <div className="min-w-0 lg:col-span-5 rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-5 sm:p-6 shadow-md">
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
              Book a Fitting or Ask a Stylist
            </h3>
            <p className="mt-1 text-xs text-[#6E625C]">
              Direct contact with our Bashundhara R/A boutique team.
            </p>
            <form onSubmit={handleInquiry} className="mt-5 space-y-3.5">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-4 py-2.5 text-sm"
              />
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="WhatsApp / Mobile Number"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-4 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Which dress SKU, bridal fitting date, or custom sizing question can we assist with?"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-4 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="champagne-btn inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
              >
                <Send className="h-4 w-4" /> Send Message to Showroom
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
