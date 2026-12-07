import type { Category, Product } from '../types';

export const categories: Category[] = [
  { id: 'cakes', name: { ru: 'Торты', en: 'Cakes' }, sortOrder: 1 },
  { id: 'desserts', name: { ru: 'Десерты', en: 'Desserts' }, sortOrder: 2 },
  { id: 'dairy', name: { ru: 'Молочные продукты', en: 'Dairy' }, sortOrder: 3 },
];

// Edit this list to update the public menu. Images live in public/products/.
// Variant prices are integer VND per package.
export const products: Product[] = [
    // Cakes
    {
      id: 'napoleon-classic',
      categoryId: 'cakes',
      name: {
        ru: 'Наполеон классический',
        en: 'Classic Napoleon Cake',
      },
      description: {
        ru: 'Тончайшие хрустящие коржи из слоеного теста с нежным заварным кремом пломбир на натуральном сливочном масле.',
        en: 'Delicate flaky pastry layers filled with rich vanilla diplomat cream made with real butter.',
      },
      image: 'napoleon-box.webp',
      badge: 'Bestseller',
      variants: [
        { id: 'box-600-g', label: { ru: 'Коробка 600 г', en: '600 g box' }, price: 320000 },
      ],
      status: 'available',
      preparationTime: {
        ru: 'Под заказ · 24 часа',
        en: 'Pre-order · 24 hours',
      },
      sortOrder: 1,
    },

    // Desserts
    {
      id: 'chocolate-brownie',
      categoryId: 'desserts',
      name: {
        ru: 'Шоколадный торт-брауни „Ещё один кусь“',
        en: 'Chocolate Brownie Cake “One More Bite”',
      },
      description: {
        ru: 'Насыщенный шоколадный брауни, приготовленный из шоколада с фермы неподалёку от реки Меконг. Сверху посыпан нежными миндальными лепестками.',
        en: 'Rich chocolate brownie made with chocolate sourced from a farm near the Mekong River, topped with delicate sliced almonds.',
      },
      image: 'brownie-box.webp',
      badge: 'Bestseller',
      variants: [
        { id: 'box-600-g', label: { ru: 'Коробка 600 г', en: '600 g box' }, price: 350000 },
      ],
      status: 'available',
      sortOrder: 4,
    },

    {
      id: 'mini-cheesecakes',
      categoryId: 'desserts',
      name: { ru: 'Мини-чизкейки', en: 'Mini Cheesecakes' },
      description: {
        ru: 'Индивидуальные чизкейки в чашечках, по шесть штук в коробке.',
        en: 'Individual cheesecakes in cups, sold in boxes of six.',
      },
      image: 'mini-cheesecakes.webp',
      variants: [
        { id: 'box-6', label: { ru: 'Коробка 6 шт.', en: 'Box of 6' }, price: 180000 },
      ],
      status: 'available',
      sortOrder: 5,
    },

    // Dairy
    {
      id: 'kefir',
      categoryId: 'dairy',
      name: { ru: 'Кефир', en: 'Kefir' },
      description: {
        ru: 'Кефир в фасовке 500 мл или набором из трёх упаковок.',
        en: 'Kefir in a 500 ml pack or a set of three.',
      },
      variants: [
        { id: '500-ml', label: { ru: '500 мл', en: '500 ml' }, price: 40000 },
        { id: '3x500-ml', label: { ru: '3 × 500 мл', en: '3 × 500 ml' }, price: 110000 },
      ],
      status: 'available',
      sortOrder: 6,
    },
    {
      id: 'homemade-tvorog',
      categoryId: 'dairy',
      name: {
        ru: 'Домашний творог',
        en: "Homemade Farmer's Cheese",
      },
      description: {
        ru: 'Натуральный домашний творог из коровьего молока. Нежный кисломолочный вкус, без лишних добавок. Готовим небольшими партиями.',
        en: "Homemade farmer's cheese made from cow's milk. Delicate, mildly tangy flavor, with no unnecessary additives. Prepared in small batches.",
      },
      ingredients: {
        ru: 'Коровье молоко, йогурт',
        en: "Cow's milk, yogurt",
      },
      image: 'tvorog.webp',
      variants: [
        { id: '500-g', label: { ru: '500 г', en: '500 g' }, price: 200000 },
        { id: '1-kg', label: { ru: '1 кг', en: '1 kg' }, price: 350000 },
      ],
      status: 'available',
      sortOrder: 7,
    },
];
