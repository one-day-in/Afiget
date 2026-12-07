import type { CartItem } from '../types';
import type { Language } from '../translations';

export function formatVND(amount: number): string {
  return `${new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(amount)} ₫`;
}

export function formatPackageQuantity(quantity: number, language: Language): string {
  if (language === 'en') return `${quantity} ${quantity === 1 ? 'pack' : 'packs'}`;

  const lastTwo = quantity % 100;
  const lastDigit = quantity % 10;
  const noun = lastTwo >= 11 && lastTwo <= 14 ? 'упаковок'
    : lastDigit === 1 ? 'упаковка'
    : lastDigit >= 2 && lastDigit <= 4 ? 'упаковки' : 'упаковок';
  return `${quantity} ${noun}`;
}

export function lineTotal({ variant, quantity }: Pick<CartItem, 'variant' | 'quantity'>): number {
  return variant.price * quantity;
}

export function cartLineKey(productId: string, variantId: string): string {
  return JSON.stringify([productId, variantId]);
}
