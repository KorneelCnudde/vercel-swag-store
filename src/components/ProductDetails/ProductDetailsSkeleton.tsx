import { ProductPurchaseFallback } from '@/components/ProductPurchase';
import { Skeleton } from '@/components/Skeleton';
import { productDetailsLayout } from './ProductDetails';

/** The same layout as ProductDetails, so nothing jumps when the product streams in. */
export const ProductDetailsSkeleton = () => (
  <div className={productDetailsLayout} aria-busy="true">
    <p className="sr-only">Loading product…</p>
    <Skeleton className="aspect-square rounded-lg" />
    <div>
      <Skeleton className="h-12 w-3/4" />
      <Skeleton className="mt-4 h-8 w-24" />
      <Skeleton className="mt-6 h-24 max-w-[60ch]" />
      <div className="mt-10">
        <ProductPurchaseFallback />
      </div>
    </div>
  </div>
);
