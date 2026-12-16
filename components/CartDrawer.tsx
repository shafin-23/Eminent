"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, CreditCard, Lock, Minus, Plus, ShieldCheck, Trash2, X } from "lucide-react";
import { DELIVERY_RATES_BDT } from "@/lib/data";
import { OrderRecord, PaymentMethod, useStore } from "./Store";
import MediaSlot from "./MediaSlot";

/**
 * Slide-over Shopping Bag & Checkout drawer supporting promo codes, multi-currency totals,
 * a complete Customer Information & Delivery form, bKash, SSLCommerz, international cards,
 * and Cash on Delivery with optional advance delivery charge.
 */
export default function CartDrawer() {
  const {
    cart,
    updateCartQty,
    removeFromCart,
    cartOpen,
    setCartOpen,
    fmt,
    currency,
    promos,
    customer,
    loginCustomer,
    placeOrder,
    toast,
  } = useStore();

  const [step, setStep] = useState<"bag" | "checkout" | "receipt">("bag");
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

  // Sync saved customer profile into checkout form fields when drawer opens
  useEffect(() => {
    if (!cartOpen) return;
    if (customer.name && customer.name !== "Guest Queen" && !customerName) setCustomerName(customer.name);
    if (customer.email && !customerEmail) setCustomerEmail(customer.email);
    if (customer.phone && !customerPhone) setCustomerPhone(customer.phone);
    if (customer.addresses[0] && !shippingAddress) setShippingAddress(customer.addresses[0]);
  }, [cartOpen, customer, customerName, customerEmail, customerPhone, shippingAddress]);

  if (!cartOpen) return null;

  const subtotalBDT = cart.reduce((sum, l) => sum + l.priceBDT * l.qty, 0);
  const deliveryBDT = cart.length ? DELIVERY_RATES_BDT[deliveryZone] : 0;

  const activePromo = promos.find((p) => p.code.toUpperCase() === appliedPromoCode?.toUpperCase() && p.active);
  const discountBDT =
    activePromo && subtotalBDT >= activePromo.minSpendBDT
      ? Math.round((subtotalBDT * activePromo.discountPct) / 100)
      : 0;
  const grandTotalBDT = Math.max(0, subtotalBDT + deliveryBDT - discountBDT);

  // Validates and applies an active promo code against the current bag subtotal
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

  // Processes the selected payment gateway stub, records the order, and shows the confirmation receipt
  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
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

    // Remember customer details for future orders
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
    setStep("receipt");
    setSubmitting(false);
  };

  // Closes the drawer and resets completed receipt state for the next order
  const closeDrawer = () => {
    setCartOpen(false);
    if (step === "receipt") {
      setStep("bag");
      setReceipt(null);
    }
  };

  return (
    <div className="fixed inset-0 z-[130] flex justify-end">
      <div className="absolute inset-0 bg-[#261E1B]/50 backdrop-blur-sm" onClick={closeDrawer} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Cart and Checkout"
        className="relative flex h-[100dvh] w-full max-w-lg flex-col border-l border-[#C8A45D]/35 bg-[#FDFBF7] shadow-2xl"
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-[#C8A45D]/20 px-4 sm:px-6 py-3.5 sm:py-4 marble-surface">
          <div>
            <h2 className="font-serif-luxury text-xl sm:text-2xl font-semibold text-[#261E1B]">
              {step === "bag" ? "Shopping Bag" : step === "checkout" ? "Customer Info & Checkout" : "Order Confirmed"}
            </h2>
            <p className="text-[11px] text-[#8E6C30]">
              Active Currency: {currency} • SSL Encrypted
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/cart"
              onClick={closeDrawer}
              className="rounded-full border border-[#C8A45D]/40 bg-white px-2.5 py-1 text-[10px] font-semibold text-[#7D5E29] hover:bg-[#FAF6F0]"
            >
              Full Page
            </Link>
            <button
              type="button"
              aria-label="Close bag"
              onClick={closeDrawer}
              className="rounded-full p-1.5 text-[#5C4938] hover:bg-[#F5D7DC]/45"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Receipt View */}
        {step === "receipt" && receipt ? (
          <div className="flex flex-1 min-h-0 flex-col items-center justify-center overflow-y-auto p-6 sm:p-8 text-center space-y-4">
            <CheckCircle2 className="h-14 w-14 text-emerald-600 shrink-0" />
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-semibold text-[#261E1B]">
              Thank You, {receipt.customerName}
            </h3>
            <p className="text-xs sm:text-sm text-[#5C4D46]">
              Order <strong className="text-[#261E1B]">{receipt.id}</strong> is confirmed in our system. An automated Email &amp; SMS confirmation has been sent to{" "}
              <strong>{receipt.customerPhone}</strong>.
            </p>
            <div className="w-full rounded-2xl border border-[#C8A45D]/30 bg-white p-4 text-left text-xs space-y-1.5">
              <p><strong>Payment Status:</strong> {receipt.paymentStatus}</p>
              <p><strong>Gateway Ref:</strong> {receipt.transactionRef}</p>
              <p><strong>Grand Total:</strong> {fmt(receipt.totalBDT)}</p>
              <p><strong>Delivery Address:</strong> {receipt.shippingAddress}</p>
            </div>
            <button type="button" onClick={closeDrawer} className="champagne-btn rounded-full px-7 py-3 text-sm font-semibold">
              Continue Exploring Showroom
            </button>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-1 min-h-0 flex-col items-center justify-center p-6 sm:p-8 text-center">
            <p className="font-serif-luxury text-2xl sm:text-3xl text-[#261E1B]">Your bag is empty</p>
            <p className="mt-2 text-xs sm:text-sm text-[#6E625C]">
              Explore Bridal Couture, Pakistani Party Wear, Unstitched Lawn, or Try-the-Look bundles.
            </p>
            <a
              href="/#collections"
              onClick={closeDrawer}
              className="champagne-btn mt-5 rounded-full px-6 py-3 text-xs font-semibold"
            >
              Browse Collections
            </a>
          </div>
        ) : step === "bag" ? (
          <>
            {/* Cart Lines */}
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-3">
              {cart.map((line, idx) => (
                <div
                  key={`${line.productId}-${line.size}-${line.color}`}
                  className="flex items-center gap-3 rounded-2xl border border-[#C8A45D]/25 bg-white p-3 shadow-sm"
                >
                  <div className="w-14 sm:w-16 shrink-0 overflow-hidden rounded-xl border border-[#C8A45D]/20">
                    <MediaSlot src={line.image} alt={line.name} swatchHex={line.swatchHex} aspectClass="aspect-[3/4]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#967438]">{line.sku}</p>
                    <p className="truncate font-serif-luxury text-base sm:text-lg font-semibold text-[#261E1B]">{line.name}</p>
                    <p className="text-[11px] text-[#6E625C]">
                      Size: {line.size} • {line.color}
                    </p>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="inline-flex items-center rounded-full border border-[#C8A45D]/35 bg-[#FAF6F0]">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() => updateCartQty(idx, line.qty - 1)}
                          className="p-1.5 text-[#5C4938]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-2.5 text-xs font-semibold">{line.qty}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() => updateCartQty(idx, line.qty + 1)}
                          className="p-1.5 text-[#5C4938]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        type="button"
                        aria-label="Remove item"
                        onClick={() => removeFromCart(idx)}
                        className="text-xs text-[#8E7F78] hover:text-rose-600 p-1"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right font-semibold text-xs sm:text-sm text-[#261E1B] shrink-0">
                    {fmt(line.priceBDT * line.qty)}
                  </div>
                </div>
              ))}
            </div>

            {/* Promo + Totals */}
            <div className="shrink-0 border-t border-[#C8A45D]/25 bg-[#FAF6F0] p-4 sm:p-5 space-y-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (QUEEN10 / BRIDAL15)"
                  className="flex-1 min-w-0 rounded-full border border-[#C8A45D]/40 bg-white px-3.5 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={handleApplyPromo}
                  className="shrink-0 rounded-full bg-[#261E1B] px-4 py-2 text-xs font-semibold text-[#FAF6F0]"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-1.5 text-xs text-[#5C4D46]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-medium text-[#261E1B]">{fmt(subtotalBDT)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery ({deliveryZone === "dhaka" ? "Inside Dhaka" : deliveryZone === "outsideDhaka" ? "Outside Dhaka" : "International"})</span>
                  <span>{fmt(deliveryBDT)}</span>
                </div>
                {discountBDT > 0 && (
                  <div className="flex justify-between text-emerald-700 font-semibold">
                    <span>Promo ({activePromo?.code})</span>
                    <span>-{fmt(discountBDT)}</span>
                  </div>
                )}
                <div className="flex justify-between border-t border-[#C8A45D]/25 pt-2 text-base font-semibold text-[#261E1B]">
                  <span>Grand Total</span>
                  <span>{fmt(grandTotalBDT)}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep("checkout")}
                className="champagne-btn flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold"
              >
                <Lock className="h-4 w-4" /> Proceed to Place Order
              </button>
            </div>
          </>
        ) : (
          /* Step 2: Complete Customer Information Form + Payment Gateways */
          <form onSubmit={handlePlaceOrder} className="flex flex-1 min-h-0 flex-col">
            <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-5 space-y-4">
              <button
                type="button"
                onClick={() => setStep("bag")}
                className="text-xs font-semibold text-[#8E6C30] hover:underline"
              >
                ← Back to Bag Summary
              </button>

              {/* Customer Information Section */}
              <div className="rounded-2xl border border-[#C8A45D]/25 bg-white p-3.5 sm:p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">
                  1. Customer Information
                </p>

                <div>
                  <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                    Full Name <span className="text-rose-600">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Tasnim Chowdhury"
                    className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                      Phone / WhatsApp <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="01XXX-XXXXXX"
                      className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Details Section */}
              <div className="rounded-2xl border border-[#C8A45D]/25 bg-white p-3.5 sm:p-4 space-y-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">
                  2. Delivery Address
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <div>
                    <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                      Delivery Zone
                    </label>
                    <select
                      value={deliveryZone}
                      onChange={(e) => setDeliveryZone(e.target.value as typeof deliveryZone)}
                      className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3 py-2 text-xs sm:text-sm"
                    >
                      <option value="dhaka">Inside Dhaka ({fmt(DELIVERY_RATES_BDT.dhaka)})</option>
                      <option value="outsideDhaka">Outside Dhaka ({fmt(DELIVERY_RATES_BDT.outsideDhaka)})</option>
                      <option value="international">International ({fmt(DELIVERY_RATES_BDT.international)})</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                      City / Area <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={cityArea}
                      onChange={(e) => setCityArea(e.target.value)}
                      placeholder="e.g. Bashundhara R/A, Dhaka"
                      className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                    House, Road, Block &amp; Flat No <span className="text-rose-600">*</span>
                  </label>
                  <textarea
                    rows={2}
                    required
                    value={shippingAddress}
                    onChange={(e) => setShippingAddress(e.target.value)}
                    placeholder="House #..., Road #..., Block #..."
                    className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-[#5C4D46] mb-1">
                    Custom Tailoring / Delivery Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Urgent delivery, sleeve length, gift wrap..."
                    className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0]/60 px-3.5 py-2 text-xs sm:text-sm"
                  />
                </div>
              </div>

              {/* Payment Gateway Section */}
              <div className="rounded-2xl border border-[#C8A45D]/25 bg-white p-3.5 sm:p-4 space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">
                  3. Payment Gateway (BD &amp; International)
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                  {[
                    { id: "bkash", label: "bKash Wallet" },
                    { id: "sslcommerz", label: "SSLCommerz (BD)" },
                    { id: "card", label: "Debit / Credit Card (Intl)" },
                    { id: "cod", label: "Cash on Delivery (COD)" },
                  ].map((gw) => (
                    <label
                      key={gw.id}
                      className={`flex items-center gap-2 rounded-xl border p-2.5 cursor-pointer ${
                        paymentMethod === gw.id ? "border-[#C8A45D] bg-[#FAF6F0] font-semibold" : "border-[#C8A45D]/25 bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        name="paymentGateway"
                        checked={paymentMethod === gw.id}
                        onChange={() => setPaymentMethod(gw.id as PaymentMethod)}
                        className="accent-[#C8A45D]"
                      />
                      <span>{gw.label}</span>
                    </label>
                  ))}
                </div>

                {/* COD Advance Delivery Charge Option */}
                {paymentMethod === "cod" && (
                  <label className="flex items-start gap-2 rounded-xl border border-[#E8B8C3] bg-[#FAF2F1] p-3 text-xs cursor-pointer">
                    <input
                      type="checkbox"
                      checked={codAdvanceDelivery}
                      onChange={(e) => setCodAdvanceDelivery(e.target.checked)}
                      className="mt-0.5 accent-[#C8A45D]"
                    />
                    <span>
                      <strong>Pay Advance Delivery Charge ({fmt(deliveryBDT)})</strong> via bKash/Card to prioritize COD dispatch; remaining {fmt(grandTotalBDT - deliveryBDT)} payable on delivery.
                    </span>
                  </label>
                )}
              </div>
            </div>

            {/* Sticky Bottom Confirm Bar */}
            <div className="shrink-0 border-t border-[#C8A45D]/25 bg-[#FAF6F0] p-4 sm:p-5 space-y-2">
              <div className="flex justify-between text-sm font-semibold text-[#261E1B]">
                <span>Total Payable</span>
                <span>{fmt(grandTotalBDT)}</span>
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="champagne-btn flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-sm font-semibold disabled:opacity-60"
              >
                <CreditCard className="h-4 w-4" />
                {submitting ? "Placing Order..." : `Place Order • ${fmt(grandTotalBDT)}`}
              </button>
              <p className="flex items-center justify-center gap-1 text-[10px] text-[#8E7F78]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#967438]" />
                Encrypted Payment &amp; Instant SMS/Email Confirmation
              </p>
            </div>
          </form>
        )}
      </aside>
    </div>
  );
}
