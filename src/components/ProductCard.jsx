import { useState } from "react";
import ProductArt from "./ProductArt.jsx";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";

export function SmartImg({ p, n = 0 }) {
  const [ok, setOk] = useState(true);
  const [loaded, setLoaded] = useState(false);
  return (
    <span className="simg">
      <ProductArt p={p} n={n} />
      {ok && (
        <img
          src={p.images[n]}
          alt={p.name}
          style={{ opacity: loaded ? 1 : 0 }}
          onLoad={() => setLoaded(true)}
          onError={() => setOk(false)}
        />
      )}
    </span>
  );
}

export function Stars({ value, count }) {
  return (
    <span className="stars" title={`${value} out of 5`}>
      {"★".repeat(Math.round(value))}
      <span className="stars-off">{"★".repeat(5 - Math.round(value))}</span>
      <em>{value.toFixed(1)}{count ? ` (${count})` : ""}</em>
    </span>
  );
}

export default function ProductCard({ p, index = 0 }) {
  const { wish, toggleWish, addToCart, setQuickView, stockOf } = useStore();
  const liked = wish.includes(p.id);
  const stock = stockOf(p);
  return (
    <motion.article
      className="card"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: (index % 4) * 0.06 }}
      whileHover={{ y: -8 }}
      layout
    >
      <div className="card-img" onClick={() => setQuickView(p.id)}>
        <SmartImg p={p} />
        <span className="badge cond">{p.condition}</span>
        <span className="badge off">-{p.discount}%</span>
        {p.hot && <span className="badge hot">🔥 Hot</span>}
        {p.fresh && !p.hot && <span className="badge new">✨ New in</span>}
        {stock === 0 && <div className="sold">Sold out</div>}
        <div className="quick">Quick view</div>
      </div>
      <motion.button
        className={`heart ${liked ? "on" : ""}`}
        whileTap={{ scale: 1.5 }}
        onClick={() => toggleWish(p.id)}
        aria-label="Toggle wishlist"
      >
        {liked ? "♥" : "♡"}
      </motion.button>
      <div className="card-body">
        <span className="cat">{p.category}</span>
        <h3 onClick={() => setQuickView(p.id)}>{p.name}</h3>
        <Stars value={p.rating} count={p.reviews} />
        <div className="price-row">
          <strong>${p.price.toLocaleString("en-US")}</strong>
          <s>${p.original.toLocaleString("en-US")}</s>
        </div>
        <div className="stock-line">{stock === 0 ? "Out of stock" : stock <= 2 ? `Only ${stock} left!` : `${stock} in stock`}</div>
        <motion.button
          className="btn primary full"
          whileTap={{ scale: 0.95 }}
          disabled={stock === 0}
          onClick={() => addToCart(p.id)}
        >
          {stock === 0 ? "Sold out" : "Add to cart"}
        </motion.button>
      </div>
    </motion.article>
  );
}
