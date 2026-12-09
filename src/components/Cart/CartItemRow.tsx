import { ProductImage } from '@/components/ProductImage';
import { ProductPrice } from '@/components/ProductPrice';
import { formatPrice } from '@/lib/formatPrice';
import type { CartItem } from '@/lib/swag-store/types';
import type { QuantityChange } from './CartContents';
import { CartItemQuantity } from './CartItemQuantity';

interface CartItemRowProps {
  item: CartItem;
  currency: string;
  onQuantityChange: (change: QuantityChange) => void;
}

export const CartItemRow = ({ item, currency, onQuantityChange }: CartItemRowProps) => {
  const { product } = item;

  return (
    <div className="flex gap-4 py-6 sm:gap-6">
      <ProductImage product={product} sizes="128px" className="w-24 shrink-0 sm:w-32" />
      <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:justify-between">
        <div>
          <h2 className="font-semibold text-tertiary">{product.name}</h2>
          <ProductPrice product={product} className="mt-1" />
          <div className="mt-3">
            <CartItemQuantity
              productId={item.productId}
              productName={product.name}
              quantity={item.quantity}
              onQuantityChange={onQuantityChange}
            />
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
