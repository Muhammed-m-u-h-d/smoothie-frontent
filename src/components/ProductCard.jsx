import { useRef } from "react";
import { FiPlus } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";

const categoryEmoji = {
  tropical: "🥭",
  protein: "🥜",
  detox: "🥒",
  classic: "🍓",
};

const ProductCard = ({ product }) => {
  const cardRef = useRef(null);
  const { addToCart } = useCart();

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -10;
    const rotateY = ((x - rect.width / 2) / rect.width) * 10;
    card.style.transform = `perspective(700px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  };

  const resetTilt = () => {
    const card = cardRef.current;
    if (card) card.style.transform = "perspective(700px) rotateX(0) rotateY(0) translateY(0)";
  };

  return (
    <div
      className="product-card"
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
    >
      <span className="product-accent" style={{ background: product.accent }} />
      <span className="product-emoji">{categoryEmoji[product.category] || "🥤"}</span>
      <h3>{product.name}</h3>
      <p className="product-tag">{product.tagline}</p>
      <div className="product-foot">
        <span className="product-price">${product.price.toFixed(2)}</span>
        <button
          className="add-btn"
          aria-label={`Add ${product.name} to cart`}
          onClick={() => addToCart(product)}
        >
          <FiPlus />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
