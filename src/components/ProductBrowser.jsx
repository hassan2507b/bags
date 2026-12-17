import { useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { brands, products, searchProducts } from '../data/catalog.js';
import ProductCard from './ProductCard.jsx';

const SORTS = {
  featured: { label: 'Featured', fn: null },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  name: { label: 'Name A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
};

// Filters live in the URL (?g=women&t=wallet&sort=price-asc&q=tote) so links can be shared.
export default function ProductBrowser({ brand }) {
  const [params, setParams] = useSearchParams();
  const g = params.get('g') || 'all';
  const t = params.get('t') || 'all';
  const b = brand || params.get('b') || 'all';
  const sort = SORTS[params.get('sort')] ? params.get('sort') : 'featured';
  const q = params.get('q') || '';

  const set = (key, value, def = 'all') =>
    setParams((p) => {
      const n = new URLSearchParams(p);
      if (value === def) n.delete(key);
      else n.set(key, value);
      return n;
    }, { replace: true });

  const base = useMemo(() => (q ? searchProducts(q) : products), [q]);
  const items = useMemo(() => {
    let r = base.filter(
      (p) => (b === 'all' || p.brand === b) && (g === 'all' || p.gender === g) && (t === 'all' || p.type === t)
    );
    const fn = SORTS[sort].fn;
    if (fn) r = [...r].sort(fn);
    return r;
  }, [base, b, g, t, sort]);

  const Seg = ({ k, value, label, cur }) => (
    <button className={'seg' + (cur === value ? ' on' : '')} onClick={() => set(k, value)} aria-pressed={cur === value}>
      {label}
    </button>
  );

  return (
    <section className="container browser">
      {q && (
        <p className="search-note">
          Results for “<strong>{q}</strong>” · <button className="link-btn" onClick={() => set('q', '', '')}>clear</button>
        </p>
      )}

      {!brand && (
        <div className="chips" role="group" aria-label="Brand">
          <button className={'chip' + (b === 'all' ? ' on' : '')} onClick={() => set('b', 'all')}>All brands</button>
          {brands.map((x) => (
            <button key={x.slug} className={'chip' + (b === x.slug ? ' on' : '')} onClick={() => set('b', x.slug)}>
              {x.name}
            </button>
          ))}
        </div>
      )}

      <div className="toolbar">
        <div className="segs" role="group" aria-label="Gender">
          <Seg k="g" value="all" label="All" cur={g} />
          <Seg k="g" value="women" label="Women" cur={g} />
          <Seg k="g" value="men" label="Men" cur={g} />
        </div>
        <div className="segs" role="group" aria-label="Type">
          <Seg k="t" value="all" label="Everything" cur={t} />
          <Seg k="t" value="bag" label="Bags" cur={t} />
          <Seg k="t" value="wallet" label="Wallets" cur={t} />
        </div>
        <label className="sort">
          <span className="muted small">Sort</span>
          <select value={sort} onChange={(e) => set('sort', e.target.value, 'featured')}>
            {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
        </label>
      </div>

      <p className="muted small count-line">{items.length} product{items.length === 1 ? '' : 's'}</p>

      {items.length ? (
        <div className="grid">{items.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      ) : (
        <div className="empty">
          <p>No products match these filters.</p>
          <Link to={brand ? `/brand/${brand}` : '/shop'} className="btn btn-primary">Reset filters</Link>
        </div>
      )}
    </section>
  );
}
