import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem("vv-cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("vv-cart", JSON.stringify(items));
  }, [items]);

  // merge by slug|size|color
  const add = (product, qty = 1) => {
    setItems(prev => {
      const key = `${product.slug}|${product.size || ""}|${product.color || ""}`;
      const i = prev.findIndex(
        x => `${x.slug}|${x.size || ""}|${x.color || ""}` === key
      );
      if (i >= 0) {
        const copy = [...prev];
        copy[i] = { ...copy[i], qty: (copy[i].qty || 1) + qty };
        return copy;
      }
      return [...prev, { ...product, qty: Math.max(1, qty) }];
    });
  };

  const update = (product, qty) => {
    setItems(prev =>
      prev.map(x =>
        x.slug === product.slug &&
        (x.size || "") === (product.size || "") &&
        (x.color || "") === (product.color || "")
          ? { ...x, qty: Math.max(1, Math.min(99, Number(qty) || 1)) }
          : x
      )
    );
  };

  const remove = (product) => {
    setItems(prev =>
      prev.filter(
        x =>
          !(
            x.slug === product.slug &&
            (x.size || "") === (product.size || "") &&
            (x.color || "") === (product.color || "")
          )
      )
    );
  };

  const clear = () => setItems([]);

  const count = useMemo(() => items.reduce((n, it) => n + (it.qty || 1), 0), [items]);
  const subtotal = useMemo(
    () => items.reduce((s, it) => s + (Number(it.price) || 0) * (it.qty || 1), 0),
    [items]
  );

  return (
    <CartContext.Provider value={{ items, add, update, remove, clear, count, subtotal }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
