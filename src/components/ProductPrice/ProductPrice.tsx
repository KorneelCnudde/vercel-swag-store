import { twMerge } from 'tailwind-merge';
import { formatPrice } from '@/lib/formatPrice';
import type { Product } from '@/lib/swag-store/types';

interface ProductPriceProps {
  product: Pick<Product, 'price' | 'currency'>;
  className?: string;
}

export const ProductPrice = ({ product, className }: ProductPriceProps) => (
  <p className={twMerge('text-muted-foreground', className)}>{formatPrice(product.price, product.currency)}</p>
);
