import { useState } from "react";
import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Menu from "./pages/Menu.jsx";
import FoodDetail from "./pages/FoodDetail.jsx";
import Cart from "./pages/Cart.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const [cart, setCart] = useState([]);

  function addToCart(item) {
    setCart((current) => {
      const exists = current.some((c) => c.id === item.id);
      return exists
        ? current.map((c) => (c.id === item.id ? { ...c, qty: c.qty + 1 } : c))
        : [...current, { ...item, qty: 1 }];
    });
  }

  function changeQty(id, amount) {
    setCart((current) =>
      current
        .map((c) => (c.id === id ? { ...c, qty: c.qty + amount } : c))
        .filter((c) => c.qty > 0)
    );
  }

  function removeItem(id) {
    setCart((current) => current.filter((c) => c.id !== id));
  }

  function clearCart() {
    setCart([]);
  }

  const totalQty = cart.reduce((sum, c) => sum + c.qty, 0);

  return (
    <>
      <div className="site-background" aria-hidden="true">
        <video autoPlay loop muted playsInline>
          <source src={`${import.meta.env.BASE_URL}videos/doom-slayer.mp4`} type="video/mp4" />
        </video>
      </div>
      <Navbar totalQty={totalQty} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu addToCart={addToCart} />} />
          <Route path="/menu/:id" element={<FoodDetail addToCart={addToCart} />} />
          <Route
            path="/cart"
            element={
              <Cart cart={cart} changeQty={changeQty} removeItem={removeItem} clearCart={clearCart} />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
