'use client';

import { useActionState, useState } from 'react';
import { addToCart } from '@/actions/cart';
import { Button } from '@/components/Button';
import { AddToCartStatus } from './AddToCartStatus';
import { QuantitySelector } from './QuantitySelector';

interface AddToCartProps {
  /** Missing while the product loads (skeleton). */
  productId?: string;
  /** Available stock; 0 disables the selector and the button. */
  maxQuantity: number;
}

/** A form posting to the `addToCart` Server Action; works before hydration too (progressive enhancement). */
export const AddToCart = ({ productId, maxQuantity }: AddToCartProps) => {
  const [quantity, setQuantity] = useState(1);
  const [state, formAction, pending] = useActionState(addToCart, null);
  const outOfStock = maxQuantity < 1;

  return (
    <form action={formAction}>
      <input type="hidden" name="productId" value={productId ?? ''} />
      <div className="flex flex-wrap items-center gap-4">
        <QuantitySelector
          name="quantity"
          value={quantity}
          max={maxQuantity}
          onChange={setQuantity}
          disabled={outOfStock}
        />
        <Button type="submit" size="lg" disabled={outOfStock || pending}>
          {pending ? 'Adding…' : 'Add to Cart'}
        </Button>
      </div>
      <AddToCartStatus state={state} />
    </form>
  );
};
