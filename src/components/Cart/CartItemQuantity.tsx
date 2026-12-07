'use client';

import { useActionState } from 'react';
import { updateCartItem } from '@/actions/cart';
import { stepButton } from '@/components/ProductPurchase/QuantitySelector';

interface CartItemQuantityProps {
  productId: string;
  productName: string;
  quantity: number;
}

/**
 * One form, three submit buttons: each sends its own `quantity` (−1, +1, or 0 to remove) to the `updateCartItem`
 * Server Action. Works before hydration too; the stock limit is checked on the server.
 */
export const CartItemQuantity = ({ productId, productName, quantity }: CartItemQuantityProps) => {
  const [state, formAction, pending] = useActionState(updateCartItem, null);

  return (
    <form action={formAction} aria-busy={pending}>
      <input type="hidden" name="productId" value={productId} />
      <div className="flex items-center gap-4">
        <div className="inline-flex items-center rounded-lg border border-input">
          <button
            type="submit"
            name="quantity"
            value={quantity - 1}
            aria-label={`Decrease quantity of ${productName}`}
            className={stepButton}
            disabled={pending || quantity <= 1}
          >
            −
          </button>
          <span className="w-10 text-center font-semibold">
            <span className="sr-only">Quantity: </span>
            {quantity}
          </span>
          <button
            type="submit"
            name="quantity"
            value={quantity + 1}
            aria-label={`Increase quantity of ${productName}`}
            className={stepButton}
            disabled={pending}
          >
            +
          </button>
        </div>
        <button
          type="submit"
          name="quantity"
          value={0}
          aria-label={`Remove ${productName}`}
          className="min-h-11 text-sm underline underline-offset-4 transition-colors hover:text-primary disabled:opacity-40"
          disabled={pending}
        >
          Remove
        </button>
      </div>
      <p role="status" className="mt-2 text-sm font-semibold text-error">
        {state && !state.ok && state.message}
      </p>
    </form>
  );
};
