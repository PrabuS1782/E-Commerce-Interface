import React from "react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} ShopSwift · Built for learning</p>
        <div className="footer-links">
          <a href="#!" aria-label="Privacy">Privacy</a>
          <a href="#!" aria-label="Terms">Terms</a>
          <a href="#!" aria-label="Help">Help</a>
        </div>
      </div>
    </footer>
  );
}
