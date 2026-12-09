import { twMerge } from 'tailwind-merge';
import { ProductCard } from '@/components/ProductCard';
import type { Product } from '@/lib/swag-store/types';

export const productGrid = 'grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6';

interface ProductGridProps {
  products: Product[];
  className?: string;
}

/** Responsive product grid: 2 columns on mobile, 3 from sm. Shared by the homepage and search. */
export const ProductGrid = ({ products, className }: ProductGridProps) => (
  <ul className={twMerge(productGrid, className)}>
    {products.map((product) => (
      <li key={product.id}>
        <ProductCard product={product} />
      </li>
    ))}
  </ul>
);
