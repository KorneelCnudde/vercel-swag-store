import Image from 'next/image';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { formatPrice } from '@/lib/formatPrice';
import type { Product } from '@/lib/swag-store/types';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const productMainImage = product.images[0];

  return (
    <Link href={routes.product(product.slug)} className="group block">
      <div className="relative aspect-square overflow-hidden rounded-lg bg-card">
        {productMainImage && (
          <Image
            src={productMainImage}
            alt={product.name}
            fill
            // Product grids sit below the fold: load images only when they near the viewport.
            loading="lazy"
            // 2 columns on mobile, 3 from sm; the Container caps the grid at max-w-7xl (1280px).
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 33vw, 50vw"
            className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
          />
        )}
      </div>
      <h3 className="mt-3 font-semibold text-tertiary group-hover:text-primary">{product.name}</h3>
      <p className="mt-1 text-muted-foreground">{formatPrice(product.price, product.currency)}</p>
    </Link>
  );
};
