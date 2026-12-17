import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import SearchOverlay from './components/SearchOverlay.jsx';
import QuickView from './components/QuickView.jsx';
import Toast from './components/Toast.jsx';
import Home from './pages/Home.jsx';

const Shop = lazy(() => import('./pages/Shop.jsx'));
const Brand = lazy(() => import('./pages/Brand.jsx'));
const Wishlist = lazy(() => import('./pages/Wishlist.jsx'));
const Checkout = lazy(() => import('./pages/Checkout.jsx'));
const Contact = lazy(() => import('./pages/Contact.jsx'));
const Feedback = lazy(() => import('./pages/Feedback.jsx'));
const About = lazy(() => import('./pages/About.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

const BrandRedirect = ({ to }) => <Navigate to={`/brand/${to}`} replace />;

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main id="main">
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/brand/:slug" element={<Brand />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/feedback" element={<Feedback />} />
            <Route path="/about" element={<About />} />

            {/* old URLs from the multi-page version keep working */}
            <Route path="/lv" element={<BrandRedirect to="lv" />} />
            <Route path="/prada" element={<BrandRedirect to="prada" />} />
            <Route path="/gucci" element={<BrandRedirect to="gucci" />} />
            <Route path="/chanel" element={<BrandRedirect to="chanel" />} />
            <Route path="/mk" element={<BrandRedirect to="mk" />} />
            <Route path="/feed" element={<Navigate to="/feedback" replace />} />
            <Route path="/login" element={<Navigate to="/about" replace />} />
            <Route path="/cart" element={<Navigate to="/checkout" replace />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <QuickView />
      <Toast />
    </>
  );
}
