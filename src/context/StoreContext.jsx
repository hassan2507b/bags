import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import usePersisted from '../hooks/usePersisted.js';
import { productById } from '../data/catalog.js';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

export const FREE_SHIPPING_FROM = 1000;
export const SHIPPING_FEE = 25;
export const PROMO_CODE = 'CARD5';
export const PROMO_RATE = 0.05;

export function StoreProvider({ children }) {
  const [rawCart, setCart] = usePersisted('nextag.cart', []);
  const [rawWish, setWish] = usePersisted('nextag.wishlist', []);

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [quickView, setQuickView] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimer = useRef();

  // Drop anything that is no longer in the catalog (old saved carts etc.)
  const cart = useMemo(
    () => rawCart.filter((i) => productById[i.id] && i.qty > 0),
    [rawCart]
  );
  const wishlist = useMemo(() => rawWish.filter((id) => productById[id]), [rawWish]);

  const notify = useCallback((message) => {
    clearTimeout(toastTimer.current);
    setToast({ message, key: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);

  const addToCart = useCallback(
    (id, qty = 1, { open = false } = {}) => {
      setCart((c) => {
        const found = c.find((i) => i.id === id);
        return found
          ? c.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + qty, 10) } : i))
          : [...c, { id, qty }];
      });
      notify(`Added “${productById[id].name}” to your bag`);
      if (open) setCartOpen(true);
    },
    [setCart, notify]
  );

  const setQty = useCallback(
    (id, qty) =>
      setCart((c) =>
        qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, 10) } : i))
      ),
    [setCart]
  );
  const removeFromCart = useCallback((id) => setCart((c) => c.filter((i) => i.id !== id)), [setCart]);
  const clearCart = useCallback(() => setCart([]), [setCart]);

  const toggleWish = useCallback(
    (id) => {
      setWish((w) => {
        const has = w.includes(id);
        notify(has ? 'Removed from wishlist' : 'Saved to wishlist');
        return has ? w.filter((x) => x !== id) : [...w, id];
      });
    },
    [setWish, notify]
  );

  const lines = useMemo(() => cart.map((i) => ({ ...i, product: productById[i.id] })), [cart]);
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0);

  // lock page scroll while an overlay is open + close on Escape
  const overlayOpen = cartOpen || searchOpen || !!quickView;
  useEffect(() => {
    document.body.style.overflow = overlayOpen ? 'hidden' : '';
    if (!overlayOpen) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      setCartOpen(false);
      setSearchOpen(false);
      setQuickView(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [overlayOpen]);

  const value = {
    lines, count, subtotal,
    addToCart, setQty, removeFromCart, clearCart,
    wishlist, toggleWish,
    cartOpen, setCartOpen,
    searchOpen, setSearchOpen,
    quickView, setQuickView,
    toast, notify,
  };
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}
