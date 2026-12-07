import Link from 'next/link';
import { ProductImage } from '@/components/ProductImage';
import { ProductPrice } from '@/components/ProductPrice';
import { routes } from '@/config/routes';
import { formatPrice } from '@/lib/formatPrice';
import type { CartItem } from '@/lib/swag-store/types';
import { CartItemQuantity } from './CartItemQuantity';

export const CartItemRow = ({ item, currency }: { item: CartItem; currency: string }) => {
  const { product } = item;

  return (
    <div className="flex gap-4 py-6 sm:gap-6">
      {/* Decorative duplicate of the name link: hidden from keyboard and screen readers. */}
      <Link
        href={routes.product(product.slug)}
        tabIndex={-1}
        aria-hidden="true"
        className="group w-24 shrink-0 sm:w-32"
      >
        <ProductImage product={product} sizes="128px" />
      </Link>
      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <h2 className="font-semibold text-tertiary">
            <Link href={routes.product(product.slug)} className="hover:text-primary">
              {product.name}
            </Link>
          </h2>
          <ProductPrice product={product} className="mt-1" />
          <div className="mt-3">
            <CartItemQuantity productId={item.productId} productName={product.name} quantity={item.quantity} />
          </div>
        </div>
        <p className="font-semibold text-tertiary sm:text-right">
          <span className="sr-only">Line total: </span>
          {formatPrice(item.lineTotal, currency)}
        </p>
      </div>
    </div>
  );
};
