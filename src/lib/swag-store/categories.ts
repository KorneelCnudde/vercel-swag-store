import { cacheLife, cacheTag } from 'next/cache';
import { CacheProfile, CacheTag } from './cache';
import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Category } from './types';

/** Every category, for the search filter. Cached: categories hardly ever change. */
export const getCategories = async (): Promise<Category[]> => {
  'use cache';
  cacheLife(CacheProfile.Categories);
  cacheTag(CacheTag.Categories);

  return (await swagFetch<Category[]>(swagRoutes.categories())) ?? [];
};
