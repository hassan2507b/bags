import { Link } from 'react-router-dom';
import useTitle from '../hooks/useTitle.js';

export default function NotFound() {
  useTitle('Page not found');
  return (
    <section className="container empty tall">
      <span className="eyebrow">404</span>
      <h1>We couldn’t find that page</h1>
      <p className="muted">The link may be old, or the page may have moved.</p>
      <Link to="/" className="btn btn-primary">Back to home</Link>
    </section>
  );
}
