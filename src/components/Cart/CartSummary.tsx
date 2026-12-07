import { formatPrice } from '@/lib/formatPrice';
import type { Cart } from '@/lib/swag-store/types';

export const CartSummary = ({ cart }: { cart: Pick<Cart, 'totalItems' | 'subtotal' | 'currency'> }) => (
  <section aria-labelledby="summary-heading" className="rounded-lg bg-card p-6 lg:col-span-4">
    <h2 id="summary-heading" className="text-lg font-semibold text-tertiary">
      Summary
    </h2>
    <dl className="mt-4 flex justify-between gap-4">
      <dt>
        Subtotal ({cart.totalItems} {cart.totalItems === 1 ? 'item' : 'items'})
      </dt>
      <dd className="font-semibold text-tertiary">{formatPrice(cart.subtotal, cart.currency)}</dd>
    </dl>
  </section>
);
