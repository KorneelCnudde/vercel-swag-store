import { ProductGridSkeleton } from '@/components/ProductGrid';
import { SEARCH_LIMIT } from '@/lib/swag-store/products';

/** Placeholder form + grid while the URL and categories load. */
export const SearchSkeleton = () => (
  <>
    <div className="h-11 rounded-lg bg-muted motion-safe:animate-pulse" />
    <ProductGridSkeleton count={SEARCH_LIMIT} className="mt-10" />
  </>
);
