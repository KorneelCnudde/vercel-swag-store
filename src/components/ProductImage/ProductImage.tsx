import Image from 'next/image';
import { twMerge } from 'tailwind-merge';
import type { Product } from '@/lib/swag-store/types';

interface ProductImageProps {
  product: Pick<Product, 'name' | 'images'>;
  /** Rendered width per breakpoint, so the browser downloads the right size. */
  sizes: string;
  /** Above the fold (the product page's main image is the LCP): preload instead of lazy-loading. */
  preload?: boolean;
  className?: string;
}

/** A product's main image in a square, so the space is reserved before it loads (no layout shift). */
export const ProductImage = ({ product, sizes, preload = false, className }: ProductImageProps) => {
  const productMainImage = product.images[0];

  return (
    <div className={twMerge('relative aspect-square overflow-hidden rounded-lg bg-card', className)}>
      {productMainImage && (
        <Image
          src={productMainImage}
          alt={product.name}
          fill
          sizes={sizes}
          preload={preload}
          loading={preload ? undefined : 'lazy'}
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-105"
        />
      )}
    </div>
  );
};
