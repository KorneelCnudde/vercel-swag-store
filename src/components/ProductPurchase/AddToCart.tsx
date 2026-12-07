'use client';

import { useState } from 'react';
import { Button } from '@/components/Button';
import { QuantitySelector } from './QuantitySelector';

interface AddToCartProps {
  /** Available stock; 0 disables the selector and the button. */
  maxQuantity: number;
}

export const AddToCart = ({ maxQuantity }: AddToCartProps) => {
  const [quantity, setQuantity] = useState(1);
  const outOfStock = maxQuantity < 1;

  return (
    <div className="flex flex-wrap items-center gap-4">
      <QuantitySelector value={quantity} max={maxQuantity} onChange={setQuantity} disabled={outOfStock} />
      {/* The cart Server Action is wired up in the cart step. */}
      <Button size="lg" disabled={outOfStock}>
        Add to Cart
      </Button>
    </div>
  );
};
