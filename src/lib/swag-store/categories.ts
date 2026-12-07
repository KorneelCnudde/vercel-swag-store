import { cacheLife, cacheTag } from 'next/cache';
import { CacheProfile, cacheTags } from './cache';
import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Category } from './types';

/** Every category, for the search filter. Cached: categories hardly ever change. */
export const getCategories = async () => {
  'use cache';
  cacheLife(CacheProfile.Categories);
  cacheTag(cacheTags.categories);

  const result = await swagFetch<Category[]>(swagRoutes.categories());
  return result.ok ? result.data : [];
};
