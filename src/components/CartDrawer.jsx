import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_FROM, useStore } from '../context/StoreContext.jsx';
import { imgSrc, brandBySlug } from '../data/catalog.js';
import { money } from '../utils/format.js';

export default function CartDrawer() {
  const { cartOpen, setCartOpen, lines, subtotal, count, setQty, removeFromCart } = useStore();
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const close = () => setCartOpen(false);

  return (
    <>
      <div className={'scrim' + (cartOpen ? ' show' : '')} onClick={close} />
      <aside className={'drawer' + (cartOpen ? ' open' : '')} aria-hidden={!cartOpen} aria-label="Shopping bag">
        <header className="drawer-head">
          <h2>Your bag <span className="muted">({count})</span></h2>
          <button className="icon-btn" onClick={close} aria-label="Close bag"><X size={20} /></button>
        </header>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <ShoppingBag size={44} strokeWidth={1.2} />
            <p>Your bag is empty.</p>
            <Link to="/shop" className="btn btn-primary" onClick={close}>Start shopping</Link>
          </div>
        ) : (
          <>
            <div className="ship-meter">
              <p>
                {remaining > 0
                  ? <>Add <strong>{money(remaining)}</strong> more for free shipping</>
                  : <strong>You’ve unlocked free shipping 🎉</strong>}
              </p>
              <div className="bar"><span style={{ width: `${Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100)}%` }} /></div>
            </div>

            <ul className="drawer-lines">
              {lines.map(({ product: p, qty }) => (
                <li key={p.id}>
                  <img src={imgSrc(p.img)} alt={p.name} />
                  <div>
                    <span className="pcard-brand">{brandBySlug[p.brand].name}</span>
                    <p className="line-name">{p.name}</p>
                    <div className="qty">
                      <button onClick={() => setQty(p.id, qty - 1)} aria-label="Decrease quantity"><Minus size={14} /></button>
                      <span>{qty}</span>
                      <button onClick={() => setQty(p.id, qty + 1)} aria-label="Increase quantity"><Plus size={14} /></button>
                    </div>
                  </div>
                  <div className="line-end">
                    <strong>{money(p.price * qty)}</strong>
                    <button className="link-btn" onClick={() => removeFromCart(p.id)} aria-label={`Remove ${p.name}`}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <footer className="drawer-foot">
              <div className="row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
              <p className="muted small">Shipping and discounts are calculated at checkout.</p>
              <Link to="/checkout" className="btn btn-primary btn-block" onClick={close}>Checkout</Link>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
