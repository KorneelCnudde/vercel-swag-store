import { cacheLife, cacheTag } from 'next/cache';
import { cacheTags } from './cache';
import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Product } from './types';

/** Featured products for the homepage. Cached, so the grid is part of the prerendered page (see cache.ts). */
export const getFeaturedProducts = async (limit = 6) => {
  'use cache';
  cacheLife('catalog');
  cacheTag(cacheTags.products, cacheTags.featuredProducts);

  const result = await swagFetch<Product[]>(swagRoutes.products({ featured: true, limit }));
  return result.ok ? result.data : [];
};
