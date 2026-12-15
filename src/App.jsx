import { AnimatePresence, motion } from "framer-motion";
import { StoreProvider, useStore } from "./store.jsx";
import Header from "./components/Header.jsx";
import Home from "./components/Home.jsx";
import Catalog from "./components/Catalog.jsx";
import { ProductModal, CartDrawer, WishlistPage } from "./components/Overlays.jsx";
import { AuthModal, Checkout, OrdersPage } from "./components/Account.jsx";

function Toasts() {
  const { toasts } = useStore();
  return (
    <div className="toasts">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div key={t.id} className={`toast ${t.type}`} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 60 }} layout>
            {t.type === "warn" ? "⚠️" : "✅"} {t.msg}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

function Footer() {
  const { go } = useStore();
  return (
    <footer className="footer">
      <div className="wrap foot-in">
        <div>
          <b className="flogo">🏪 umini mart</b>
          <p>Quality pre-loved finds at better prices. Inspected, tested and delivered.</p>
        </div>
        <div><h5>Shop</h5><button onClick={() => go("catalog")}>All products</button><button onClick={() => go("catalog", { category: "Home Appliances" })}>Appliances</button><button onClick={() => go("catalog", { category: "Furniture" })}>Furniture</button><button onClick={() => go("catalog", { category: "Office" })}>Office</button></div>
        <div><h5>Account</h5><button onClick={() => go("wishlist")}>Wishlist</button><button onClick={() => go("orders")}>My orders</button></div>
        <div><h5>Promise</h5><p>✅ Inspected items<br />↩️ 7-day returns<br />🚚 Nationwide delivery</p></div>
      </div>
      <div className="copy">© {new Date().getFullYear()} Umini Mart. All rights reserved.</div>
    </footer>
  );
}

function Pages() {
  const { view } = useStore();
  const page = { home: <Home />, catalog: <Catalog />, wishlist: <WishlistPage />, orders: <OrdersPage /> }[view];
  return (
    <AnimatePresence mode="wait">
      <motion.main key={view} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
        {page}
      </motion.main>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Header />
      <Pages />
      <Footer />
      <ProductModal />
      <CartDrawer />
      <AuthModal />
      <Checkout />
      <Toasts />
    </StoreProvider>
  );
}
