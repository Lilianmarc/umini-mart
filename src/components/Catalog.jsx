import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "../store.jsx";
import { products, CATEGORIES } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";

const CONDS = ["Like New", "Very Good", "Good", "Fair"];
const PAGE = 12;

export default function Catalog() {
  const { preset } = useStore();
  const [cat, setCat] = useState("All Products");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name");
  const [conds, setConds] = useState([]);
  const [max, setMax] = useState(250);
  const [shown, setShown] = useState(PAGE);

  useEffect(() => {
    setCat(preset.category || "All Products");
    setSearch(preset.search || "");
    setShown(PAGE);
  }, [preset.n]);

  const list = useMemo(() => {
    let l = products.filter(
      (p) =>
        (cat === "All Products" || p.category === cat) &&
        (!conds.length || conds.includes(p.condition)) &&
        p.price <= max &&
        (p.name + " " + p.category).toLowerCase().includes(search.toLowerCase().trim())
    );
    const s = {
      name: (a, b) => a.name.localeCompare(b.name),
      low: (a, b) => a.price - b.price,
      high: (a, b) => b.price - a.price,
      new: (a, b) => b.id - a.id,
      rating: (a, b) => b.rating - a.rating,
      deal: (a, b) => b.discount - a.discount,
    }[sort];
    return [...l].sort(s);
  }, [cat, search, sort, conds, max]);

  const reset = () => { setCat("All Products"); setSearch(""); setConds([]); setMax(250); setSort("name"); };
  const toggleCond = (c) => setConds((x) => (x.includes(c) ? x.filter((y) => y !== c) : [...x, c]));

  return (
    <section className="wrap catalog">
      <div className="cat-head">
        <div>
          <span className="eyebrow">THE UMINI COLLECTION</span>
          <h1 className="h1s">Find your next <span className="grad">favourite.</span></h1>
          <p className="muted">Browse quality pre-owned pieces at prices you'll love.</p>
        </div>
        <b className="count">{list.length} products</b>
      </div>

      <div className="chips">
        {["All Products", ...CATEGORIES.map((c) => c.name)].map((c) => (
          <button key={c} className={cat === c ? "chip on" : "chip"} onClick={() => { setCat(c); setShown(PAGE); }}>{c}</button>
        ))}
      </div>

      <div className="toolbar">
        <div className="field">🔍<input value={search} onChange={(e) => { setSearch(e.target.value); setShown(PAGE); }} placeholder="Search products…" /></div>
        <div className="field">
          ⚙️
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="name">Name: A–Z</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
            <option value="new">Newest first</option>
            <option value="rating">Top rated</option>
            <option value="deal">Biggest discount</option>
          </select>
        </div>
      </div>

      <div className="filters">
        <div className="chips small">
          <span className="flabel">Condition:</span>
          {CONDS.map((c) => (
            <button key={c} className={conds.includes(c) ? "chip on" : "chip"} onClick={() => toggleCond(c)}>{c}</button>
          ))}
        </div>
        <label className="range">
          Max price: <b>${max.toLocaleString("en-US")}</b>
          <input type="range" min="5" max="250" step="5" value={max} onChange={(e) => setMax(+e.target.value)} />
        </label>
        <button className="link" onClick={reset}>Reset filters</button>
      </div>

      {list.length === 0 ? (
        <motion.div className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <span>🔎</span>
          <h3>No products match your search</h3>
          <button className="btn primary" onClick={reset}>Clear filters</button>
        </motion.div>
      ) : (
        <>
          <motion.div className="grid" layout>
            <AnimatePresence>
              {list.slice(0, shown).map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}
            </AnimatePresence>
          </motion.div>
          {shown < list.length && (
            <div className="center">
              <motion.button className="btn primary lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} onClick={() => setShown((s) => s + PAGE)}>
                Load more ({list.length - shown} left)
              </motion.button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
