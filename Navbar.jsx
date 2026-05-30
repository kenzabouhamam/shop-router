import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar({ cartCount }) {
  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <Link to="/all-products" className="navbar__logo">🛍️ ShopReact</Link>

        <div className="navbar__links">
          <NavLink
            to="/all-products"
            className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
          >
            Produits
          </NavLink>
          <NavLink
            to="/shopping-cart"
            className={({ isActive }) => `navbar__link ${isActive ? 'navbar__link--active' : ''}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
            </svg>
            Panier
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </NavLink>
          <NavLink
            to="/checkout"
            className={({ isActive }) => `navbar__btn ${isActive ? 'navbar__btn--active' : ''}`}
          >
            Commander →
          </NavLink>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
