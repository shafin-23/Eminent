"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, CreditCard, Minus, Plus, ShieldCheck, ShoppingBag, Trash2 } from "lucide-react";
import { DELIVERY_RATES_BDT } from "@/lib/data";
import { OrderRecord, PaymentMethod, StoreProvider, useStore } from "@/components/Store";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import MediaSlot from "@/components/MediaSlot";
import CartDrawer from "@/components/CartDrawer";
import SearchModal from "@/components/SearchModal";
import WishlistDrawer from "@/components/WishlistDrawer";
import AccountModal from "@/components/AccountModal";

/**
 * Full-page responsive Shopping Cart & Checkout view (/cart) featuring bag controls,
 * promo codes, complete Customer Information & Delivery Form, and multi-gateway payment options.
 */
function FullCartPageContent() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    fmt,
    currency,
    promos,
    customer,
    loginCustomer,
    placeOrder,
    toast,
  } = useStore();

  const [promoInput, setPromoInput] = useState("");
  const [appliedPromoCode, setAppliedPromoCode] = useState<string | null>(null);
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [cityArea, setCityArea] = useState("");
  const [shippingAddress, setShippingAddress] = useState("");
  const [orderNote, setOrderNote] = useState("");
  const [deliveryZone, setDeliveryZone] = useState<"dhaka" | "outsideDhaka" | "international">("dhaka");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("bkash");
  const [codAdvanceDelivery, setCodAdvanceDelivery] = useState(true);
  const [receipt, setReceipt] = useState<OrderRecord | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (customer.name && customer.name !== "Guest Queen" && !customerName) setCustomerName(customer.name);
    if (customer.email && !customerEmail) setCustomerEmail(customer.email);
    if (customer.phone && !customerPhone) setCustomerPhone(customer.phone);
    if (customer.addresses[0] && !shippingAddress) setShippingAddress(customer.addresses[0]);
  }, [customer, customerName, customerEmail, customerPhone, shippingAddress]);

  const subtotalBDT = cart.reduce((sum, l) => sum + l.priceBDT * l.qty, 0);
  const deliveryBDT = cart.length ? DELIVERY_RATES_BDT[deliveryZone] : 0;
  const activePromo = promos.find((p) => p.code.toUpperCase() === appliedPromoCode?.toUpperCase() && p.active);
  const discountBDT =
    activePromo && subtotalBDT >= activePromo.minSpendBDT
      ? Math.round((subtotalBDT * activePromo.discountPct) / 100)
      : 0;
  const grandTotalBDT = Math.max(0, subtotalBDT + deliveryBDT - discountBDT);

  // Validates and applies an active promo code
  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const match = promos.find((p) => p.code.toUpperCase() === code && p.active);
    if (!match) {
      toast("Invalid or inactive promo code");
      return;
    }
    if (subtotalBDT < match.minSpendBDT) {
      toast(`Minimum spend ${fmt(match.minSpendBDT)} required for ${match.code}`);
      return;
    }
    setAppliedPromoCode(match.code);
    toast(`Promo ${match.code} applied (${match.discountPct}% off)`);
  };

  // Submits customer info, executes payment stub, and records the order
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cart.length) return;
    setSubmitting(true);

    let txRef = `EQ-TX-${Math.floor(100000 + Math.random() * 899999)}`;
    try {
      const payRes = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gateway: paymentMethod,
          amountBDT: paymentMethod === "cod" ? (codAdvanceDelivery ? deliveryBDT : 0) : grandTotalBDT,
          currency,
        }),
      });
      if (payRes.ok) {
        const payData = await payRes.json();
        if (payData.transactionRef) txRef = payData.transactionRef;
      }
    } catch {
      // keep generated txRef
    }

    const fullAddress = [
      shippingAddress.trim(),
      cityArea.trim(),
      orderNote.trim() ? `Note: ${orderNote.trim()}` : "",
    ]
      .filter(Boolean)
      .join(" • ");

    loginCustomer({
      name: customerName.trim(),
      email: customerEmail.trim(),
      phone: customerPhone.trim(),
    });

    const created = placeOrder({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim(),
      customerPhone: customerPhone.trim(),
      shippingAddress: fullAddress,
      deliveryZone,
      items: cart,
      subtotalBDT,
      deliveryBDT,
      discountBDT,
      totalBDT: grandTotalBDT,
      promoCode: activePromo?.code,
      currency,
      paymentMethod,
      advanceDeliveryPaid: paymentMethod === "cod" ? codAdvanceDelivery : false,
      paymentStatus:
        paymentMethod === "cod"
          ? codAdvanceDelivery
            ? "Advance Delivery Paid"
            : "Cash on Delivery"
          : "Paid",
      transactionRef: txRef,
    });

    fetch("/api/orders", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(created),
    }).catch(() => {});

    setReceipt(created);
    setSubmitting(false);
  };

  return (
    <main className="mx-auto max-w-[1320px] w-full overflow-x-hidden px-4 sm:px-8 py-8 sm:py-12 min-h-[70vh]">
      <Link href="/#collections" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8E6C30] hover:underline mb-6">
        <ArrowLeft className="h-4 w-4" /> Continue Shopping
      </Link>

      {receipt ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#C8A45D]/40 bg-[#FDFBF7] p-6 sm:p-10 text-center shadow-xl space-y-4">
          <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
          <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#261E1B]">
            Order Confirmed, {receipt.customerName}
          </h1>
          <p className="text-sm text-[#5C4D46]">
            Order <strong>{receipt.id}</strong> has been placed. SMS &amp; Email confirmation sent to{" "}
            <strong>{receipt.customerPhone}</strong>.
          </p>
          <div className="rounded-2xl border border-[#C8A45D]/25 bg-white p-4 text-left text-xs space-y-1.5">
            <p><strong>Payment:</strong> {receipt.paymentStatus} ({receipt.transactionRef})</p>
            <p><strong>Total:</strong> {fmt(receipt.totalBDT)}</p>
            <p><strong>Shipping To:</strong> {receipt.shippingAddress}</p>
          </div>
          <Link href="/" className="champagne-btn inline-flex rounded-full px-7 py-3 text-sm font-semibold">
            Return to Showroom
          </Link>
        </div>
      ) : cart.length === 0 ? (
        <div className="mx-auto max-w-xl rounded-3xl border border-[#C8A45D]/30 bg-[#FDFBF7] p-10 text-center space-y-4">
          <ShoppingBag className="mx-auto h-12 w-12 text-[#C8A45D]" />
          <h1 className="font-serif-luxury text-3xl font-semibold text-[#261E1B]">Your Shopping Bag is Empty</h1>
          <p className="text-sm text-[#6E625C]">Explore our Hanger Rail, Bridal Spotlight, or Try-the-Look bundles.</p>
          <Link href="/#collections" className="champagne-btn inline-flex rounded-full px-6 py-3 text-xs font-semibold">
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12 items-start">
          {/* Left: Bag Items + Promo */}
          <div className="min-w-0 w-full lg:col-span-6 space-y-4">
            <h1 className="font-serif-luxury text-3xl sm:text-4xl font-semibold text-[#261E1B]">
              Shopping Bag ({cart.reduce((s, i) => s + i.qty, 0)})
            </h1>
            <div className="space-y-3">
              {cart.map((line, idx) => (
                <div
                  key={`${line.productId}-${line.size}-${line.color}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-[#C8A45D]/30 bg-[#FDFBF7] p-3.5 shadow-sm"
                >
                  <div className="w-16 sm:w-20 shrink-0 overflow-hidden rounded-xl border border-[#C8A45D]/20">
                    <MediaSlot src={line.image} alt={line.name} swatchHex={line.swatchHex} aspectClass="aspect-[3/4]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#967438]">{line.sku}</p>
                    <p className="truncate font-serif-luxury text-lg font-semibold text-[#261E1B]">{line.name}</p>
                    <p className="text-xs text-[#6E625C]">Size: {line.size} • {line.color}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#C8A45D]/35 bg-white">
                        <button type="button" aria-label="Decrease" onClick={() => updateCartQty(idx, line.qty - 1)} className="p-1.5">
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{line.qty}</span>
                        <button type="button" aria-label="Increase" onClick={() => updateCartQty(idx, line.qty + 1)} className="p-1.5">
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button type="button" aria-label="Remove" onClick={() => removeFromCart(idx)} className="p-1 text-[#8E7F78] hover:text-rose-600">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-semibold text-sm text-[#261E1B] shrink-0">
                    {fmt(line.priceBDT * line.qty)}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#C8A45D]/30 bg-[#FDFBF7] p-4 space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (QUEEN10 / BRIDAL15)"
                  className="flex-1 min-w-0 rounded-full border border-[#C8A45D]/40 bg-white px-4 py-2 text-xs"
                />
                <button type="button" onClick={handleApplyPromo} className="shrink-0 rounded-full bg-[#261E1B] px-4 py-2 text-xs font-semibold text-[#FAF6F0]">
                  Apply
                </button>
              </div>
              <div className="space-y-1.5 text-xs text-[#5C4D46]">
                <div className="flex justify-between"><span>Subtotal</span><span>{fmt(subtotalBDT)}</span></div>
                <div className="flex justify-between"><span>Delivery</span><span>{fmt(deliveryBDT)}</span></div>
                {discountBDT > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold"><span>Discount</span><span>-{fmt(discountBDT)}</span></div>
                )}
                <div className="flex justify-between border-t border-[#C8A45D]/20 pt-2 text-base font-semibold text-[#261E1B]">
                  <span>Grand Total</span>
                  <span>{fmt(grandTotalBDT)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Customer Information & Checkout Form */}
          <form onSubmit={handlePlaceOrder} className="min-w-0 w-full lg:col-span-6 rounded-3xl border border-[#C8A45D]/35 bg-[#FDFBF7] p-4 sm:p-7 shadow-lg space-y-4">
            <h2 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
              Customer Information &amp; Delivery
            </h2>

            <div>
              <label className="block text-xs font-medium text-[#5C4D46] mb-1">Full Name *</label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Your Full Name"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5C4D46] mb-1">Phone / WhatsApp *</label>
                <input
                  type="tel"
                  required
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="01XXX-XXXXXX"
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C4D46] mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-[#5C4D46] mb-1">Delivery Zone</label>
                <select
                  value={deliveryZone}
                  onChange={(e) => setDeliveryZone(e.target.value as typeof deliveryZone)}
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3 py-2.5 text-sm"
                >
                  <option value="dhaka">Inside Dhaka ({fmt(DELIVERY_RATES_BDT.dhaka)})</option>
                  <option value="outsideDhaka">Outside Dhaka ({fmt(DELIVERY_RATES_BDT.outsideDhaka)})</option>
                  <option value="international">International ({fmt(DELIVERY_RATES_BDT.international)})</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-[#5C4D46] mb-1">City / Area *</label>
                <input
                  type="text"
                  required
                  value={cityArea}
                  onChange={(e) => setCityArea(e.target.value)}
                  placeholder="Bashundhara R/A, Dhaka"
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5C4D46] mb-1">Full Delivery Address *</label>
              <textarea
                rows={2}
                required
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="House, Road, Block, Flat"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-[#5C4D46] mb-1">Tailoring / Delivery Note (Optional)</label>
              <input
                type="text"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Custom fitting or delivery timing note"
                className="w-full rounded-xl border border-[#C8A45D]/35 bg-white px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-2 pt-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">Payment Method</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  { id: "bkash", label: "bKash Wallet" },
                  { id: "sslcommerz", label: "SSLCommerz (BD)" },
                  { id: "card", label: "Debit / Credit Card (Intl)" },
                  { id: "cod", label: "Cash on Delivery (COD)" },
                ].map((gw) => (
                  <label
                    key={gw.id}
                    className={`flex items-center gap-2 rounded-xl border p-3 cursor-pointer ${
                      paymentMethod === gw.id ? "border-[#C8A45D] bg-[#FAF6F0] font-semibold" : "border-[#C8A45D]/25 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="pagePay"
                      checked={paymentMethod === gw.id}
                      onChange={() => setPaymentMethod(gw.id as PaymentMethod)}
                      className="accent-[#C8A45D]"
                    />
                    <span>{gw.label}</span>
                  </label>
                ))}
              </div>

              {paymentMethod === "cod" && (
                <label className="flex items-start gap-2 rounded-xl border border-[#E8B8C3] bg-[#FAF2F1] p-3 text-xs cursor-pointer">
                  <input
                    type="checkbox"
                    checked={codAdvanceDelivery}
                    onChange={(e) => setCodAdvanceDelivery(e.target.checked)}
                    className="mt-0.5 accent-[#C8A45D]"
                  />
                  <span>
                    <strong>Pay Advance Delivery Charge ({fmt(deliveryBDT)})</strong> to confirm COD dispatch; remaining {fmt(grandTotalBDT - deliveryBDT)} on delivery.
                  </span>
                </label>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="champagne-btn flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold disabled:opacity-60"
            >
              <CreditCard className="h-4 w-4" />
              {submitting ? "Placing Order..." : `Place Order • ${fmt(grandTotalBDT)}`}
            </button>
            <p className="flex items-center justify-center gap-1 text-[11px] text-[#8E7F78]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#967438]" /> Encrypted Checkout &amp; Instant SMS/Email Receipt
            </p>
          </form>
        </div>
      )}
    </main>
  );
}

/**
 * Dedicated Cart & Checkout route (/cart) wrapped in StoreProvider.
 */
export default function CartPage() {
  return (
    <StoreProvider>
      <Nav />
      <FullCartPageContent />
      <Footer />
      <CartDrawer />
      <SearchModal />
      <WishlistDrawer />
      <AccountModal />
    </StoreProvider>
  );
}
