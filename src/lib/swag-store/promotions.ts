import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Promotion } from './types';

/** A randomly picked active promotion, or `null`. It differs per request, so it is never cached. */
export const getActivePromotion = async () => {
  const result = await swagFetch<Promotion>(swagRoutes.promotions());
  return result.ok && result.data.active ? result.data : null;
};
