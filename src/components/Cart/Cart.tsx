import { getCart } from '@/lib/swag-store/cart';
import { CartContents } from './CartContents';
import { CartEmpty } from './CartEmpty';

/** The visitor's cart. Reads the cart cookie, so the page renders it inside <Suspense>. */
export const Cart = async () => {
  const cart = await getCart();

  if (!cart?.items.length) {
    return <CartEmpty />;
  }

  return <CartContents cart={cart} />;
};
