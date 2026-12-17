import { Link } from 'react-router-dom';
import { ArrowRight, BadgePercent, Gem, Star, Truck } from 'lucide-react';
import useTitle from '../hooks/useTitle.js';
import usePersisted from '../hooks/usePersisted.js';
import ProductCard from '../components/ProductCard.jsx';
import { brands, imgSrc, products } from '../data/catalog.js';
import { PROMO_CODE, useStore } from '../context/StoreContext.jsx';

const bestsellers = products.filter((p) => p.tag === 'Bestseller');
const arrivals = products.filter((p) => p.tag === 'New');

// The one review that shipped with the original site; shoppers’ own feedback (4★+) is added after it.
const SEED_REVIEW = {
  name: 'Customer',
  rating: 5,
  title: 'Absolutely love the quality!',
  message: 'The purse I ordered from Nextag is just perfect. Elegant design, premium material — totally worth it!',
};

function Stars({ n }) {
  return (
    <span className="stars" aria-label={`${n} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill={i <= n ? 'currentColor' : 'none'} />)}
    </span>
  );
}

export default function Home() {
  useTitle('');
  const { notify } = useStore();
  const [feedback] = usePersisted('nextag.feedback', []);
  const reviews = [SEED_REVIEW, ...feedback.filter((f) => f.rating >= 4).slice(0, 2).map((f) => ({
    name: f.name, rating: f.rating, title: '', message: f.message,
  }))];

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(PROMO_CODE);
      notify(`Code ${PROMO_CODE} copied`);
    } catch {
      notify(`Use code ${PROMO_CODE} at checkout`);
    }
  };

  return (
    <>
      <section className="hero">
        <img src={imgSrc('caro2')} alt="Leather briefcase and handbag — crafted with purpose, carried with confidence" fetchpriority="high" />
        <div className="hero-cta">
          <Link to="/shop" className="btn btn-light">Shop the collection <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="strip">
        <div className="container strip-grid">
          <div><Truck size={22} /><span><strong>Free shipping</strong> on orders over $1,000</span></div>
          <div><BadgePercent size={22} /><span><strong>5% off</strong> with code {PROMO_CODE} on card or bank payments</span></div>
          <div><Gem size={22} /><span><strong>5 iconic houses</strong> — bags &amp; wallets for her and him</span></div>
        </div>
      </section>

      <section className="section container">
        <header className="section-head">
          <span className="eyebrow">Explore</span>
          <h2>Our brands</h2>
        </header>
        <div className="brand-grid">
          {brands.map((b) => (
            <Link key={b.slug} to={`/brand/${b.slug}`} className="brand-tile">
              <img src={imgSrc(b.img)} alt="" loading="lazy" />
              <span className="brand-tile-label">
                <small>{b.city}</small>
                {b.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="section container">
        <header className="section-head row-head">
          <div>
            <span className="eyebrow">Most loved</span>
            <h2>Bestsellers</h2>
          </div>
          <Link to="/shop" className="more">View all <ArrowRight size={16} /></Link>
        </header>
        <div className="grid">{bestsellers.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="promo">
        <div className="promo-text">
          <span className="eyebrow gold">Limited offer</span>
          <h2>Pay by card or bank transfer &amp; get 5% off</h2>
          <p>Enter the code at checkout.</p>
          <button className="code" onClick={copyCode} title="Copy code">{PROMO_CODE} <span>copy</span></button>
        </div>
        <div className="promo-img"><img src={imgSrc('caro1')} alt="" loading="lazy" /></div>
      </section>

      <section className="section container">
        <header className="section-head row-head">
          <div>
            <span className="eyebrow">Just in</span>
            <h2>New arrivals</h2>
          </div>
          <Link to="/shop" className="more">Shop all <ArrowRight size={16} /></Link>
        </header>
        <div className="grid">{arrivals.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}</div>
      </section>

      <section className="reviews">
        <div className="container">
          <header className="section-head light">
            <span className="eyebrow gold">Kind words</span>
            <h2>Customer reviews</h2>
          </header>
          <div className="review-grid">
            {reviews.map((r, i) => (
              <figure className="review" key={i}>
                <Stars n={r.rating} />
                {r.title && <h3>“{r.title}”</h3>}
                <blockquote>{r.message}</blockquote>
                <figcaption>— {r.name}</figcaption>
              </figure>
            ))}
          </div>
          <p className="center"><Link to="/feedback" className="btn btn-light">Share your feedback</Link></p>
        </div>
      </section>
    </>
  );
}
