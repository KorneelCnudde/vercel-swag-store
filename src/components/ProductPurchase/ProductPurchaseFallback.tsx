import { AddToCart } from './AddToCart';

/** Same layout while the stock loads, with the controls disabled. */
export const ProductPurchaseFallback = () => (
  <div className="space-y-6" aria-busy="true">
    <p className="text-muted-foreground">Checking stock…</p>
    <AddToCart maxQuantity={0} />
  </div>
);
