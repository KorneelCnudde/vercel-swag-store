import { cacheLife, cacheTag } from 'next/cache';
import { cacheTags } from './cache';
import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Product, Stock } from './types';

/** The API's maximum page size; the catalogue (28 products) fits in one page. */
const MAX_LIMIT = 100;

/** Featured products for the homepage. Cached, so the grid is part of the prerendered page (see cache.ts). */
export const getFeaturedProducts = async (limit = 6) => {
  'use cache';
  cacheLife('catalog');
  cacheTag(cacheTags.products, cacheTags.featuredProducts);

  const result = await swagFetch<Product[]>(swagRoutes.products({ featured: true, limit }));
  return result.ok ? result.data : [];
};

/** Every product slug, so each product page is prerendered at build time. */
export const getAllProductSlugs = async () => {
  'use cache';
  cacheLife('catalog');
  cacheTag(cacheTags.products);

  const result = await swagFetch<Product[]>(swagRoutes.products({ limit: MAX_LIMIT }));
  return result.ok ? result.data.map((product) => product.slug) : [];
};

/** One product's name, price, description and images, or `null` if it doesn't exist. Cached per slug. */
export const getProduct = async (slug: string) => {
  'use cache';
  cacheLife('product');
  cacheTag(cacheTags.products, cacheTags.product(slug));

  const result = await swagFetch<Product>(swagRoutes.product(slug));
  return result.ok ? result.data : null;
};

/** Live stock, or `null` if unavailable. Never cached: it can change on every request. */
export const getProductStock = async (idOrSlug: string) => {
  const result = await swagFetch<Stock>(swagRoutes.productStock(idOrSlug));
  return result.ok ? result.data : null;
};
