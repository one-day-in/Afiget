import { useState } from 'react';
import type { Product } from '../types';
import { MAX_PACKAGE_QUANTITY, useCart } from '../context/CartContext';
import { lineTotal } from '../utils/format';

export function useProductSelection(product: Product) {
  const { addToCart, items } = useCart();
  const [variantId, selectVariant] = useState(product.variants[0].id);
  const [quantity, setQuantity] = useState(1);
  const variant = product.variants.find(({ id }) => id === variantId) ?? product.variants[0];
  const inCart = items.find((item) => item.product.id === product.id && item.variant.id === variant.id)?.quantity ?? 0;
  const canAdd = product.status !== 'unavailable' && quantity + inCart <= MAX_PACKAGE_QUANTITY;

  return {
    variant,
    selectVariant,
    quantity,
    canDecrease: quantity > 1,
    canIncrease: quantity + inCart < MAX_PACKAGE_QUANTITY,
    canAdd,
    decrease: () => setQuantity((current) => Math.max(1, current - 1)),
    increase: () => setQuantity((current) => current + inCart < MAX_PACKAGE_QUANTITY ? current + 1 : current),
    currentPrice: lineTotal({ variant, quantity }),
    addSelectedToCart: () => {
      if (canAdd) addToCart(product.id, variant.id, quantity);
    },
  };
}
