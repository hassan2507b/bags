import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';
import { brandBySlug, imgSrc } from '../data/catalog.js';
import {
  FREE_SHIPPING_FROM, PROMO_CODE, PROMO_RATE, SHIPPING_FEE, useStore,
} from '../context/StoreContext.jsx';
import { money } from '../utils/format.js';

const PAYMENTS = [
  { id: 'card', label: 'Credit / debit card', note: 'Promo code CARD5 applies' },
  { id: 'bank', label: 'Bank transfer', note: 'Promo code CARD5 applies' },
  { id: 'cod', label: 'Cash on delivery', note: '' },
];

export default function Checkout() {
  useTitle('Checkout');
  const { lines, subtotal, clearCart } = useStore();
  const [pay, setPay] = useState('card');
  const [code, setCode] = useState('');
  const [applied, setApplied] = useState(false);
  const [codeMsg, setCodeMsg] = useState('');
  const [order, setOrder] = useState(null);

  const payOk = pay === 'card' || pay === 'bank';
  const discount = applied && payOk ? Math.round(subtotal * PROMO_RATE) : 0;
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE;
  const total = subtotal - discount + shipping;

  const applyCode = () => {
    if (code.trim().toUpperCase() !== PROMO_CODE) {
      setApplied(false);
      setCodeMsg('That code is not valid.');
    } else if (!payOk) {
      setApplied(true);
      setCodeMsg('Code saved — it applies when you pay by card or bank transfer.');
    } else {
      setApplied(true);
      setCodeMsg('5% discount applied.');
    }
  };

  const submit = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setOrder({
      id: 'NX-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
      email: f.get('email'),
      name: f.get('name'),
      total,
      payment: PAYMENTS.find((p) => p.id === pay).label,
    });
    clearCart();
    window.scrollTo(0, 0);
  };

  if (order) {
    return (
      <section className="container confirm">
        <CheckCircle2 size={56} strokeWidth={1.3} />
        <h1>Thank you, {order.name.split(' ')[0]}!</h1>
        <p>Your order <strong>{order.id}</strong> has been placed. A confirmation will be sent to {order.email}.</p>
        <p className="muted">Total: {money(order.total)} · {order.payment}</p>
        <p className="muted small">This is a demo store — no real payment was taken.</p>
        <Link to="/shop" className="btn btn-primary">Continue shopping</Link>
      </section>
    );
  }

  if (lines.length === 0) {
    return (
      <section className="container empty tall">
        <h1>Your bag is empty</h1>
        <p className="muted">Add something you love, then come back to check out.</p>
        <Link to="/shop" className="btn btn-primary">Browse products</Link>
      </section>
    );
  }

  return (
    <>
      <header className="page-head">
        <span className="eyebrow">Secure checkout</span>
        <h1>Checkout</h1>
      </header>
      <div className="container checkout">
        <form onSubmit={submit} className="card-box">
          <h2>Delivery details</h2>
          <div className="form-grid">
            <label>Full name<input name="name" required autoComplete="name" /></label>
            <label>Email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Phone<input name="phone" type="tel" required autoComplete="tel" /></label>
            <label>City<input name="city" required autoComplete="address-level2" /></label>
            <label className="span2">Address<input name="address" required autoComplete="street-address" /></label>
          </div>

          <h2>Payment</h2>
          <div className="pay-options">
            {PAYMENTS.map((p) => (
              <label key={p.id} className={'pay' + (pay === p.id ? ' on' : '')}>
                <input type="radio" name="pay" checked={pay === p.id} onChange={() => setPay(p.id)} />
                <span>{p.label}{p.note && <small>{p.note}</small>}</span>
              </label>
            ))}
          </div>
          <p className="muted small">Demo store: no card details are collected and no payment is taken.</p>
          <button className="btn btn-primary btn-block" type="submit">Place order · {money(total)}</button>
        </form>

        <aside className="card-box summary">
          <h2>Order summary</h2>
          <ul className="sum-lines">
            {lines.map(({ product: p, qty }) => (
              <li key={p.id}>
                <img src={imgSrc(p.img)} alt="" />
                <span><small className="pcard-brand">{brandBySlug[p.brand].name}</small>{p.name} × {qty}</span>
                <strong>{money(p.price * qty)}</strong>
              </li>
            ))}
          </ul>

          <div className="promo-box">
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Promo code" aria-label="Promo code" />
            <button type="button" className="btn btn-ghost" onClick={applyCode}>Apply</button>
          </div>
          {codeMsg && <p className={'small ' + (applied ? 'ok' : 'err')}>{codeMsg}</p>}

          <div className="row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          {discount > 0 && <div className="row ok"><span>Discount (CARD5)</span><span>−{money(discount)}</span></div>}
          <div className="row"><span>Shipping</span><span>{shipping ? money(shipping) : 'Free'}</span></div>
          <div className="row total"><span>Total</span><strong>{money(total)}</strong></div>
        </aside>
      </div>
    </>
  );
}
