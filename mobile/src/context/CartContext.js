import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { calculateUnitPrice, round2 } from '../utils/pricing';

const CartContext = createContext(null);

let uidCounter = 0;
function nextUid() {
  uidCounter += 1;
  return `cart_${Date.now()}_${uidCounter}`;
}

export function CartProvider({ children }) {
  const [lines, setLines] = useState([]);

  const addLine = useCallback((menuItem, customization, qty = 1) => {
    const unitPrice = calculateUnitPrice(menuItem, customization);
    setLines((prev) => [
      ...prev,
      {
        uid: nextUid(),
        menuItemId: menuItem.id,
        name: menuItem.name,
        imageEmoji: menuItem.imageEmoji,
        customization,
        qty,
        unitPrice,
        lineTotal: round2(unitPrice * qty),
      },
    ]);
  }, []);

  const removeLine = useCallback((uid) => {
    setLines((prev) => prev.filter((l) => l.uid !== uid));
  }, []);

  const clearCart = useCallback(() => setLines([]), []);

  const subtotal = useMemo(() => round2(lines.reduce((sum, l) => sum + l.lineTotal, 0)), [lines]);
  const count = useMemo(() => lines.reduce((sum, l) => sum + l.qty, 0), [lines]);

  return (
    <CartContext.Provider value={{ lines, addLine, removeLine, clearCart, subtotal, count }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within a CartProvider');
  return ctx;
}
