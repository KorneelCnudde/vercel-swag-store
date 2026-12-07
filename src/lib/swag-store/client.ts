import 'server-only';
import type { Pagination } from './types';

interface SwagFetchOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  /** Sent as JSON. */
  body?: unknown;
  /** Identifies the cart for the cart endpoints. */
  cartToken?: string;
}

export type SwagResult<T> =
  | { ok: true; data: T; pagination?: Pagination; headers: Headers }
  | { ok: false; status: number; code: string; message: string };

type ApiBody<T> =
  | { success: true; data: T; meta?: { pagination?: Pagination } }
  | { success: false; error: { code: string; message: string } };

/**
 * The one function that talks to the Swag Store API. Adds the deployment protection bypass header (so the token stays
 * on the server) and the cart token, and turns every outcome into a `SwagResult` instead of throwing, so callers decide
 * what to render on an error.
 */
export const swagFetch = async <T>(
  path: string,
  { method = 'GET', body, cartToken }: SwagFetchOptions = {},
): Promise<SwagResult<T>> => {
  const headers: Record<string, string> = {
    'x-vercel-protection-bypass': process.env.SWAG_API_BYPASS_TOKEN ?? '',
  };
  if (cartToken) headers['x-cart-token'] = cartToken;
  if (body !== undefined) headers['content-type'] = 'application/json';

  try {
    const response = await fetch(`${process.env.SWAG_API_URL}${path}`, {
      method,
      headers,
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const json = (await response.json()) as ApiBody<T>;
    if (!json.success) return { ok: false, status: response.status, ...json.error };
    return { ok: true, data: json.data, pagination: json.meta?.pagination, headers: response.headers };
  } catch (error) {
    return { ok: false, status: 0, code: 'NETWORK_ERROR', message: String(error) };
  }
};
