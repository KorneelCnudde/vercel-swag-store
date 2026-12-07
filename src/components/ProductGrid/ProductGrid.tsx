import { twMerge } from 'tailwind-merge';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/swag-store/types';

const grid = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6';

interface ProductGridProps {
  products: Product[];
  className?: string;
}

/** Responsive product grid: 2 columns on mobile, 3 from sm. Shared by the homepage and search. */
export const ProductGrid = ({ products, className }: ProductGridProps) => (
  <ul className={twMerge(grid, className)}>
    {products.map((product) => (
      <li key={product.id}>
        <ProductCard product={product} />
      </li>
    ))}
  </ul>
);

const bar = 'rounded bg-muted motion-safe:animate-pulse';

/** Same grid with placeholder cards, so nothing jumps when the products stream in. */
export const ProductGridSkeleton = ({ count, className }: { count: number; className?: string }) => (
  <div aria-busy="true" className={className}>
    <p className="sr-only">Loading products…</p>
    <ul className={grid}>
      {Array.from({ length: count }, (_, index) => (
        // Placeholders have no identity: the index is the key.
        // biome-ignore lint/suspicious/noArrayIndexKey: static placeholder list
        <li key={index}>
          <div className={`aspect-square rounded-lg ${bar}`} />
          <div className={`mt-3 h-5 w-3/4 ${bar}`} />
          <div className={`mt-2 h-5 w-16 ${bar}`} />
        </li>
      ))}
    </ul>
  </div>
);
