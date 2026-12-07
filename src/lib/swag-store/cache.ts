import type { NextConfig } from 'next';

/**
 * Caching for Swag Store API data, in one place.
 *
 * Cached (`'use cache'` + a profile below): catalogue data that changes rarely.
 * Never cached: stock (changes per request), promotions (random per request) and the cart (per visitor).
 */

const MINUTE = 60;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Profile names: `cacheLife(CacheProfile.Catalog)` instead of a string that can silently drift from the config. */
export const CacheProfile = {
  Catalog: 'catalog',
  Product: 'product',
  Categories: 'categories',
} as const;

/**
 * Registered in next.config.ts, so `cacheLife()` only accepts these profiles. Per profile:
 * - stale: how long the browser reuses it without asking the server
 * - revalidate: after this, the next request gets the cached version and refreshes it in the background
 * - expire: after this without requests, the next request waits for fresh data
 */
export const cacheProfiles = {
  /** Product lists (featured, search results): new products or price changes show up within the hour. */
  [CacheProfile.Catalog]: { stale: 5 * MINUTE, revalidate: HOUR, expire: DAY },
  /** A single product's name, price, description and images. Stock is fetched separately, uncached. */
  [CacheProfile.Product]: { stale: 5 * MINUTE, revalidate: HOUR, expire: DAY },
  /** Categories hardly ever change. */
  [CacheProfile.Categories]: { stale: HOUR, revalidate: DAY, expire: 7 * DAY },
} satisfies NextConfig['cacheLife'];

/** Tags for `cacheTag()`, so `revalidateTag()` can refresh exactly the data that changed. */
export const cacheTags = {
  /** Every product list (featured, search): refresh them all at once, e.g. after a price change. */
  products: 'products',
  /** Only the homepage's featured grid. */
  featuredProducts: 'featured-products',
  /** One product, by slug. */
  product: (slug: string) => `product:${slug}`,
  categories: 'categories',
} as const;
