import { useEffect, useState } from "react";
import { getProducts } from "../api/client.js";
import ProductCard from "./ProductCard.jsx";
import Reveal from "./Reveal.jsx";

const categories = [
  { key: "all", label: "All" },
  { key: "tropical", label: "Tropical" },
  { key: "protein", label: "Protein" },
  { key: "detox", label: "Detox" },
  { key: "classic", label: "Classic" },
];

// Shown if the API isn't reachable yet, so the storefront still looks alive.
const fallbackProducts = [
  { _id: "f1", name: "Mango Riot", tagline: "Sunshine, blended.", category: "tropical", price: 6.5, accent: "#FF8C42" },
  { _id: "f2", name: "Guava Rush", tagline: "Bold. Pink. Unbothered.", category: "classic", price: 6.0, accent: "#FF4D6D" },
  { _id: "f3", name: "Lime Zest Detox", tagline: "Green, mean, clean.", category: "detox", price: 6.75, accent: "#C6F135" },
  { _id: "f4", name: "Protein Blackout", tagline: "For the after-gym you.", category: "protein", price: 7.25, accent: "#8C5E58" },
];

const Menu = () => {
  const [products, setProducts] = useState(fallbackProducts);
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [usingFallback, setUsingFallback] = useState(false);

  useEffect(() => {
    let ignore = false;
    setLoading(true);
    getProducts(category)
      .then((res) => {
        if (ignore) return;
        if (res.data?.length) {
          setProducts(res.data);
          setUsingFallback(false);
        } else {
          setProducts([]);
        }
      })
      .catch(() => {
        if (ignore) return;
        setUsingFallback(true);
        setProducts(
          category === "all"
            ? fallbackProducts
            : fallbackProducts.filter((p) => p.category === category)
        );
      })
      .finally(() => !ignore && setLoading(false));
    return () => {
      ignore = true;
    };
  }, [category]);

  return (
    <section className="menu" id="menu">
      <div className="container">
        <div className="menu-head">
          <div>
            <Reveal>
              <span className="eyebrow">The menu</span>
            </Reveal>
            <Reveal delay={0.08}>
              <h2>Eighteen flavors. Zero shortcuts.</h2>
            </Reveal>
          </div>
          <Reveal delay={0.12}>
            <div className="filters">
              {categories.map((c) => (
                <button
                  key={c.key}
                  className={`filter-chip ${category === c.key ? "active" : ""}`}
                  onClick={() => setCategory(c.key)}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        {usingFallback && (
          <p className="menu-loading" style={{ padding: "0 0 30px" }}>
            Showing sample flavors — connect the API to see live inventory.
          </p>
        )}

        {loading ? (
          <p className="menu-loading">Blending the menu…</p>
        ) : products.length === 0 ? (
          <p className="menu-empty">No flavors in this category yet.</p>
        ) : (
          <div className="menu-grid">
            {products.map((p, i) => (
              <Reveal key={p._id} delay={(i % 4) * 0.06}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Menu;
