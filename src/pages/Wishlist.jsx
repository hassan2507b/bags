import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';
import ProductCard from '../components/ProductCard.jsx';
import { productById } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';

export default function Wishlist() {
  useTitle('Wishlist');
  const { wishlist } = useStore();
  const items = wishlist.map((id) => productById[id]);

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">Saved for later</span>
        <h1>Your wishlist</h1>
      </header>
      <section className="container browser">
        {items.length ? (
          <div className="grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
        ) : (
          <div className="empty">
            <Heart size={40} strokeWidth={1.2} />
            <p>Nothing saved yet. Tap the heart on any product to keep it here.</p>
            <Link to="/shop" className="btn btn-primary">Browse products</Link>
          </div>
        )}
      </section>
    </>
  );
}
