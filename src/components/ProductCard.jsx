import { Heart, Plus } from 'lucide-react';
import { brandBySlug, imgSrc } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { money } from '../utils/format.js';

export default function ProductCard({ product: p }) {
  const { wishlist, toggleWish, addToCart, setQuickView } = useStore();
  const liked = wishlist.includes(p.id);

  return (
    <article className="pcard">
      <div className="pcard-media">
        <button
          type="button"
          className="pcard-open"
          onClick={() => setQuickView(p)}
          aria-label={`Quick view: ${p.name}`}
        >
          <img className="front" src={imgSrc(p.img)} alt={p.name} loading="lazy" decoding="async" />
          {p.hover && <img className="back" src={imgSrc(p.hover)} alt="" loading="lazy" decoding="async" />}
        </button>
        {p.tag && <span className={`badge badge-${p.tag.toLowerCase()}`}>{p.tag}</span>}
        <button
          type="button"
          className={'icon-btn wish' + (liked ? ' is-on' : '')}
          onClick={() => toggleWish(p.id)}
          aria-pressed={liked}
          aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="pcard-body">
        <span className="pcard-brand">{brandBySlug[p.brand].name}</span>
        <h3>{p.name}</h3>
        <div className="pcard-foot">
          <strong>{money(p.price)}</strong>
          <button type="button" className="btn btn-sm" onClick={() => addToCart(p.id)}>
            <Plus size={14} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
