import { useState } from "react";
import { NavLink } from "react-router";

export default function Navbar({ totalQty }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="nav-inner">
        <NavLink className="brand" to="/" aria-label="Home" onClick={closeMenu}>
          <img
            src={`${import.meta.env.BASE_URL}images/slayer-logo.png`}
            alt="Slayer emblem"
          />
        </NavLink>
        <button
          className="nav-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <div
          className={`nav-content${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
        >
          <div className="nav-links">
            <NavLink to="/" onClick={closeMenu}>Home</NavLink>
            <NavLink to="/menu" onClick={closeMenu}>Menu</NavLink>
          </div>
          <div className="nav-actions">
            <NavLink className="cart-link" to="/cart" onClick={closeMenu}>
              Cart {totalQty > 0 && <span className="badge">{totalQty}</span>}
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
}
