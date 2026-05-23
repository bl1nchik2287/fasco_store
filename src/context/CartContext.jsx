import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem("fasco_cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("fasco_cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product, selectedSize = "M") {
    setCart((items) => {
      const existing = items.find((item) => item.id === product.id && item.selectedSize === selectedSize);
      if (existing) {
        return items.map((item) =>
          item.id === product.id && item.selectedSize === selectedSize
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...items, { ...product, selectedSize, quantity: 1 }];
    });
  }

  function removeFromCart(id, selectedSize) {
    setCart((items) => items.filter((item) => !(item.id === id && item.selectedSize === selectedSize)));
  }

  function changeQuantity(id, selectedSize, value) {
    setCart((items) =>
      items.map((item) =>
        item.id === id && item.selectedSize === selectedSize
          ? { ...item, quantity: Math.max(1, item.quantity + value) }
          : item
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const count = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, changeQuantity, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
