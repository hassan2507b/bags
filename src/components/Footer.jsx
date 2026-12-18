import { Link } from 'react-router-dom';
import { brands } from '../data/catalog.js';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo light">Nextag</Link>
          <p>Bags and wallets from the world’s most loved houses, curated for women and men.</p>
        </div>
        <div>
          <h4>Brands</h4>
          <ul>{brands.map((b) => <li key={b.slug}><Link to={`/brand/${b.slug}`}>{b.name}</Link></li>)}</ul>
        </div>
        <div>
          <h4>Shop</h4>
          <ul>
            <li><Link to="/shop">All products</Link></li>
            <li><Link to="/shop?g=women">Women</Link></li>
            <li><Link to="/shop?g=men">Men</Link></li>
            <li><Link to="/shop?t=wallet">Wallets</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <h4>Nextag</h4>
          <ul>
            <li><Link to="/about">About us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/feedback">Feedback</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-base">© {new Date().getFullYear()} Nextag. All rights reserved.Site by Hassan Qurban</div>
    </footer>
  );
}
