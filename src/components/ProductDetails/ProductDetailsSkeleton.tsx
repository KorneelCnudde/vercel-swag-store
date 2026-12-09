import { ProductPurchaseFallback } from '@/components/ProductPurchase';
import { productDetailsLayout } from './ProductDetails';

const bar = 'rounded bg-muted motion-safe:animate-pulse';

/** The same layout as ProductDetails, so nothing jumps when the product streams in. */
export const ProductDetailsSkeleton = () => (
  <div className={productDetailsLayout} aria-busy="true">
    <p className="sr-only">Loading product…</p>
    <div className={`aspect-square rounded-lg ${bar}`} />
    <div>
      <div className={`h-12 w-3/4 ${bar}`} />
      <div className={`mt-4 h-8 w-24 ${bar}`} />
      <div className={`mt-6 h-24 max-w-[60ch] ${bar}`} />
      <div className="mt-10">
        <ProductPurchaseFallback />
      </div>
    </div>
  </div>
);
