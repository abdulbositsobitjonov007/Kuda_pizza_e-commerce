import React, { createContext, useContext, useEffect, useState } from 'react'
import useGet from '../hooks/useGet';
import { AuthContext } from './AuthContext';

// eslint-disable-next-line react-refresh/only-export-components
export const CartContext = createContext();

function ChangeCart({ children }) {

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : []
  });

  const [searchQuery, setSearchQuery] = useState("");
  const { data: products } = useGet("products");
  const { user, openAuthModal } = useContext(AuthContext);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart))
  }, [cart])

  function addToCart(el) {
    if (!user) {
      openAuthModal('login');
      return;
    }

    const item = typeof el === 'object' && el !== null
      ? el
      : products.find((p) => p.id === el);
    if (!item) return;

    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) => p.id === item.id ? { ...p, qty: p.qty + 1 } : p);
      }
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function increase(id) {
    if (!user) {
      openAuthModal('login');
      return;
    }

    setCart((prev) => {
      return prev.map((el) => el.id === id ? { ...el, qty: el.qty + 1 } : el);
    });
  }

  function decrease(id) {
    if (!user) {
      openAuthModal('login');
      return;
    }

    setCart((prev) => {
      return prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0);
    });
  }
  

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, increase, decrease, products, searchQuery, setSearchQuery }}>
      {children}
    </CartContext.Provider>
  )
}

export default ChangeCart;