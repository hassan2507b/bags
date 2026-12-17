import useTitle from '../hooks/useTitle.js';
import ProductBrowser from '../components/ProductBrowser.jsx';

export default function Shop() {
  useTitle('Shop all');
  return (
    <>
      <header className="page-head">
        <span className="eyebrow">Nextag</span>
        <h1>Shop all</h1>
        <p>Bags and wallets from five iconic houses.</p>
      </header>
      <ProductBrowser />
    </>
  );
}
