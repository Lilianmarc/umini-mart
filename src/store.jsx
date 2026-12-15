import { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import { products } from "./data/products.js";

const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

function usePersisted(key, init) {
  const [v, setV] = useState(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? JSON.parse(s) : init;
    } catch {
      return init;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(v));
    } catch {}
  }, [key, v]);
  return [v, setV];
}

export const STATUS_STEPS = ["Processing", "Confirmed", "Out for delivery", "Delivered"];

// Demo tracking: status advances with time since the order was placed.
export function orderStatus(o) {
  if (o.cancelled) return "Cancelled";
  const mins = (Date.now() - o.createdAt) / 60000;
  if (mins < 2) return "Processing";
  if (mins < 5) return "Confirmed";
  if (mins < 10) return "Out for delivery";
  return "Delivered";
}

export function StoreProvider({ children }) {
  const [view, setView] = useState("home");
  const [preset, setPreset] = useState({ n: 0 });
  const [cart, setCart] = usePersisted("um_cart", []);
  const [wish, setWish] = usePersisted("um_wish", []);
  const [orders, setOrders] = usePersisted("um_orders", []);
  const [sold, setSold] = usePersisted("um_sold", {});
  const [users, setUsers] = usePersisted("um_users", []);
  const [user, setUser] = usePersisted("um_user", null);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toasts, setToasts] = useState([]);

  const toast = useCallback((msg, type = "ok") => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg, type }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3200);
  }, []);

  const go = useCallback((v, p = {}) => {
    setView(v);
    setPreset({ ...p, n: Date.now() });
    setCartOpen(false);
    setQuickView(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const stockOf = useCallback((p) => Math.max(0, p.stock - (sold[p.id] || 0)), [sold]);

  const addToCart = (id, qty = 1) => {
    const p = products.find((x) => x.id === id);
    const have = cart.find((c) => c.id === id)?.qty || 0;
    if (have + qty > stockOf(p)) {
      toast(`Only ${stockOf(p)} left in stock`, "warn");
      return false;
    }
    setCart((c) =>
      c.some((x) => x.id === id)
        ? c.map((x) => (x.id === id ? { ...x, qty: x.qty + qty } : x))
        : [...c, { id, qty }]
    );
    toast(`${p.name} added to cart`);
    return true;
  };
  const setQty = (id, qty) => {
    const p = products.find((x) => x.id === id);
    if (qty < 1) return removeFromCart(id);
    if (qty > stockOf(p)) return toast(`Only ${stockOf(p)} left in stock`, "warn");
    setCart((c) => c.map((x) => (x.id === id ? { ...x, qty } : x)));
  };
  const removeFromCart = (id) => setCart((c) => c.filter((x) => x.id !== id));
  const toggleWish = (id) => {
    const on = wish.includes(id);
    setWish((w) => (on ? w.filter((x) => x !== id) : [...w, id]));
    toast(on ? "Removed from wishlist" : "Saved to wishlist ♥");
  };

  const cartItems = useMemo(
    () => cart.map((c) => ({ ...c, p: products.find((x) => x.id === c.id) })).filter((c) => c.p),
    [cart]
  );
  const subtotal = cartItems.reduce((s, c) => s + c.p.price * c.qty, 0);
  const cartCount = cartItems.reduce((s, c) => s + c.qty, 0);

  const signup = ({ name, email, password }) => {
    if (users.some((u) => u.email === email.toLowerCase())) return "An account with this email already exists.";
    const u = { name, email: email.toLowerCase(), password };
    setUsers((x) => [...x, u]);
    setUser({ name, email: u.email });
    toast(`Welcome to Umini Mart, ${name.split(" ")[0]}!`);
    return null;
  };
  const login = ({ email, password }) => {
    const u = users.find((x) => x.email === email.toLowerCase() && x.password === password);
    if (!u) return "Incorrect email or password.";
    setUser({ name: u.name, email: u.email });
    toast(`Welcome back, ${u.name.split(" ")[0]}!`);
    return null;
  };
  const logout = () => {
    setUser(null);
    toast("Signed out");
  };

  const owner = user?.email || "guest";
  const myOrders = orders.filter((o) => o.owner === owner);

  const placeOrder = (details) => {
    const order = {
      id: "UM" + Math.random().toString(36).slice(2, 8).toUpperCase(),
      owner,
      createdAt: Date.now(),
      items: cartItems.map((c) => ({ id: c.id, name: c.p.name, price: c.p.price, qty: c.qty })),
      subtotal,
      ...details,
      cancelled: false,
    };
    setOrders((o) => [order, ...o]);
    setSold((s) => {
      const n = { ...s };
      cartItems.forEach((c) => (n[c.id] = (n[c.id] || 0) + c.qty));
      return n;
    });
    setCart([]);
    return order;
  };
  const cancelOrder = (id) => {
    const o = orders.find((x) => x.id === id);
    if (!o || orderStatus(o) !== "Processing") return toast("This order can no longer be cancelled", "warn");
    setOrders((all) => all.map((x) => (x.id === id ? { ...x, cancelled: true } : x)));
    setSold((s) => {
      const n = { ...s };
      o.items.forEach((i) => (n[i.id] = Math.max(0, (n[i.id] || 0) - i.qty)));
      return n;
    });
    toast("Order cancelled");
  };

  const value = {
    view, go, preset, cart, cartItems, subtotal, cartCount, addToCart, setQty, removeFromCart,
    wish, toggleWish, user, signup, login, logout, myOrders, placeOrder, cancelOrder,
    stockOf, cartOpen, setCartOpen, authOpen, setAuthOpen, checkoutOpen, setCheckoutOpen,
    quickView, setQuickView, toasts, toast,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
