import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { FiX } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";
import { createOrder } from "../api/client.js";

const categoryEmoji = { tropical: "🥭", protein: "🥜", detox: "🥒", classic: "🍓" };

const CartDrawer = () => {
  const { items, isOpen, setIsOpen, updateQty, removeFromCart, total, clearCart } = useCart();
  const [placing, setPlacing] = useState(false);
  const [placed, setPlaced] = useState(false);

  const handleCheckout = async () => {
    setPlacing(true);
    try {
      await createOrder({
        items: items.map((i) => ({ product: i._id, name: i.name, price: i.price, qty: i.qty })),
        customer: { name: "Guest", email: "guest@example.com" },
        total,
      });
    } catch {
      // Backend may not be running in this demo — proceed optimistically.
    }
    setPlacing(false);
    setPlaced(true);
    setTimeout(() => {
      clearCart();
      setPlaced(false);
      setIsOpen(false);
    }, 1800);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
          />
          <motion.aside
            className="cart-drawer"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            <div className="cart-head">
              <h3>Your cup so far</h3>
              <button className="cart-close" onClick={() => setIsOpen(false)} aria-label="Close cart">
                <FiX />
              </button>
            </div>

            {placed ? (
              <div className="cart-empty">🥤 Order placed — see you in 90 seconds!</div>
            ) : items.length === 0 ? (
              <div className="cart-empty">Your cart is empty. Go pick a flavor.</div>
            ) : (
              <>
                <div className="cart-items">
                  {items.map((item) => (
                    <div className="cart-item" key={item._id}>
                      <span className="cart-item-emoji">{categoryEmoji[item.category] || "🥤"}</span>
                      <div className="cart-item-info">
                        <h4>{item.name}</h4>
                        <div className="qty-control">
                          <button onClick={() => updateQty(item._id, item.qty - 1)}>−</button>
                          <span>{item.qty}</span>
                          <button onClick={() => updateQty(item._id, item.qty + 1)}>+</button>
                          <button onClick={() => removeFromCart(item._id)} style={{ marginLeft: 10 }}>
                            remove
                          </button>
                        </div>
                      </div>
                      <span className="product-price">${(item.price * item.qty).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <div className="cart-foot">
                  <div className="cart-total">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <button className="btn" onClick={handleCheckout} disabled={placing}>
                    {placing ? "Blending your order…" : "Checkout"}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
