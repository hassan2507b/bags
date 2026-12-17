import { Link, useParams } from 'react-router-dom';
import useTitle from '../hooks/useTitle.js';
import ProductBrowser from '../components/ProductBrowser.jsx';
import NotFound from './NotFound.jsx';
import { brandBySlug, imgSrc, products } from '../data/catalog.js';

export default function Brand() {
  const { slug } = useParams();
  const b = brandBySlug[slug];
  useTitle(b?.name);
  if (!b) return <NotFound />;
  const n = products.filter((p) => p.brand === slug).length;

  return (
    <>
      <header className="brand-hero">
        <div className="brand-hero-text">
          <nav className="crumbs" aria-label="Breadcrumb"><Link to="/">Home</Link> / <span>{b.name}</span></nav>
          <h1>{b.name}</h1>
          <p>{b.blurb}</p>
          <p className="muted small">{b.city} · {n} products</p>
        </div>
        <img src={imgSrc(b.img)} alt="" />
      </header>
      <ProductBrowser brand={slug} key={slug} />
    </>
  );
}
