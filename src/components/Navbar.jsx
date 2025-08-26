import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { cartCount } = useCart();
  const { pathname } = useLocation();

  return (
    <header className="navbar">
      <Link to="/" className="brand">
        <span role="img" aria-label="logo">🛍️</span> ShopSwift
      </Link>

      <nav className="nav-links">
        <Link className={pathname === "/" ? "active" : ""} to="/">Home</Link>
        <Link className={pathname === "/products" ? "active" : ""} to="/products">Products</Link>
        <Link className={pathname === "/contact" ? "active" : ""} to="/contact">Contact</Link>
      </nav>

      <div className="cart-pill">Cart: {cartCount}</div>
    </header>
  );
}
