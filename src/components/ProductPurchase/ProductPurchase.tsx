import { getProductStock } from '@/lib/swag-store/products';
import { AddToCart } from './AddToCart';
import { StockIndicator } from './StockIndicator';

/** Live stock plus the quantity selector and Add to Cart: uncached, so the page renders it inside <Suspense>. */
export const ProductPurchase = async ({ productId }: { productId: string }) => {
  const stock = await getProductStock(productId);

  return (
    <div className="space-y-6">
      <StockIndicator stock={stock} />
      <AddToCart productId={productId} maxQuantity={stock?.inStock ? stock.stock : 0} />
    </div>
  );
};
