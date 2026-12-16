"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import {
  CurrencyCode,
  INITIAL_PRODUCTS,
  INITIAL_PROMOS,
  Product,
  PromoCode,
  formatPrice,
} from "@/lib/data";

export interface CartLine {
  productId: string;
  sku: string;
  name: string;
  priceBDT: number;
  size: string;
  color: string;
  qty: number;
  image: string;
  swatchHex: string;
}

export type OrderStatus = "Pending" | "Confirmed" | "Processing" | "Shipped" | "Delivered" | "Cancelled";
export type PaymentMethod = "cod" | "bkash" | "sslcommerz" | "card";

export interface OrderRecord {
  id: string;
  brandId: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  deliveryZone: "dhaka" | "outsideDhaka" | "international";
  items: CartLine[];
  subtotalBDT: number;
  deliveryBDT: number;
  discountBDT: number;
  totalBDT: number;
  promoCode?: string;
  currency: CurrencyCode;
  paymentMethod: PaymentMethod;
  advanceDeliveryPaid?: boolean;
  paymentStatus: "Paid" | "Advance Delivery Paid" | "Cash on Delivery";
  transactionRef: string;
  status: OrderStatus;
  trackingHistory: { status: OrderStatus; time: string; note: string }[];
}

export interface NotificationLog {
  id: string;
  orderId: string;
  channel: "Email & SMS" | "Email" | "SMS";
  recipient: string;
  subject: string;
  message: string;
  sentAt: string;
}

export interface CustomerProfile {
  name: string;
  email: string;
  phone: string;
  addresses: string[];
  loggedIn: boolean;
}

export interface BannerConfig {
  heroEyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  bridalTitle: string;
  bridalSubtitle: string;
}

export interface CatalogFilterRequest {
  category?: string;
  subCategory?: string;
  stitchedType?: string;
  onlyNew?: boolean;
  onlyBest?: boolean;
  onlyFeatured?: boolean;
}

const DEFAULT_BANNERS: BannerConfig = {
  heroEyebrow: "Pakistani Couture • Bashundhara Flagship",
  heroTitle: "Grace Draped in Champagne & Ivory",
  heroSubtitle:
    "Curated Pakistani Bridal Lehengas, Party Wear, Luxury Unstitched Lawn, Polki Jewellery, and Handcrafted Footwear.",
  bridalTitle: "The Royal Bridal Atelier",
  bridalSubtitle:
    "Intricate hand zardozi, antique champagne dabka, and regal silhouettes curated for Nikah, Barat & Walima.",
};

const SAMPLE_ORDERS: OrderRecord[] = [
  {
    id: "EQ-2026-1041",
    brandId: "eq-attire",
    createdAt: "2026-12-01T14:20:00+06:00",
    customerName: "Tasnim Chowdhury",
    customerEmail: "tasnim@example.com",
    customerPhone: "01711-000123",
    shippingAddress: "House 14, Road 6, Block F, Bashundhara R/A, Dhaka",
    deliveryZone: "dhaka",
    items: [
      {
        productId: "eq-br-001",
        sku: "EQ-BR-001",
        name: "Noor-e-Sahar Zardozi Bridal Lehenga",
        priceBDT: 84500,
        size: "M",
        color: "Champagne Ivory",
        qty: 1,
        image: "/photos/products/EQ-BR-001-1.jpg",
        swatchHex: "#EADBC6",
      },
    ],
    subtotalBDT: 84500,
    deliveryBDT: 120,
    discountBDT: 0,
    totalBDT: 84620,
    currency: "BDT",
    paymentMethod: "bkash",
    paymentStatus: "Paid",
    transactionRef: "BK-992841",
    status: "Processing",
    trackingHistory: [
      { status: "Pending", time: "2026-12-01 14:20", note: "Order placed via bKash" },
      { status: "Confirmed", time: "2026-12-01 14:45", note: "Confirmed by Eminent Queen's Attire" },
      { status: "Processing", time: "2026-12-02 11:10", note: "Atelier quality inspection & steam finish" },
    ],
  },
];

interface StoreContextType {
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (id: string, patch: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  cart: CartLine[];
  cartCount: number;
  addToCart: (product: Product, opts?: { size?: string; color?: string; qty?: number; quiet?: boolean }) => void;
  addBundleToCart: (items: Product[], label?: string) => void;
  updateCartQty: (index: number, qty: number) => void;
  removeFromCart: (index: number) => void;
  clearCart: () => void;

  wishlist: string[];
  toggleWishlist: (productId: string) => void;

  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  fmt: (amountBDT: number) => string;

  orders: OrderRecord[];
  placeOrder: (order: Omit<OrderRecord, "id" | "createdAt" | "status" | "trackingHistory" | "brandId">) => OrderRecord;
  updateOrderStatus: (orderId: string, status: OrderStatus, note?: string) => void;

  promos: PromoCode[];
  addPromo: (promo: PromoCode) => void;
  togglePromo: (code: string) => void;

  banners: BannerConfig;
  updateBanners: (b: BannerConfig) => void;

  notifications: NotificationLog[];

  customer: CustomerProfile;
  loginCustomer: (data: Partial<CustomerProfile>) => void;
  logoutCustomer: () => void;
  addCustomerAddress: (addr: string) => void;

  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (o: boolean) => void;
  searchOpen: boolean;
  setSearchOpen: (o: boolean) => void;
  accountOpen: boolean;
  setAccountOpen: (o: boolean) => void;

  quickViewProduct: Product | null;
  setQuickViewProduct: (p: Product | null) => void;

  catalogFilterRequest: CatalogFilterRequest | null;
  jumpToCatalog: (filter: CatalogFilterRequest) => void;

  toast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
};

/**
 * Global storefront and admin state provider persisting cart, wishlist, multi-currency rates,
 * customer profile, orders, promos, banners, and SMS/Email notifications in localStorage.
 */
export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [currency, setCurrency] = useState<CurrencyCode>("BDT");
  const [orders, setOrders] = useState<OrderRecord[]>(SAMPLE_ORDERS);
  const [promos, setPromos] = useState<PromoCode[]>(INITIAL_PROMOS);
  const [banners, setBanners] = useState<BannerConfig>(DEFAULT_BANNERS);
  const [notifications, setNotifications] = useState<NotificationLog[]>([]);
  const [customer, setCustomer] = useState<CustomerProfile>({
    name: "Guest Queen",
    email: "",
    phone: "",
    addresses: ["Shop 123 Pickup — Rupayan Shopping Square, Bashundhara R/A"],
    loggedIn: false,
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [catalogFilterRequest, setCatalogFilterRequest] = useState<CatalogFilterRequest | null>(null);

  const [toastMsg, setToastMsg] = useState("");
  const [showToast, setShowToast] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [addedNotice, setAddedNotice] = useState<{
    name: string;
    size: string;
    color: string;
    priceBDT: number;
    image: string;
  } | null>(null);
  const addedTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state from localStorage safely
  useEffect(() => {
    try {
      const raw = localStorage.getItem("eq_store_v2");
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed.products) && parsed.products.length) setProducts(parsed.products);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.wishlist)) setWishlist(parsed.wishlist);
        if (parsed.currency) setCurrency(parsed.currency);
        if (Array.isArray(parsed.orders)) setOrders(parsed.orders);
        if (Array.isArray(parsed.promos)) setPromos(parsed.promos);
        if (parsed.banners) setBanners(parsed.banners);
        if (Array.isArray(parsed.notifications)) setNotifications(parsed.notifications);
        if (parsed.customer) setCustomer(parsed.customer);
      }
    } catch {
      // ignore storage errors
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        "eq_store_v2",
        JSON.stringify({
          products,
          cart,
          wishlist,
          currency,
          orders,
          promos,
          banners,
          notifications,
          customer,
        })
      );
    } catch {
      // ignore quota errors
    }
  }, [hydrated, products, cart, wishlist, currency, orders, promos, banners, notifications, customer]);

  // Displays a temporary floating status notification at the bottom of the screen
  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    setShowToast(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setShowToast(false), 2600);
  }, []);

  // Formats a base BDT price into the currently active currency (BDT, PKR, or EUR)
  const fmt = useCallback((amountBDT: number) => formatPrice(amountBDT, currency), [currency]);

  // Adds a single product variant (size + colour) to the shopping bag or increments quantity
  const addToCart = useCallback(
    (product: Product, opts?: { size?: string; color?: string; qty?: number; quiet?: boolean }) => {
      const size = opts?.size || product.sizes[0] || "Standard";
      const color = opts?.color || product.colors[0]?.name || "Default";
      const qty = opts?.qty || 1;
      const unitPrice = product.discountPriceBDT ?? product.priceBDT;

      setCart((prev) => {
        const idx = prev.findIndex(
          (l) => l.productId === product.id && l.size === size && l.color === color
        );
        if (idx > -1) {
          return prev.map((l, i) => (i === idx ? { ...l, qty: l.qty + qty } : l));
        }
        return [
          ...prev,
          {
            productId: product.id,
            sku: product.sku,
            name: product.name,
            priceBDT: unitPrice,
            size,
            color,
            qty,
            image: product.images[0] || "",
            swatchHex: product.swatchHex,
          },
        ];
      });
      if (!opts?.quiet) {
        setAddedNotice({
          name: product.name,
          size,
          color,
          priceBDT: unitPrice,
          image: product.images[0] || "",
        });
        clearTimeout(addedTimerRef.current);
        addedTimerRef.current = setTimeout(() => setAddedNotice(null), 4500);
      }
    },
    []
  );

  // Adds all pieces from a "Try the Look" ensemble simultaneously and opens the bag drawer
  const addBundleToCart = useCallback(
    (items: Product[], label = "Complete Look") => {
      items.forEach((item) => addToCart(item, { quiet: true }));
      toast(`${label} (${items.length} pieces) added to your bag`);
      setCartOpen(true);
    },
    [addToCart, toast]
  );

  const updateCartQty = useCallback((index: number, qty: number) => {
    setCart((prev) => (qty < 1 ? prev.filter((_, i) => i !== index) : prev.map((l, i) => (i === index ? { ...l, qty } : l))));
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
        toast(exists ? "Removed from Wishlist" : "Saved to Wishlist");
        return next;
      });
    },
    [toast]
  );

  // Records an Email/SMS notification entry and dispatches it to the /api/notifications hook
  const pushNotification = useCallback((log: Omit<NotificationLog, "id" | "sentAt">) => {
    const entry: NotificationLog = {
      ...log,
      id: "notif-" + Date.now() + "-" + Math.floor(Math.random() * 999),
      sentAt: new Date().toLocaleString(),
    };
    setNotifications((prev) => [entry, ...prev]);

    // Dispatch to backend notification hook asynchronously (non-blocking)
    fetch("/api/notifications", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(entry),
    }).catch(() => {});
  }, []);

  // Creates a new order with initial tracking entry, clears the cart, and triggers customer confirmation alerts
  const placeOrder = useCallback(
    (input: Omit<OrderRecord, "id" | "createdAt" | "status" | "trackingHistory" | "brandId">) => {
      const id = `EQ-${new Date().getFullYear()}-${1050 + Math.floor(Math.random() * 8900)}`;
      const nowStr = new Date().toLocaleString();
      const newOrder: OrderRecord = {
        ...input,
        id,
        brandId: "eq-attire",
        createdAt: new Date().toISOString(),
        status: "Pending",
        trackingHistory: [
          {
            status: "Pending",
            time: nowStr,
            note: `Order received (${input.paymentStatus})`,
          },
        ],
      };

      setOrders((prev) => [newOrder, ...prev]);
      clearCart();

      // Send Order & Payment confirmation notification
      pushNotification({
        orderId: id,
        channel: "Email & SMS",
        recipient: `${input.customerName} (${input.customerPhone} / ${input.customerEmail})`,
        subject: `Order ${id} Received — Eminent Queen's Attire`,
        message: `Thank you ${input.customerName}! Your order ${id} (${input.paymentStatus}) has been received. Total: ${formatPrice(input.totalBDT, input.currency)}.`,
      });

      return newOrder;
    },
    [clearCart, pushNotification]
  );

  // Advances an order's fulfillment status from Admin and automatically sends an Email & SMS update to the customer
  const updateOrderStatus = useCallback(
    (orderId: string, status: OrderStatus, customNote?: string) => {
      const nowStr = new Date().toLocaleString();
      let targetOrder: OrderRecord | undefined;

      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== orderId) return o;
          const noteMap: Record<OrderStatus, string> = {
            Pending: "Order awaiting verification",
            Confirmed: "Order confirmed by Eminent Queen's Attire concierge",
            Processing: "Boutique quality check & luxury packaging in progress",
            Shipped: "Dispatched via Priority Couture Courier",
            Delivered: "Delivered to customer",
            Cancelled: "Order cancelled",
          };
          const updated: OrderRecord = {
            ...o,
            status,
            trackingHistory: [
              ...o.trackingHistory,
              { status, time: nowStr, note: customNote || noteMap[status] },
            ],
          };
          targetOrder = updated;
          return updated;
        })
      );

      // Automated Email + SMS notification whenever Admin taps Confirm or any processing step!
      setTimeout(() => {
        if (!targetOrder) return;
        pushNotification({
          orderId,
          channel: "Email & SMS",
          recipient: `${targetOrder.customerName} (${targetOrder.customerPhone} / ${targetOrder.customerEmail})`,
          subject: `Order ${orderId} Status Update: ${status}`,
          message: `Dear ${targetOrder.customerName}, your Eminent Queen's Attire order ${orderId} is now "${status}". Track your order live in My Account.`,
        });
        toast(`Order ${orderId} → ${status} (SMS & Email sent to customer)`);
      }, 20);
    },
    [pushNotification, toast]
  );

  const addProduct = useCallback(
    (p: Product) => {
      setProducts((prev) => [p, ...prev]);
      toast(`${p.name} added to catalogue`);
    },
    [toast]
  );

  const updateProduct = useCallback(
    (id: string, patch: Partial<Product>) => {
      setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...patch } : p)));
      toast("Product updated");
    },
    [toast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => prev.filter((p) => p.id !== id));
      toast("Product removed");
    },
    [toast]
  );

  const addPromo = useCallback(
    (promo: PromoCode) => {
      setPromos((prev) => [promo, ...prev.filter((p) => p.code !== promo.code)]);
      toast(`Promo code ${promo.code} saved`);
    },
    [toast]
  );

  const togglePromo = useCallback((code: string) => {
    setPromos((prev) => prev.map((p) => (p.code === code ? { ...p, active: !p.active } : p)));
  }, []);

  const updateBanners = useCallback(
    (b: BannerConfig) => {
      setBanners(b);
      toast("Homepage banners updated");
    },
    [toast]
  );

  const loginCustomer = useCallback(
    (data: Partial<CustomerProfile>) => {
      setCustomer((prev) => ({ ...prev, ...data, loggedIn: true }));
      toast(`Welcome, ${data.name || "Queen"}`);
    },
    [toast]
  );

  const logoutCustomer = useCallback(() => {
    setCustomer((prev) => ({ ...prev, loggedIn: false }));
    toast("Signed out");
  }, [toast]);

  const addCustomerAddress = useCallback((addr: string) => {
    if (!addr.trim()) return;
    setCustomer((prev) => ({ ...prev, addresses: [addr.trim(), ...prev.addresses] }));
  }, []);

  // Scrolls smoothly to the main catalog and applies a preset category/occasion filter
  const jumpToCatalog = useCallback((filter: CatalogFilterRequest) => {
    setCatalogFilterRequest({ ...filter });
    const el = document.getElementById("collections");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);

  return (
    <StoreContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        cart,
        cartCount,
        addToCart,
        addBundleToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        currency,
        setCurrency,
        fmt,
        orders,
        placeOrder,
        updateOrderStatus,
        promos,
        addPromo,
        togglePromo,
        banners,
        updateBanners,
        notifications,
        customer,
        loginCustomer,
        logoutCustomer,
        addCustomerAddress,
        cartOpen,
        setCartOpen,
        wishlistOpen,
        setWishlistOpen,
        searchOpen,
        setSearchOpen,
        accountOpen,
        setAccountOpen,
        quickViewProduct,
        setQuickViewProduct,
        catalogFilterRequest,
        jumpToCatalog,
        toast,
      }}
    >
      {children}
      {/* Rich Added-to-Bag Notification Card (Mobile & Desktop friendly) */}
      {addedNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-6 sm:w-[370px] z-[125] rounded-2xl border border-[#C8A45D]/60 bg-[#FDFBF7]/98 p-3.5 shadow-[0_20px_50px_rgba(38,30,27,0.28)] backdrop-blur-md"
        >
          <div className="flex items-start gap-3">
            {addedNotice.image && (
              <img
                src={addedNotice.image}
                alt={addedNotice.name}
                className="h-16 w-12 shrink-0 rounded-xl object-cover border border-[#C8A45D]/30"
              />
            )}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-700">
                  ✓ Added to Shopping Bag
                </span>
                <button
                  type="button"
                  aria-label="Dismiss notification"
                  onClick={() => setAddedNotice(null)}
                  className="text-xs text-[#6E625C] hover:text-[#261E1B] px-1"
                >
                  ×
                </button>
              </div>
              <p className="mt-0.5 truncate font-serif-luxury text-lg font-semibold text-[#261E1B]">
                {addedNotice.name}
              </p>
              <p className="text-[11px] text-[#6E625C]">
                {addedNotice.size} • {addedNotice.color} •{" "}
                <strong className="text-[#261E1B]">{fmt(addedNotice.priceBDT)}</strong>
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAddedNotice(null);
                    setCartOpen(true);
                  }}
                  className="champagne-btn flex-1 rounded-full py-1.5 px-3 text-[11px] font-semibold text-center"
                >
                  View Bag &amp; Checkout ({cartCount})
                </button>
                <button
                  type="button"
                  onClick={() => setAddedNotice(null)}
                  className="rounded-full border border-[#C8A45D]/40 bg-white px-3 py-1.5 text-[11px] font-medium text-[#4F4039]"
                >
                  Continue
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Luxury Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-6 left-1/2 z-[120] w-max max-w-[92vw] -translate-x-1/2 rounded-full border border-[#C8A45D]/50 bg-[#261E1B]/95 px-5 py-2.5 text-center text-xs sm:text-sm font-medium text-[#FAF6F0] shadow-2xl backdrop-blur-md transition-all duration-300 ${
          showToast ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {toastMsg}
      </div>
    </StoreContext.Provider>
  );
}
