import { useEffect, useState } from "react";
import { FiShoppingBag } from "react-icons/fi";
import { useCart } from "../context/CartContext.jsx";

const links = [
  { label: "Menu", href: "#menu" },
  { label: "How it works", href: "#how" },
  { label: "About", href: "#about" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { count, setIsOpen } = useCart();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#top" className="logo">
          <svg className="logo-mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 6H30L26 30C25.6 32.4 23.6 34 21.2 34H18.8C16.4 34 14.4 32.4 14 30L10 6Z" fill="#FF8C42" />
            <path d="M8 6H32" stroke="#150A1C" strokeWidth="3" strokeLinecap="round" />
            <path d="M13 14H27" stroke="#150A1C" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
          </svg>
          PULP
        </a>
        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.label}>
              <a href={l.href}>{l.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <button className="cart-btn" onClick={() => setIsOpen(true)} aria-label="Open cart">
            <FiShoppingBag />
            {count > 0 && <span className="cart-count">{count}</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
