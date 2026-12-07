/** Every Swag Store API endpoint in one place. Paths are relative to `SWAG_API_URL`. */

export type ProductCategory =
  | 'bottles'
  | 'cups'
  | 'mugs'
  | 'desk'
  | 'stationery'
  | 'accessories'
  | 'bags'
  | 'hats'
  | 't-shirts'
  | 'hoodies'
  | 'socks'
  | 'tech'
  | 'books';

export interface ProductQuery {
  page?: number;
  /** 1–100, the API defaults to 20. */
  limit?: number;
  category?: ProductCategory;
  /** Matches name, description or tags. */
  search?: string;
  featured?: boolean;
}

const withQuery = (path: string, query: Record<string, string | number | boolean | undefined> = {}) => {
  const params = new URLSearchParams(
    Object.entries(query)
      .filter(([, value]) => value !== undefined && value !== '')
      .map(([key, value]) => [key, String(value)]),
  ).toString();
  return params ? `${path}?${params}` : path;
};

const segment = (value: string) => encodeURIComponent(value);

export const swagRoutes = {
  products: (query?: ProductQuery) => withQuery('/products', { ...query }),
  /** By product id (`tshirt_001`) or slug (`black-crewneck-t-shirt`). */
  product: (idOrSlug: string) => `/products/${segment(idOrSlug)}`,
  productStock: (idOrSlug: string) => `/products/${segment(idOrSlug)}/stock`,
  categories: () => '/categories',
  promotions: () => '/promotions',
  /** GET the cart, POST `{ productId, quantity }` to add an item. Needs the `x-cart-token` header. */
  cart: () => '/cart',
  /** POST: returns the new cart's token in the `x-cart-token` response header. */
  cartCreate: () => '/cart/create',
  /** PATCH `{ quantity }` or DELETE one item, by product id. */
  cartItem: (productId: string) => `/cart/${segment(productId)}`,
  storeConfig: () => '/store/config',
} as const;
