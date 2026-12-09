import 'server-only';

interface SwagFetchOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  /** Sent as JSON. */
  body?: unknown;
  /** Identifies the cart for the cart endpoints. */
  cartToken?: string;
}

type ApiBody<T> = { success: true; data: T } | { success: false; error: { code: string; message: string } };

/**
 * The one function that talks to the Swag Store API. Adds the deployment protection bypass header (so the token stays
 * on the server) and the cart token. Returns the response's `data`, or `null` on any error instead of throwing, so
 * callers decide what to render without one.
 */
export const swagFetch = async <T>(
  path: string,
  { method = 'GET', body, cartToken }: SwagFetchOptions = {},
): Promise<T | null> => {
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
    return json.success ? json.data : null;
  } catch {
    return null;
  }
};
