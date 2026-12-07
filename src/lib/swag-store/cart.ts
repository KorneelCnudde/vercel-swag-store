import 'server-only';
import { cookies } from 'next/headers';
import { swagFetch } from './client';
import { swagRoutes } from './routes';
import type { Cart } from './types';

const CART_COOKIE = 'cart-token';

/** The visitor's cart token, from a session cookie. */
export const getCartToken = async () => (await cookies()).get(CART_COOKIE)?.value;

/**
 * No `maxAge`/`expires` → a session cookie: the cart lasts for the browser session, as the brief asks.
 * `httpOnly`: client JS never sees the token.
 */
const setCartToken = async (token: string) => {
  (await cookies()).set(CART_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  });
};

/** The visitor's cart, or `null` without a cart (or when it expired at the API). Never cached: it's per visitor. */
export const getCart = async () => {
  const token = await getCartToken();
  if (!token) return null;

  const result = await swagFetch<Cart>(swagRoutes.cart(), { cartToken: token });
  return result.ok ? result.data : null;
};

/** Creates an empty cart at the API. */
const createCart = async () => {
  const result = await swagFetch<Cart>(swagRoutes.cartCreate(), { method: 'POST' });
  return result.ok ? result.data : null;
};

/**
 * The visitor's cart; without one (or when it expired at the API) creates a new one and stores its token.
 * Only from a Server Action: Server Components may read cookies but not set them. Rendering uses `getCart()`, so
 * a visit alone never creates an empty cart.
 */
export const getOrCreateCart = async () => {
  const cart = await getCart();
  if (cart) return cart;

  const newCart = await createCart();
  if (newCart) await setCartToken(newCart.token);
  return newCart;
};
