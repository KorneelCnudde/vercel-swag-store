import { Skeleton } from '@/components/Skeleton';
import { productGrid } from './ProductGrid';

/** Same grid with placeholder cards, so nothing jumps when the products stream in. */
export const ProductGridSkeleton = ({ count, className }: { count: number; className?: string }) => (
  <div aria-busy="true" className={className}>
    <p className="sr-only">Loading products…</p>
    <ul className={productGrid}>
      {Array.from({ length: count }, (_, index) => (
        // Placeholders have no identity: the index is the key.
        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list
        <li key={index}>
          <Skeleton className="aspect-square rounded-lg" />
          <Skeleton className="mt-3 h-5 w-3/4" />
          <Skeleton className="mt-2 h-5 w-16" />
        </li>
      ))}
    </ul>
  </div>
);
