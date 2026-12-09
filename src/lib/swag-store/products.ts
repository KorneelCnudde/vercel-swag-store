import { cacheLife, cacheTag } from 'next/cache';
import { CacheProfile, CacheTag } from './cache';
import { swagFetch } from './client';
import { type ProductCategory, swagRoutes } from './routes';
import type { Product, Stock } from './types';

/** The API's maximum page size; the catalogue (28 products) fits in one page. */
const MAX_LIMIT = 100;

/** The brief: at most 5 search results. */
export const SEARCH_LIMIT = 5;

/** Featured products for the homepage. Cached, so the grid is part of the prerendered page (see cache.ts). */
export const getFeaturedProducts = async (limit = 6) => {
  'use cache';
  cacheLife(CacheProfile.Catalog);
  cacheTag(CacheTag.Products, CacheTag.FeaturedProducts);

  return (await swagFetch<Product[]>(swagRoutes.products({ featured: true, limit }))) ?? [];
};

/** Every product slug, so each product page is prerendered at build time. */
export const getAllProductSlugs = async () => {
  'use cache';
  cacheLife(CacheProfile.Catalog);
  cacheTag(CacheTag.Products);

  const products = await swagFetch<Product[]>(swagRoutes.products({ limit: MAX_LIMIT }));
  return products?.map((product) => product.slug) ?? [];
};

/**
 * Up to 5 products matching `query` (name, description, tags) and/or `category`. Without either: the first 5 products,
 * shown before a search. Cached per argument combination, like every catalogue list.
 */
export const searchProducts = async ({ query, category }: { query?: string; category?: ProductCategory }) => {
  'use cache';
  cacheLife(CacheProfile.Catalog);
  cacheTag(CacheTag.Products);

  return (await swagFetch<Product[]>(swagRoutes.products({ search: query, category, limit: SEARCH_LIMIT }))) ?? [];
};

/** One product's name, price, description and images, or `null` if it doesn't exist. Cached per slug. */
export const getProduct = async (slug: string) => {
  'use cache';
  cacheLife(CacheProfile.Product);
  cacheTag(CacheTag.Products, CacheTag.Product(slug));

  return swagFetch<Product>(swagRoutes.product(slug));
};

/** Live stock, or `null` if unavailable. Never cached: it can change on every request. */
export const getProductStock = (idOrSlug: string) => swagFetch<Stock>(swagRoutes.productStock(idOrSlug));
