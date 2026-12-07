import React, { createContext, useContext, useEffect, useState } from 'react';
import type { CartItem } from '../types';
import { products } from '../data/products';
import { cartLineKey, lineTotal } from '../utils/format';

interface CartContextType {
  items: CartItem[];
  addToCart: (productId: string, variantId: string, quantity: number) => void;
  updateQuantity: (productId: string, variantId: string, quantity: number) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  clearCart: () => void;
  totalCount: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'afiget_cart_items_v2';
export const MAX_PACKAGE_QUANTITY = 100_000;
const productById = new Map(products.map((product) => [product.id, product]));

function validQuantity(quantity: unknown): quantity is number {
  return typeof quantity === 'number' && Number.isSafeInteger(quantity)
    && quantity > 0 && quantity <= MAX_PACKAGE_QUANTITY;
}

function resolveItem(productId: string, variantId: string, quantity: number): CartItem | undefined {
  const product = productById.get(productId);
  const variant = product?.variants.find(({ id }) => id === variantId);
  if (product && product.status !== 'unavailable' && variant && validQuantity(quantity)) {
    return { product, variant, quantity };
  }
}

function restoreItems(): CartItem[] {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
    if (!Array.isArray(parsed)) return [];

    const restored = new Map<string, CartItem>();
    for (const entry of parsed) {
      const { productId, variantId, quantity } = entry ?? {};
      if (typeof productId !== 'string' || typeof variantId !== 'string' || !validQuantity(quantity)) continue;
      const key = cartLineKey(productId, variantId);
      if (restored.has(key)) continue;
      const item = resolveItem(productId, variantId, quantity);
      if (item) restored.set(key, item);
    }
    return [...restored.values()];
  } catch {
    return [];
  }
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState(restoreItems);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(
        items.map(({ product, variant, quantity }) => ({ productId: product.id, variantId: variant.id, quantity }))
      ));
    } catch (error) {
      console.error('Failed to save cart to localStorage', error);
    }
  }, [items]);

  const addToCart = (productId: string, variantId: string, quantity: number) => {
    const item = resolveItem(productId, variantId, quantity);
    if (!item) return;

    setItems((previous) => {
      const existing = previous.find((row) => row.product.id === productId && row.variant.id === variantId);
      if (!existing) return [...previous, item];

      const combined = existing.quantity + quantity;
      if (!validQuantity(combined)) return previous;
      return previous.map((row) => row === existing ? { ...item, quantity: combined } : row);
    });
  };

  const updateQuantity = (productId: string, variantId: string, quantity: number) => {
    const item = resolveItem(productId, variantId, quantity);
    if (!item) return;

    setItems((previous) => previous.map((row) =>
      row.product.id === productId && row.variant.id === variantId ? item : row
    ));
  };

  const removeFromCart = (productId: string, variantId: string) => {
    setItems((previous) => previous.filter((row) => row.product.id !== productId || row.variant.id !== variantId));
  };

  return (
    <CartContext.Provider value={{
      items,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart: () => setItems([]),
      totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
      totalPrice: items.reduce((sum, item) => sum + lineTotal(item), 0),
      isCartOpen,
      setIsCartOpen,
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
