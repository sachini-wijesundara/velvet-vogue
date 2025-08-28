import { Link, NavLink } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const item = ({ isActive }) =>
  `px-3 py-2 rounded-lg font-medium ${
    isActive ? "bg-white/10 text-white" : "text-white/80 hover:text-white"
  }`;

export default function Header() {
  const { items = [] } = useCart();
  const count = items.reduce((n, it) => n + (it?.qty || 1), 0);

  return (
    <header className="bg-ebony text-white">
      <div className="bg-amber-400/90 text-black text-sm text-center py-1">
        Velvet Vogue drops new arrivals every Friday — free island-wide shipping on orders over LKR 7,500.
      </div>

      <div className="container h-14 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold">
          <span className="text-white">Velvet</span>{" "}
          <span className="text-[var(--vv-primary)]">Vogue</span>
        </Link>

        <div className="flex items-center gap-5">
          <Link to="/account" className="hover:opacity-80" aria-label="Account">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="white" strokeWidth="1.6" />
              <path d="M4 20c1.5-3.5 4.5-5 8-5s6.5 1.5 8 5" stroke="white" strokeWidth="1.6" />
            </svg>
          </Link>

          <Link to="/cart" className="relative inline-block hover:opacity-80" aria-label={`Cart (${count} items)`}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" className="text-white">
              <path d="M6 6h14l-1.5 8H8L6 4H3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="9.5" cy="20" r="1" fill="currentColor" />
              <circle cx="17.5" cy="20" r="1" fill="currentColor" />
            </svg>
            {count > 0 && (
              <span className="absolute -top-2 -right-3 h-5 px-1 rounded-full bg-white text-ebony text-xs font-semibold flex items-center justify-center leading-none z-10">
                {count > 99 ? "99+" : count}
              </span>
            )}
          </Link>
        </div>
      </div>

      <nav className="bg-ebony/95 border-t border-white/10">
        <div className="container h-12 flex items-center justify-center gap-2">
          <NavLink end to="/" className={item}>Home</NavLink>
          <NavLink to="/women" className={item}>Women</NavLink>
          <NavLink to="/unisex" className={item}>Unisex</NavLink>
          <NavLink to="/men" className={item}>Men’s Collection</NavLink>
          <NavLink to="/about" className={item}>About Us</NavLink>
        </div>
      </nav>
    </header>
  );
}
