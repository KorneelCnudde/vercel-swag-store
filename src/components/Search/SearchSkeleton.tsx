import { ProductGridSkeleton } from '@/components/ProductGrid';
import { Skeleton } from '@/components/Skeleton';
import { SEARCH_LIMIT } from '@/lib/swag-store/products';

/** Placeholder form + grid while the URL and categories load. */
export const SearchSkeleton = () => (
  <>
    <Skeleton className="h-11 rounded-lg" />
    <ProductGridSkeleton count={SEARCH_LIMIT} className="mt-10" />
  </>
);
