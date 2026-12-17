import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { brandBySlug, imgSrc, searchProducts } from '../data/catalog.js';
import { useStore } from '../context/StoreContext.jsx';
import { money } from '../utils/format.js';

const SUGGESTIONS = ['Tote', 'Backpack', 'Wallet', 'Crossbody', 'Leather', 'Mini'];

export default function SearchOverlay() {
  const { searchOpen, setSearchOpen, setQuickView } = useStore();
  const [q, setQ] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (searchOpen) setTimeout(() => inputRef.current?.focus(), 50);
    else setQ('');
  }, [searchOpen]);

  const results = useMemo(() => searchProducts(q, 6), [q]);
  const total = useMemo(() => searchProducts(q).length, [q]);
  if (!searchOpen) return null;

  const close = () => setSearchOpen(false);
  const submit = (e) => {
    e.preventDefault();
    if (!q.trim()) return;
    navigate(`/shop?q=${encodeURIComponent(q.trim())}`);
    close();
  };

  return (
    <div className="overlay top" onClick={close}>
      <div className="search-panel" role="dialog" aria-modal="true" aria-label="Search" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={submit} className="search-form">
          <Search size={20} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search bags, wallets, brands…"
            aria-label="Search products"
          />
          <button type="button" className="icon-btn" onClick={close} aria-label="Close search"><X size={20} /></button>
        </form>

        {!q.trim() ? (
          <div className="search-hints">
            <span className="muted small">Popular:</span>
            {SUGGESTIONS.map((s) => (
              <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>
            ))}
          </div>
        ) : results.length === 0 ? (
          <p className="muted search-empty">No results for “{q}”. Try “tote”, “gucci” or “wallet”.</p>
        ) : (
          <>
            <ul className="search-results">
              {results.map((p) => (
                <li key={p.id}>
                  <button onClick={() => { close(); setQuickView(p); }}>
                    <img src={imgSrc(p.img)} alt="" />
                    <span>
                      <small className="pcard-brand">{brandBySlug[p.brand].name}</small>
                      <span className="line-name">{p.name}</span>
                    </span>
                    <strong>{money(p.price)}</strong>
                  </button>
                </li>
              ))}
            </ul>
            <button className="search-all" onClick={submit}>
              See all {total} result{total === 1 ? '' : 's'} →
            </button>
          </>
        )}
      </div>
    </div>
  );
}
