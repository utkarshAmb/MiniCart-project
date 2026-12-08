import { useEffect, useState } from 'react';

const CART_KEY = 'ministore.cart';

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useCart() {
  const [cart, setCart] = useState(loadCart); // [{ id, quantity }]

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      /* storage unavailable (e.g. private mode) — cart stays in memory */
    }
  }, [cart]);

  const addToCart = (id) =>
    setCart((c) =>
      c.some((i) => i.id === id)
        ? c.map((i) => (i.id === id ? { ...i, quantity: i.quantity + 1 } : i))
        : [...c, { id, quantity: 1 }]
    );

  const changeQty = (id, delta) =>
    setCart((c) =>
      c
        .map((i) => (i.id === id ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );

  const removeFromCart = (id) => setCart((c) => c.filter((i) => i.id !== id));

  const itemCount = cart.reduce((n, i) => n + i.quantity, 0);

  return { cart, addToCart, changeQty, removeFromCart, itemCount };
}
