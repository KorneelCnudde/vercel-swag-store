'use client';

import { useOptimistic } from 'react';
import type { Cart } from '@/lib/swag-store/types';
import { CartEmpty } from './CartEmpty';
import { CartItemRow } from './CartItemRow';
import { CartSummary } from './CartSummary';

export interface QuantityChange {
  productId: string;
  quantity: number;
}

/** The cart as it will be after the change: quantity 0 removes the item; totals follow the items. */
const applyChange = (cart: Cart, { productId, quantity }: QuantityChange): Cart => {
  const items = cart.items
    .map((item) =>
      item.productId === productId ? { ...item, quantity, lineTotal: item.product.price * quantity } : item,
    )
    .filter((item) => item.quantity > 0);

  return {
    ...cart,
    items,
    totalItems: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.lineTotal, 0),
  };
};

/**
 * Shows a quantity change right away (`useOptimistic`); the server's cart replaces it once the action and refresh are
 * done. A failed action (e.g. not enough stock) ends without a new cart, so the optimistic value falls back by itself.
 */
export const CartContents = ({ cart }: { cart: Cart }) => {
  const [optimisticCart, changeQuantity] = useOptimistic(cart, applyChange);

  if (!optimisticCart.items.length) {
    return <CartEmpty />;
  }

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
      <ul className="divide-y divide-border border-y lg:col-span-8">
        {optimisticCart.items.map((item) => (
          <li key={item.productId}>
            <CartItemRow item={item} currency={optimisticCart.currency} onQuantityChange={changeQuantity} />
          </li>
        ))}
      </ul>
      <CartSummary cart={optimisticCart} />
    </div>
  );
};
