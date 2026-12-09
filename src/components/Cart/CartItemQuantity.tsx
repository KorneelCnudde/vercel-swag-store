'use client';

import { useActionState } from 'react';
import { updateCartItem } from '@/actions/cart';
import { stepButton } from '@/components/ProductPurchase/QuantitySelector';
import type { QuantityChange } from './CartContents';

interface CartItemQuantityProps {
  productId: string;
  productName: string;
  quantity: number;
  onQuantityChange: (change: QuantityChange) => void;
}

/**
 * One form, three submit buttons: each sends its own `quantity` (−1, +1, or 0 to remove). The change shows right away
 * (optimistic), then the `updateCartItem` Server Action saves it; the stock limit is checked on the server. Clicks
 * while an update runs are queued, so the buttons stay enabled.
 */
export const CartItemQuantity = ({ productId, productName, quantity, onQuantityChange }: CartItemQuantityProps) => {
  const [state, saveQuantity, pending] = useActionState(updateCartItem, null);

  // A form action runs in a transition: the optimistic change shows on click, also when an earlier save is still
  // queued, and lasts until the server's cart arrives.
  const formAction = (formData: FormData) => {
    onQuantityChange({ productId, quantity: Number(formData.get('quantity')) });
    saveQuantity(formData);
  };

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
            disabled={quantity <= 1}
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
          >
            +
          </button>
        </div>
        <button
          type="submit"
          name="quantity"
          value={0}
          aria-label={`Remove ${productName}`}
          className="min-h-11 text-sm underline underline-offset-4 transition-colors hover:text-primary"
        >
          Remove
        </button>
      </div>
      <p role="status" className="mt-2 text-sm font-semibold text-error">
        {state?.message}
      </p>
    </form>
  );
};
