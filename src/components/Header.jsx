import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";

export default function Header() {
  const { view, go, cartCount, wish, user, setCartOpen, setAuthOpen, logout } = useStore();
  const [menu, setMenu] = useState(false);
  const [q, setQ] = useState("");
  const links = [
    ["home", "Shop"],
    ["catalog", "All Products"],
    ["wishlist", "Wishlist"],
    ["orders", "My Orders"],
  ];
  const nav = (v) => {
    go(v);
    setMenu(false);
  };
  const search = (e) => {
    e.preventDefault();
    go("catalog", { search: q });
    setMenu(false);
  };
  return (
    <>
      <div className="topbar">
        <span>🚚 Delivery nationwide</span>
        <span>✅ Every item inspected &amp; tested</span>
        <span>↩️ 7-day easy returns</span>
      </div>
      <header className="header">
        <div className="wrap header-in">
          <button className="logo" onClick={() => nav("home")}>
            <motion.span className="logo-mark" whileHover={{ rotate: -12, scale: 1.1 }}>🏪</motion.span>
            <span>
              <b>umini</b> mart
              <small>GOOD FINDS. BETTER PRICES.</small>
            </span>
          </button>
          <nav className={`nav ${menu ? "open" : ""}`}>
            {links.map(([v, label]) => (
              <button key={v} className={view === v ? "active" : ""} onClick={() => nav(v)}>
                {label}
                {v === "wishlist" && wish.length > 0 && <i className="dot">{wish.length}</i>}
                {view === v && <motion.span layoutId="navline" className="navline" />}
              </button>
            ))}
            <form className="hsearch" onSubmit={search}>
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" />
              <button aria-label="Search">🔍</button>
            </form>
          </nav>
          <div className="header-actions">
            {user ? (
              <div className="acct">
                <span className="avatar">{user.name[0].toUpperCase()}</span>
                <span className="acct-name">{user.name.split(" ")[0]}</span>
                <button className="link" onClick={logout}>Sign out</button>
              </div>
            ) : (
              <button className="btn ghost sm" onClick={() => setAuthOpen(true)}>👤 Sign in</button>
            )}
            <motion.button className="cart-btn" whileTap={{ scale: 0.92 }} onClick={() => setCartOpen(true)}>
              🛒 <span>Cart</span>
              <motion.i key={cartCount} className="dot" initial={{ scale: 1.8 }} animate={{ scale: 1 }}>
                {cartCount}
              </motion.i>
            </motion.button>
            <button className="burger" onClick={() => setMenu((m) => !m)} aria-label="Menu">☰</button>
          </div>
        </div>
      </header>
    </>
  );
}
