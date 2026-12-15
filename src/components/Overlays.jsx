import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store.jsx";
import { products } from "../data/products.js";
import ProductCard, { SmartImg, Stars } from "./ProductCard.jsx";

export function Modal({ onClose, children, wide }) {
  return (
    <motion.div className="overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className={`modal ${wide ? "wide" : ""}`}
        initial={{ opacity: 0, y: 40, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.97 }}
        transition={{ type: "spring", damping: 24, stiffness: 260 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="x" onClick={onClose} aria-label="Close">✕</button>
        {children}
      </motion.div>
    </motion.div>
  );
}

function Detail({ p }) {
  const { addToCart, toggleWish, wish, stockOf, setQuickView, setCheckoutOpen, cart } = useStore();
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const stock = stockOf(p);
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3);
  const buyNow = () => {
    if (!cart.some((c) => c.id === p.id) && !addToCart(p.id, qty)) return;
    setQuickView(null);
    setCheckoutOpen(true);
  };
  return (
    <div className="detail">
      <div className="gallery">
        <div className="gmain">
          {p.images.map((_, i) => (
         <div key={i} className={`glayer ${i === img ? "on" : ""}`}>
          <SmartImg p={p} n={i} />
         </div>
         ))}
         </div>
        <div className="thumbs">
          {p.images.map((s, i) => (
            <button key={s} className={i === img ? "on" : ""} onClick={() => setImg(i)}><SmartImg p={p} n={i} /></button>
          ))}
        </div>
      </div>
      <div className="dinfo">
        <span className="cat">{p.category}</span>
        <h2>{p.name}</h2>
        <Stars value={p.rating} count={p.reviews} />
        <div className="price-row big">
          <strong>${p.price.toLocaleString("en-US")}</strong>
          <s>${p.original.toLocaleString("en-US")}</s>
          <span className="badge off static">Save {p.discount}%</span>
        </div>
        <p className="muted">{p.description}</p>
        <ul className="specs">
          <li><span>Condition</span><b>{p.condition}</b></li>
          <li><span>Availability</span><b>{stock ? `${stock} in stock` : "Sold out"}</b></li>
          <li><span>Warranty</span><b>7-day return</b></li>
        </ul>
        <div className="buy-row">
          <div className="qty">
            <button onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
            <b>{qty}</b>
            <button onClick={() => setQty((q) => Math.min(stock || 1, q + 1))}>+</button>
          </div>
          <motion.button className="btn primary grow" whileTap={{ scale: 0.96 }} disabled={!stock} onClick={() => addToCart(p.id, qty)}>🛒 Add to cart</motion.button>
          <button className={`btn ghost icon ${wish.includes(p.id) ? "liked" : ""}`} onClick={() => toggleWish(p.id)}>{wish.includes(p.id) ? "♥" : "♡"}</button>
        </div>
        <button className="btn dark full" disabled={!stock} onClick={buyNow}>Buy now</button>
      </div>
      {related.length > 0 && (
        <div className="related">
          <h4>You may also like</h4>
          <div className="rel-grid">
            {related.map((r) => (
              <button key={r.id} onClick={() => { setQuickView(r.id); }}>
                <SmartImg p={r} />
                <span>{r.name}</span><b>${r.price.toLocaleString("en-US")}</b>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProductModal() {
  const { quickView, setQuickView } = useStore();
  const p = products.find((x) => x.id === quickView);
  return <AnimatePresence>{p && <Modal wide onClose={() => setQuickView(null)}><Detail key={p.id} p={p} /></Modal>}</AnimatePresence>;
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, cartItems, setQty, removeFromCart, subtotal, go, setCheckoutOpen, cartCount } = useStore();
  return (
    <AnimatePresence>
      {cartOpen && (
        <motion.div className="overlay right" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCartOpen(false)}>
          <motion.aside className="drawer" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 28, stiffness: 280 }} onClick={(e) => e.stopPropagation()}>
            <div className="drawer-head"><h3>Your cart ({cartCount})</h3><button className="x static" onClick={() => setCartOpen(false)}>✕</button></div>
            {cartItems.length === 0 ? (
              <div className="empty small"><span>🛒</span><p>Your cart is empty</p><button className="btn primary" onClick={() => { setCartOpen(false); go("catalog"); }}>Start shopping</button></div>
            ) : (
              <>
                <div className="drawer-list">
                  <AnimatePresence>
                    {cartItems.map(({ p, qty }) => (
                      <motion.div key={p.id} className="citem" layout initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60, height: 0 }}>
                        <SmartImg p={p} />
                        <div>
                          <b>{p.name}</b>
                          <small>{p.condition}</small>
                          <div className="qty sm">
                            <button onClick={() => setQty(p.id, qty - 1)}>−</button><b>{qty}</b><button onClick={() => setQty(p.id, qty + 1)}>+</button>
                          </div>
                        </div>
                        <div className="cright">
                          <b>${(p.price * qty).toLocaleString("en-US")}</b>
                          <button className="link" onClick={() => removeFromCart(p.id)}>Remove</button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                <div className="drawer-foot">
                  <div className="total"><span>Subtotal</span><b>${subtotal.toLocaleString("en-US")}</b></div>
                  <small className="muted">Delivery fee calculated at checkout.</small>
                  <button className="btn primary full lg" onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}>Checkout →</button>
                </div>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function WishlistPage() {
  const { wish, go } = useStore();
  const list = wish.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  return (
    <section className="wrap page">
      <span className="eyebrow">SAVED FOR LATER</span>
      <h1 className="h1s">Your <span className="grad">wishlist</span></h1>
      {list.length === 0 ? (
        <div className="empty"><span>💝</span><h3>Nothing saved yet</h3><p className="muted">Tap the heart on any product to save it here.</p><button className="btn primary" onClick={() => go("catalog")}>Browse products</button></div>
      ) : (
        <div className="grid">{list.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}</div>
      )}
    </section>
  );
}
