'use server';

import { refresh } from 'next/cache';
import { getCart, getOrCreateCart } from '@/lib/swag-store/cart';
import { swagFetch } from '@/lib/swag-store/client';
import { getProductStock } from '@/lib/swag-store/products';
import { swagRoutes } from '@/lib/swag-store/routes';
import type { Cart } from '@/lib/swag-store/types';
import type { CartActionState } from './cartActionState';

const failed = (message: string): CartActionState => ({ ok: false, message });

/** Form values are strings from the client: only accept a whole number ≥ `min`. */
const parseQuantity = (value: FormDataEntryValue | null, min: number) => {
  const quantity = Number(value);
  return Number.isInteger(quantity) && quantity >= min ? quantity : null;
};

/** The API accepts any quantity, so the stock limit is enforced here, on the server. */
const checkStock = async (productId: string, quantity: number) => {
  const stock = await getProductStock(productId);
  if (!stock) return 'Stock unavailable, try again.';
  if (!stock.inStock) return 'This product is out of stock.';
  if (quantity > stock.stock) return `Only ${stock.stock} in stock.`;
  return null;
};

/** Product page: adds `quantity` of `productId`, creating the cart (and its session cookie) when needed. */
export const addToCart = async (_previous: CartActionState, formData: FormData): Promise<CartActionState> => {
  const productId = String(formData.get('productId') ?? '');
  const quantity = parseQuantity(formData.get('quantity'), 1);
  if (!productId || !quantity) return failed('Choose a valid quantity.');

  const cart = await getOrCreateCart();
  if (!cart) return failed('Could not create a cart, try again.');

  const inCart = cart.items.find((item) => item.productId === productId)?.quantity ?? 0;
  const stockError = await checkStock(productId, inCart + quantity);
  if (stockError) return failed(inCart ? `${stockError} You already have ${inCart} in your cart.` : stockError);

  const result = await swagFetch<Cart>(swagRoutes.cart(), {
    method: 'POST',
    body: { productId, quantity },
    cartToken: cart.token,
  });
  if (!result.ok) return failed('Could not add to cart, try again.');

  // Re-renders the dynamic parts of the page (the header badge) with the new cart.
  refresh();
  return { ok: true, message: `Added ${quantity} to your cart.` };
};

/** Cart page: sets an item's quantity; 0 removes it. */
export const updateCartItem = async (_previous: CartActionState, formData: FormData): Promise<CartActionState> => {
  const productId = String(formData.get('productId') ?? '');
  const quantity = parseQuantity(formData.get('quantity'), 0);
  if (!productId || quantity === null) return failed('Choose a valid quantity.');

  const cart = await getCart();
  const item = cart?.items.find((cartItem) => cartItem.productId === productId);
  if (!cart || !item) return failed('This item is no longer in your cart.');

  // Only an increase can exceed the stock; lowering or removing always works.
  if (quantity > item.quantity) {
    const stockError = await checkStock(productId, quantity);
    if (stockError) return failed(stockError);
  }

  const result =
    quantity === 0
      ? await swagFetch<Cart>(swagRoutes.cartItem(productId), { method: 'DELETE', cartToken: cart.token })
      : await swagFetch<Cart>(swagRoutes.cartItem(productId), {
          method: 'PATCH',
          body: { quantity },
          cartToken: cart.token,
        });
  if (!result.ok) return failed('Could not update your cart, try again.');

  refresh();
  return { ok: true, message: quantity === 0 ? 'Item removed.' : 'Quantity updated.' };
};
