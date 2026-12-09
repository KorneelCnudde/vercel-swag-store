import { productGrid } from './ProductGrid';

const bar = 'rounded bg-muted motion-safe:animate-pulse';

/** Same grid with placeholder cards, so nothing jumps when the products stream in. */
export const ProductGridSkeleton = ({ count, className }: { count: number; className?: string }) => (
  <div aria-busy="true" className={className}>
    <p className="sr-only">Loading products…</p>
    <ul className={productGrid}>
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
