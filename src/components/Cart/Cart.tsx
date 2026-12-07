import { getCart } from '@/lib/swag-store/cart';
import { CartEmpty } from './CartEmpty';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';

/** The visitor's cart. Reads the cart cookie, so the page renders it inside <Suspense>. */
export const Cart = async () => {
  const cart = await getCart();

  if (!cart?.items.length) {
    return <CartEmpty />;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <ul className="divide-y divide-border border-y lg:col-span-8">
        {cart.items.map((item) => (
          <li key={item.productId}>
            <CartItemRow item={item} currency={cart.currency} />
          </li>
        ))}
      </ul>
      <CartSummary cart={cart} />
    </div>
  );
};
