import type { CartItem } from '../types';
import type { Language } from '../translations';
import { formatPackageQuantity, formatVND, lineTotal } from './format';

interface OrderMessageParams {
  items: CartItem[];
  language: Language;
  name: string;
  comment: string;
  totalPrice: number;
}

export function formatOrderMessage({ items, language, name, comment, totalPrice }: OrderMessageParams): string {
  const isRu = language === 'ru';
  const lines = [isRu ? '🥐 ЗАКАЗ — Afiget’' : '🥐 NEW ORDER — Afiget’', ''];

  if (name.trim()) lines.push(`${isRu ? 'Клиент' : 'Customer'}: ${name.trim()}`, '');
  lines.push(isRu ? 'Состав заказа:' : 'Order items:');
  items.forEach((item, index) => {
    const { product, variant, quantity } = item;
    lines.push(`${index + 1}. ${product.name[language]} — ${variant.label[language]}`);
    lines.push(`   ${formatPackageQuantity(quantity, language)} × ${formatVND(variant.price)} = ${formatVND(lineTotal(item))}`);
  });
  lines.push('', `${isRu ? 'Итого' : 'Total'}: ${formatVND(totalPrice)}`);
  if (comment.trim()) lines.push('', `${isRu ? 'Комментарий' : 'Comment'}: ${comment.trim()}`);

  return lines.join('\n');
}
