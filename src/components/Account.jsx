import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore, orderStatus, STATUS_STEPS } from "../store.jsx";
import { Modal } from "./Overlays.jsx";

const STATES = ["Lagos", "Abuja (FCT)", "Rivers", "Oyo", "Ogun", "Kano", "Kaduna", "Enugu", "Anambra", "Delta", "Edo", "Akwa Ibom", "Imo", "Other"];

export function AuthModal() {
  const { authOpen, setAuthOpen, login, signup } = useStore();
  const [tab, setTab] = useState("login");
  const [f, setF] = useState({ name: "", email: "", password: "" });
  const [err, setErr] = useState("");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const r = tab === "login" ? login(f) : signup(f);
    if (r) return setErr(r);
    setErr("");
    setAuthOpen(false);
  };
  return (
    <AnimatePresence>
      {authOpen && (
        <Modal onClose={() => setAuthOpen(false)}>
          <div className="auth">
            <span className="auth-emoji">👋</span>
            <h2>{tab === "login" ? "Welcome back" : "Create your account"}</h2>
            <div className="tabs">
              <button className={tab === "login" ? "on" : ""} onClick={() => { setTab("login"); setErr(""); }}>Sign in</button>
              <button className={tab === "signup" ? "on" : ""} onClick={() => { setTab("signup"); setErr(""); }}>Sign up</button>
            </div>
            <form onSubmit={submit}>
              {tab === "signup" && <input required placeholder="Full name" value={f.name} onChange={set("name")} />}
              <input required type="email" placeholder="Email address" value={f.email} onChange={set("email")} />
              <input required type="password" minLength={6} placeholder="Password (min 6 characters)" value={f.password} onChange={set("password")} />
              {err && <p className="err">{err}</p>}
              <button className="btn primary full lg">{tab === "login" ? "Sign in" : "Create account"}</button>
            </form>
          </div>
        </Modal>
      )}
    </AnimatePresence>
  );
}

export function Checkout() {
  const { checkoutOpen, setCheckoutOpen, cartItems, subtotal, user, placeOrder, go, setAuthOpen } = useStore();
  const [f, setF] = useState({ name: "", phone: "", email: "", address: "", state: "Lagos", city: "", method: "delivery", notes: "" });
  const [done, setDone] = useState(null);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const fee = f.method === "pickup" ? 0 : f.state === "Lagos" ? 3 : 5;
  const total = subtotal + fee;
  const close = () => { setCheckoutOpen(false); setTimeout(() => setDone(null), 300); };

  const submit = (e) => {
    e.preventDefault();
    if (!cartItems.length) return;
    const o = placeOrder({ customer: { ...f, name: f.name || user?.name, email: f.email || user?.email || "" }, fee, total, method: f.method, payment: "Pay on delivery / pickup" });
    setDone(o);
  };

  return (
    <AnimatePresence>
      {checkoutOpen && (
        <Modal wide onClose={close}>
          {done ? (
            <div className="success">
              <motion.div className="check" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", damping: 12 }}>✓</motion.div>
              <h2>Order placed! 🎉</h2>
              <p className="muted">Thank you, {done.customer.name}. Your order <b>{done.id}</b> is being processed. You'll pay on {done.method === "pickup" ? "pickup" : "delivery"}.</p>
              <div className="row-btns">
                <button className="btn primary" onClick={() => { close(); go("orders"); }}>Track my order</button>
                <button className="btn ghost" onClick={() => { close(); go("catalog"); }}>Keep shopping</button>
              </div>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="empty small"><span>🛒</span><p>Your cart is empty</p><button className="btn primary" onClick={() => { close(); go("catalog"); }}>Start shopping</button></div>
          ) : (
            <form className="checkout" onSubmit={submit}>
              <div>
                <h2>Checkout</h2>
                {!user && <p className="note">Have an account? <button type="button" className="link" onClick={() => { close(); setAuthOpen(true); }}>Sign in</button> to keep your orders in one place, or continue as guest.</p>}
                <div className="two">
                  <input required placeholder="Full name" value={f.name || user?.name || ""} onChange={set("name")} />
                  <input required type="tel" placeholder="Phone number" value={f.phone} onChange={set("phone")} />
                </div>
                <input type="email" placeholder="Email (optional)" value={f.email || user?.email || ""} onChange={set("email")} />
                <h4>Delivery method</h4>
                <div className="two">
                  <label className={`opt ${f.method === "delivery" ? "on" : ""}`}><input type="radio" name="m" checked={f.method === "delivery"} onChange={() => setF({ ...f, method: "delivery" })} />🚚 Home delivery</label>
                  <label className={`opt ${f.method === "pickup" ? "on" : ""}`}><input type="radio" name="m" checked={f.method === "pickup"} onChange={() => setF({ ...f, method: "pickup" })} />🏬 Pickup (free)</label>
                </div>
                {f.method === "delivery" && (
                  <>
                    <input required placeholder="Street address" value={f.address} onChange={set("address")} />
                    <div className="two">
                      <input required placeholder="City / Area" value={f.city} onChange={set("city")} />
                      <select value={f.state} onChange={set("state")}>{STATES.map((s) => <option key={s}>{s}</option>)}</select>
                    </div>
                  </>
                )}
                <textarea rows="2" placeholder="Order notes (optional)" value={f.notes} onChange={set("notes")} />
                <h4>Payment</h4>
                <div className="pay">
                  <label className="opt on"><input type="radio" checked readOnly />💵 Pay on delivery / pickup</label>
                  <label className="opt disabled"><input type="radio" disabled />💳 Card &amp; transfer <em>coming soon</em></label>
                </div>
              </div>
              <aside className="summary">
                <h4>Order summary</h4>
                {cartItems.map(({ p, qty }) => <div key={p.id} className="srow"><span>{p.name} × {qty}</span><b>${(p.price * qty).toLocaleString("en-US")}</b></div>)}
                <div className="srow"><span>Subtotal</span><b>${subtotal.toLocaleString("en-US")}</b></div>
                <div className="srow"><span>{f.method === "pickup" ? "Pickup" : "Delivery"}</span><b>{fee ? `$${fee.toLocaleString("en-US")}` : "Free"}</b></div>
                <div className="srow total"><span>Total</span><b>${total.toLocaleString("en-US")}</b></div>
                <button className="btn primary full lg">Place order</button>
              </aside>
            </form>
          )}
        </Modal>
      )}
    </AnimatePresence>
  );
}

export function OrdersPage() {
  const { myOrders, cancelOrder, go, user, setAuthOpen } = useStore();
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((n) => n + 1), 15000); return () => clearInterval(t); }, []);
  return (
    <section className="wrap page">
      <span className="eyebrow">ORDER HISTORY</span>
      <h1 className="h1s">My <span className="grad">orders</span></h1>
      {!user && <p className="note">You're viewing guest orders. <button className="link" onClick={() => setAuthOpen(true)}>Sign in</button> to keep them on your account.</p>}
      {myOrders.length === 0 ? (
        <div className="empty"><span>📦</span><h3>No orders yet</h3><p className="muted">When you place an order, you can track it here.</p><button className="btn primary" onClick={() => go("catalog")}>Browse products</button></div>
      ) : (
        <div className="orders">
          {myOrders.map((o) => {
            const st = orderStatus(o);
            const idx = STATUS_STEPS.indexOf(st);
            return (
              <motion.div key={o.id} className="order" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
                <div className="order-head">
                  <div><b>Order {o.id}</b><small>{new Date(o.createdAt).toLocaleString()}</small></div>
                  <span className={`status s-${st.replace(/\s/g, "").toLowerCase()}`}>{st}</span>
                </div>
                {st === "Cancelled" ? null : (
                  <div className="track">
                    {STATUS_STEPS.map((s, i) => (
                      <div key={s} className={i <= idx ? "tstep done" : "tstep"}><i>{i <= idx ? "✓" : i + 1}</i><span>{s}</span></div>
                    ))}
                  </div>
                )}
                <ul>{o.items.map((i) => <li key={i.id}><span>{i.name} × {i.qty}</span><b>${(i.price * i.qty).toLocaleString("en-US")}</b></li>)}</ul>
                <div className="order-foot">
                  <span className="muted">{o.method === "pickup" ? "Pickup" : `Deliver to ${o.customer.address}, ${o.customer.city}`}</span>
                  <b>Total ${o.total.toLocaleString("en-US")}</b>
                </div>
                {st === "Processing" && <button className="btn ghost sm" onClick={() => cancelOrder(o.id)}>Cancel order</button>}
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
