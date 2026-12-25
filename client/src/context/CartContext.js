import { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState({});

  const change = (item, delta) =>
    setCart((old) => {
      const qty = (old[item.name]?.qty || 0) + delta;
      const next = { ...old };
      if (qty < 1) delete next[item.name];
      else next[item.name] = { ...item, qty };
      return next;
    });
  const clear = () => setCart({});

  return (
    <CartContext.Provider value={{ cart, change, clear }}>{children}</CartContext.Provider>
  );
}