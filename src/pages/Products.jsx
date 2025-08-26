import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";

export default function Products() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState([]);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState(null);

  // Simple UI filters/search (optional but nice UX)
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");

  useEffect(() => {
    let alive = true;
    setStatus("loading");
    axios
      .get("https://fakestoreapi.com/products", { timeout: 15000 })
      .then((res) => {
        if (!alive) return;
        setProducts(res.data);
        setStatus("success");
      })
      .catch((err) => {
        if (!alive) return;
        setError(err.message || "Failed to load products.");
        setStatus("error");
      });
    return () => { alive = false; };
  }, []);

  const filtered = useMemo(() => {
    let list = products.filter(p =>
      p.title.toLowerCase().includes(query.toLowerCase())
    );
    if (sort === "price-asc") list = [...list].sort((a,b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a,b) => b.price - a.price);
    return list;
  }, [products, query, sort]);

  if (status === "loading") {
    return (
      <div className="center">
        <div className="spinner" />
        <p>Loading products…</p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="center">
        <p role="alert">Error: {error}</p>
        <button className="btn" onClick={() => window.location.reload()}>
          Retry
        </button>
      </div>
    );
  }

  const handleBuyNow = (product) => {
    // For assignment: simulate checkout (could navigate or show modal)
    alert(`Proceeding to checkout for: ${product.title}`);
  };

  return (
    <section className="products">
      <header className="products-header">
        <h2>Products</h2>
        <div className="toolbar">
          <input
            className="input"
            placeholder="Search title…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select className="input" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Default</option>
            <option value="price-asc">Price: Low → High</option>
            <option value="price-desc">Price: High → Low</option>
          </select>
        </div>
      </header>

      <div className="grid">
        {filtered.map((p) => (
          <article key={p.id} className="card">
            <div className="thumb-wrap">
              <img src={p.image} alt={p.title} loading="lazy" />
            </div>
            <div className="card-body">
              <h3 className="title" title={p.title}>{p.title}</h3>
              <p className="price">${p.price.toFixed(2)}</p>
              <div className="actions">
                <button className="btn" onClick={() => addToCart(p)}>Add to Cart</button>
                <button className="btn primary" onClick={() => handleBuyNow(p)}>Buy Now</button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
