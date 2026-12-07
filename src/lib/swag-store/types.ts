import type { ProductCategory } from './routes';

/** Response shapes of the Swag Store API. Prices are integer cents (2800 = $28.00). */

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  currency: string;
  category: string;
  images: string[];
  featured: boolean;
  tags: string[];
  createdAt: string;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface Stock {
  productId: string;
  stock: number;
  inStock: boolean;
  /** True for 1–5 items left. */
  lowStock: boolean;
}

export interface Category {
  slug: ProductCategory;
  name: string;
  productCount: number;
}

export interface Promotion {
  id: string;
  title: string;
  description: string;
  discountPercent: number;
  code: string;
  validFrom: string;
  validUntil: string;
  active: boolean;
}

export interface CartItem {
  productId: string;
  quantity: number;
  addedAt: string;
  product: Product;
  /** price × quantity, in cents. */
  lineTotal: number;
}

export interface Cart {
  token: string;
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  currency: string;
  createdAt: string;
  updatedAt: string;
}
