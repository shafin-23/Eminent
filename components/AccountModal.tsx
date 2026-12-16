"use client";
import { useState } from "react";
import { Bell, LogOut, MapPin, PackageCheck, UserCheck, X } from "lucide-react";
import { useStore } from "./Store";

/**
 * Customer account modal managing sign-in/registration, saved delivery addresses,
 * live order tracking timelines, and automated SMS/Email notification history.
 */
export default function AccountModal() {
  const {
    accountOpen,
    setAccountOpen,
    customer,
    loginCustomer,
    logoutCustomer,
    addCustomerAddress,
    orders,
    notifications,
    fmt,
  } = useStore();

  const [tab, setTab] = useState<"profile" | "orders" | "notifications">("orders");
  const [name, setName] = useState(customer.name === "Guest Queen" ? "" : customer.name);
  const [email, setEmail] = useState(customer.email);
  const [phone, setPhone] = useState(customer.phone);
  const [newAddress, setNewAddress] = useState("");
  const [trackCode, setTrackCode] = useState("");

  if (!accountOpen) return null;

  const filteredOrders = trackCode.trim()
    ? orders.filter((o) => o.id.toLowerCase().includes(trackCode.trim().toLowerCase()))
    : orders;

  // Authenticates or updates the customer's profile details in store state
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    loginCustomer({
      name: name.trim() || "Valued Customer",
      email: email.trim() || "customer@example.com",
      phone: phone.trim() || "01700-000000",
    });
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-start sm:items-center justify-center bg-[#261E1B]/50 p-3 sm:p-4 backdrop-blur-sm">
      <div className="my-auto flex max-h-[92dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-[#C8A45D]/40 bg-[#FDFBF7] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#C8A45D]/20 px-6 py-4 marble-surface">
          <div className="flex items-center gap-2.5">
            <UserCheck className="h-5 w-5 text-[#967438]" />
            <div>
              <h2 className="font-serif-luxury text-2xl font-semibold text-[#261E1B]">
                {customer.loggedIn ? `Welcome, ${customer.name}` : "My Account & Order Tracking"}
              </h2>
              <p className="text-xs text-[#6E625C]">Profile, Saved Addresses, Live Tracking & Notifications</p>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close account modal"
            onClick={() => setAccountOpen(false)}
            className="rounded-full p-1.5 text-[#5C4938] hover:bg-[#F5D7DC]/45"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex shrink-0 flex-nowrap sm:flex-wrap gap-2 overflow-x-auto border-b border-[#C8A45D]/15 bg-[#FAF6F0] px-4 sm:px-6 py-2.5">
          {[
            { id: "orders", label: `Order History & Tracking (${orders.length})` },
            { id: "profile", label: customer.loggedIn ? "Profile & Addresses" : "Login / Register" },
            { id: "notifications", label: `SMS & Email Alerts (${notifications.length})` },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id as typeof tab)}
              className={`shrink-0 rounded-full px-3.5 sm:px-4 py-1.5 text-xs font-medium transition ${
                tab === t.id ? "bg-[#C8A45D] text-[#241A13]" : "bg-white text-[#5C4938] border border-[#C8A45D]/25"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6">
          {tab === "profile" && (
            <div className="grid gap-6 md:grid-cols-2">
              <form onSubmit={handleAuth} className="space-y-3 rounded-2xl border border-[#C8A45D]/25 bg-white p-5">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#261E1B]">
                  {customer.loggedIn ? "Update Profile Details" : "Customer Registration / Sign In"}
                </h3>
                <input
                  type="text"
                  required
                  placeholder="Full Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0] px-3.5 py-2 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address (for order receipts)"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0] px-3.5 py-2 text-sm"
                />
                <input
                  type="tel"
                  required
                  placeholder="Phone / WhatsApp Number (for SMS updates)"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0] px-3.5 py-2 text-sm"
                />
                <div className="flex items-center gap-2 pt-1">
                  <button type="submit" className="champagne-btn rounded-full px-5 py-2 text-xs font-semibold">
                    {customer.loggedIn ? "Save Profile" : "Sign In / Register"}
                  </button>
                  {customer.loggedIn && (
                    <button
                      type="button"
                      onClick={logoutCustomer}
                      className="inline-flex items-center gap-1 rounded-full border border-[#C8A45D]/35 px-4 py-2 text-xs text-[#5C4938]"
                    >
                      <LogOut className="h-3.5 w-3.5" /> Logout
                    </button>
                  )}
                </div>
              </form>

              <div className="space-y-3 rounded-2xl border border-[#C8A45D]/25 bg-white p-5">
                <h3 className="font-serif-luxury text-xl font-semibold text-[#261E1B] flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#967438]" /> Saved Delivery Addresses
                </h3>
                <ul className="space-y-2">
                  {customer.addresses.map((addr, idx) => (
                    <li key={idx} className="rounded-xl bg-[#FAF6F0] px-3 py-2 text-xs text-[#4B3D37] border border-[#C8A45D]/20">
                      {addr}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-2 pt-2">
                  <input
                    type="text"
                    value={newAddress}
                    onChange={(e) => setNewAddress(e.target.value)}
                    placeholder="Add new Dhaka / Delivery address"
                    className="flex-1 rounded-xl border border-[#C8A45D]/35 bg-[#FAF6F0] px-3 py-2 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addCustomerAddress(newAddress);
                      setNewAddress("");
                    }}
                    className="rounded-xl bg-[#261E1B] px-3.5 py-2 text-xs font-medium text-[#FAF6F0]"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#6E625C]">Track live order status from Pending to Delivery</p>
                <input
                  type="text"
                  placeholder="Filter by Order ID (e.g. EQ-2026-1041)"
                  value={trackCode}
                  onChange={(e) => setTrackCode(e.target.value)}
                  className="rounded-full border border-[#C8A45D]/35 bg-white px-3.5 py-1.5 text-xs"
                />
              </div>

              {filteredOrders.map((order) => (
                <div key={order.id} className="rounded-2xl border border-[#C8A45D]/30 bg-white p-4 shadow-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#C8A45D]/15 pb-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#967438]">{order.id}</p>
                      <p className="text-xs text-[#6E625C]">
                        {order.customerName} • {order.paymentStatus} ({order.transactionRef})
                      </p>
                    </div>
                    <div className="text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F5D7DC]/60 px-3 py-1 text-xs font-semibold text-[#261E1B]">
                        <PackageCheck className="h-3.5 w-3.5 text-[#967438]" /> {order.status}
                      </span>
                      <p className="mt-1 text-sm font-semibold text-[#261E1B]">{fmt(order.totalBDT)}</p>
                    </div>
                  </div>

                  {/* Order Tracking Timeline */}
                  <div className="mt-3 space-y-2">
                    {order.trackingHistory.map((step, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs">
                        <span className="mt-1 h-2 w-2 rounded-full bg-[#C8A45D] shrink-0" />
                        <div>
                          <span className="font-semibold text-[#261E1B]">{step.status}</span>
                          <span className="mx-1.5 text-[#967438]">•</span>
                          <span className="text-[#6E625C]">{step.note}</span>
                          <span className="block text-[10px] text-[#8E7F78]">{step.time}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "notifications" && (
            <div className="space-y-3">
              {notifications.length === 0 ? (
                <p className="py-10 text-center text-sm text-[#6E625C]">
                  Automated Order, Payment, Processing & Shipping Email/SMS logs appear here as orders are placed or updated from the Admin Dashboard.
                </p>
              ) : (
                notifications.map((n) => (
                  <div key={n.id} className="rounded-2xl border border-[#C8A45D]/25 bg-white p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#967438]">
                        <Bell className="h-3.5 w-3.5" /> {n.channel} • {n.orderId}
                      </span>
                      <span className="text-[#8E7F78]">{n.sentAt}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-[#261E1B]">{n.subject}</p>
                    <p className="mt-0.5 text-xs text-[#5C4938]">{n.message}</p>
                    <p className="mt-1 text-[11px] text-[#8E7F78]">To: {n.recipient}</p>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
