import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import { brandBySlug, imgSrc } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { money } from '../utils/format.js';

export default function QuickView() {
  const { quickView: p, setQuickView, addToCart, wishlist, toggleWish } = useStore();
  const [active, setActive] = useState(0);
  useEffect(() => {
    setActive(0);
  }, [p]);
  if (!p) return null;

  const brand = brandBySlug[p.brand];
  const shots = [p.img, p.hover].filter(Boolean);
  const liked = wishlist.includes(p.id);

  return (
    <div className="overlay mid" onClick={() => setQuickView(null)}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={p.name} onClick={(e) => e.stopPropagation()}>
        <button className="icon-btn modal-close" onClick={() => setQuickView(null)} aria-label="Close">
          <X size={20} />
        </button>
        <div className="modal-media">
          <img src={imgSrc(shots[active])} alt={p.name} />
          {shots.length > 1 && (
            <div className="thumbs">
              {shots.map((s, i) => (
                <button key={s} className={i === active ? 'on' : ''} onClick={() => setActive(i)} aria-label={`View ${i + 1}`}>
                  <img src={imgSrc(s)} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="modal-info">
          <Link to={`/brand/${brand.slug}`} className="eyebrow" onClick={() => setQuickView(null)}>
            {brand.name}
          </Link>
          <h2>{p.name}</h2>
          <p className="modal-price">{money(p.price)}</p>
          <p className="muted">
            {p.gender === 'women' ? "Women's" : "Men's"} {p.type === 'wallet' ? 'wallet & small leather goods' : 'bag'} from {brand.name}, {brand.city}.
          </p>
          <ul className="perks">
            <li>Free shipping on orders over {money(1000)}</li>
            <li>5% off with code CARD5 when you pay by card or bank transfer</li>
          </ul>
          <div className="modal-actions">
            <button className="btn btn-primary" onClick={() => { addToCart(p.id, 1, { open: true }); setQuickView(null); }}>
              <ShoppingBag size={18} /> Add to bag
            </button>
            <button
              className={'btn btn-ghost' + (liked ? ' is-on' : '')}
              onClick={() => toggleWish(p.id)}
              aria-pressed={liked}
            >
              <Heart size={18} fill={liked ? 'currentColor' : 'none'} /> {liked ? 'Saved' : 'Wishlist'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
