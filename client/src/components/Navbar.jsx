// src/components/Navbar.jsx
import { NavLink, Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const item = ({ isActive }) =>
  `px-3 py-2 rounded-lg font-medium ${
    isActive ? "bg-white/10 text-white" : "text-white/80 hover:text-white"
  }`;

export default function Navbar() {
  // read items and compute count locally (robust even if context value changes)
  const { items = [] } = useCart();
  const count = items.reduce((n, it) => n + (it?.qty || 1), 0);

  return (
    <nav className="bg-ebony/95 text-white border-b border-white/10">
      <div className="container h-12 flex items-center justify-between">
        {/* left menu */}
        <div className="flex items-center gap-2">
          <NavLink end to="/" className={item}>Home</NavLink>
          <NavLink to="/women" className={item}>Women</NavLink>
          <NavLink to="/unisex" className={item}>Unisex</NavLink>
          <NavLink to="/men" className={item}>Men’s Collection</NavLink>
          <NavLink to="/about" className={item}>About Us</NavLink>
        </div>

        {/* right: cart icon with badge */}
        <Link to="/cart" className="relative inline-block" aria-label={`Cart (${count} items)`}>
          {/* icon */}
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
            <path d="M6 6h14l-1.5 8H8L6 4H3"
              stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="9.5" cy="20" r="1" fill="currentColor" />
            <circle cx="17.5" cy="20" r="1" fill="currentColor" />
          </svg>

          {/* badge */}
          {count > 0 && (
            <span
              className="absolute -top-2 -right-3 h-5 px-1 rounded-full bg-white text-ebony text-xs font-semibold
                         flex items-center justify-center leading-none z-10"
            >
              {count > 99 ? "99+" : count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}
