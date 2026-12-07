import { Button } from '@/components/Button';
import { routes } from '@/config/routes';

export const CartEmpty = () => (
  <div>
    <p className="text-lg">Your cart is empty.</p>
    <Button href={routes.search()} withArrow className="mt-6">
      Browse products
    </Button>
  </div>
);
