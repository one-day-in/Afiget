export type ProductStatus = 'available' | 'preorder' | 'unavailable';

export type ProductBadge = 'Bestseller' | 'New' | 'Natural' | 'Classic' | 'Seasonal';

export interface PackageVariant {
  id: string;
  label: { ru: string; en: string };
  price: number; // VND per package
}

export interface Product {
  id: string;
  categoryId: string;
  name: {
    ru: string;
    en: string;
  };
  description: {
    ru: string;
    en: string;
  };
  ingredients?: {
    ru: string;
    en: string;
  };
  image?: string; // File name inside public/products/; omitted for the branded placeholder
  badge?: ProductBadge;
  variants: [PackageVariant, ...PackageVariant[]];
  status: ProductStatus;
  preparationTime?: {
    ru: string;
    en: string;
  };
  sortOrder: number;
}

export interface Category {
  id: string;
  name: {
    ru: string;
    en: string;
  };
  sortOrder: number;
}

export interface CartItem {
  product: Product;
  variant: PackageVariant;
  quantity: number;
}
