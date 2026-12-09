import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Promotion } from './types';

/** A randomly picked active promotion, or `null`. It differs per request, so it is never cached. */
export const getActivePromotion = async () => {
  const promotion = await swagFetch<Promotion>(swagRoutes.promotions());
  return promotion?.active ? promotion : null;
};
