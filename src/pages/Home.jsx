import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Discover Everyday Essentials</h1>
        <p>
          A modern demo storefront showcasing API-driven products,
          responsive UI, and clean React architecture.
        </p>
        <div className="hero-actions">
          <Link to="/products" className="btn primary">Browse Products</Link>
          <Link to="/contact" className="btn ghost">Contact Us</Link>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true" />
    </section>
  );
}
