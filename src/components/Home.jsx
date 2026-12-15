import { useState } from "react";
import { motion } from "framer-motion";
import { useStore } from "../store.jsx";
import { products, CATEGORIES } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import HeroScene from "./HeroScene.jsx";

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };

export default function Home() {
  const { go, toast } = useStore();
  const [email, setEmail] = useState("");
  const hot = products.filter((p) => p.hot).slice(0, 8);
  const fresh = products.filter((p) => p.fresh).slice(0, 4);

  const subscribe = (e) => {
    e.preventDefault();
    try {
      const list = JSON.parse(localStorage.getItem("um_news") || "[]");
      localStorage.setItem("um_news", JSON.stringify([...list, email]));
    } catch {}
    toast("You're subscribed! 🎉");
    setEmail("");
  };

  return (
    <>
      <section className="hero">
        <img className="hero-scene" src="/images/hero.jpg" alt="" />
        <div className="hero-fade" />
        <div className="wrap hero-in">
          <motion.div initial="hidden" animate="show" transition={{ staggerChildren: 0.12 }}>
            <motion.span variants={fadeUp} className="eyebrow">THE SMARTER WAY TO SHOP</motion.span>
            <motion.h1 variants={fadeUp}>
              Good finds.
              <br />
              <span className="grad">Better prices.</span>
            </motion.h1>
            <motion.p variants={fadeUp}>
              Discover quality fairly used fridges, sofas, laptops, office chairs and more. Every item is inspected, tested and priced to save you money.
            </motion.p>
            <motion.div variants={fadeUp} className="hero-cta">
              <motion.button className="btn primary lg" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} onClick={() => go("catalog")}>
                Explore the collection →
              </motion.button>
              <button className="btn ghost lg" onClick={() => go("catalog", { category: "Home Appliances" })}>🧊 Shop appliances</button>
            </motion.div>
            <motion.div variants={fadeUp} className="hero-stats">
              <div><b>100+</b><span>Great finds</span></div>
              <div><b>4.8★</b><span>Customer rating</span></div>
              <div><b>7 days</b><span>Easy returns</span></div>
            </motion.div>
          </motion.div>

        </div>
      </section>

      <div className="marquee">
        <div className="marquee-track">
          {[...CATEGORIES, ...CATEGORIES, ...CATEGORIES, ...CATEGORIES].map((c, i) => (
            <span key={i}>{c.emoji} {c.name}</span>
          ))}
        </div>
      </div>

      <section className="section wrap">
        <div className="sec-head">
          <span className="eyebrow">BROWSE</span>
          <h2>Shop by category</h2>
        </div>
        <div className="cat-grid">
          {CATEGORIES.map((c, i) => (
            <motion.button
              key={c.name}
              className="cat-tile"
              style={{ "--c": c.color }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ y: -8, scale: 1.03 }}
              onClick={() => go("catalog", { category: c.name })}
            >
              <span className="cat-emoji">{c.emoji}</span>
              <b>{c.name}</b>
              <small>{products.filter((p) => p.category === c.name).length} items</small>
            </motion.button>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="sec-head row">
          <div><span className="eyebrow">LIMITED STOCK</span><h2>🔥 Hot deals</h2></div>
          <button className="btn ghost" onClick={() => go("catalog")}>View all 100 →</button>
        </div>
        <div className="grid">{hot.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}</div>
      </section>

      <section className="band">
        <div className="wrap why">
          {[
            ["🔍", "Inspected & tested", "Every item is checked by our team before it is listed."],
            ["💰", "Up to 55% off", "Pre-loved quality at a fraction of the new price."],
            ["🚚", "Fast delivery", "Doorstep delivery or free pickup, your choice."],
            ["↩️", "7-day returns", "Not happy? Return it, no stress."],
          ].map(([e, t, d], i) => (
            <motion.div key={t} className="why-card" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
              <span>{e}</span><h4>{t}</h4><p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="sec-head"><span className="eyebrow">JUST LANDED</span><h2>✨ New arrivals</h2></div>
        <div className="grid">{fresh.map((p, i) => <ProductCard key={p.id} p={p} index={i} />)}</div>
      </section>

      <section className="section wrap">
        <div className="sec-head"><span className="eyebrow">HOW IT WORKS</span><h2>Three easy steps</h2></div>
        <div className="steps">
          {[["1", "Browse", "Search or filter 100+ inspected items."], ["2", "Order", "Add to cart and check out in under a minute."], ["3", "Enjoy", "Get it delivered or pick it up. Love it or return it."]].map(([n, t, d], i) => (
            <motion.div key={n} className="step" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
              <i>{n}</i><h4>{t}</h4><p>{d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section wrap">
        <div className="sec-head"><span className="eyebrow">LOVED BY SHOPPERS</span><h2>What customers say</h2></div>
        <div className="quotes">
          {[["Chioma A.", "Lagos", "My fridge looks brand new and works perfectly. Saved over $100!"], ["Tunde B.", "Abuja", "Got 6 office chairs for my startup. Delivery was quick and they were spotless."], ["Amaka O.", "Enugu", "Honest descriptions, fair prices. Umini Mart is my first stop now."]].map(([n, c, q], i) => (
            <motion.blockquote key={n} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} whileHover={{ y: -6 }}>
              <span className="stars">★★★★★</span>
              <p>“{q}”</p>
              <footer><b>{n}</b> · {c}</footer>
            </motion.blockquote>
          ))}
        </div>
      </section>

      <section className="wrap">
        <div className="news">
          <h2>Get first dibs on new finds 🎁</h2>
          <p>Join our list for deals and fresh arrivals.</p>
          <form onSubmit={subscribe}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" />
            <button className="btn dark">Subscribe</button>
          </form>
        </div>
      </section>
    </>
  );
}
