import Link from 'next/link';
import { ProductImage } from '@/components/ProductImage';
import { ProductPrice } from '@/components/ProductPrice';
import { routes } from '@/config/routes';
import type { Product } from '@/lib/swag-store/types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link href={routes.product(product.slug)} className="group block">
      {/* Product grids sit below the fold, so the image lazy-loads. 2 columns on mobile, 3 from sm; the Container
          caps the grid at max-w-7xl (1280px). */}
      <ProductImage product={product} sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 50vw" />
      <h3 className="mt-3 font-semibold text-tertiary group-hover:text-primary">{product.name}</h3>
      <ProductPrice product={product} className="mt-1" />
    </Link>
  );
};
