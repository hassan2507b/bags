import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { brands } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Header() {
  const { count, wishlist, setCartOpen, setSearchOpen } = useStore();
  const [menu, setMenu] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  return (
    <>
      <div className="top-banner">
        Luxury fashion for every moment — <span>Free shipping over $1,000 · 5% off with code CARD5</span>
      </div>
      <header className="site-header">
        <div className="header-inner">
          <button className="icon-btn menu-btn" onClick={() => setMenu((m) => !m)} aria-label="Toggle menu" aria-expanded={menu}>
            {menu ? <X size={22} /> : <Menu size={22} />}
          </button>

          <Link to="/" className="logo">Nextag</Link>

          <nav className={'main-nav' + (menu ? ' open' : '')} aria-label="Main">
            <NavLink to="/shop">Shop all</NavLink>
            {brands.map((b) => (
              <NavLink key={b.slug} to={`/brand/${b.slug}`}>{b.name}</NavLink>
            ))}
            <NavLink to="/contact">Contact</NavLink>
          </nav>

          <div className="header-icons">
            <button className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Search"><Search size={20} /></button>
            <Link to="/wishlist" className="icon-btn" aria-label={`Wishlist (${wishlist.length})`}>
              <Heart size={20} />
              {wishlist.length > 0 && <span className="count">{wishlist.length}</span>}
            </Link>
            <button className="icon-btn" onClick={() => setCartOpen(true)} aria-label={`Open bag (${count})`}>
              <ShoppingBag size={20} />
              {count > 0 && <span className="count">{count}</span>}
            </button>
          </div>
        </div>
      </header>
    </>
  );
}
