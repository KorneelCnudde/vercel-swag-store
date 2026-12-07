import Link from 'next/link';
import type { CartActionState } from '@/actions/cartActionState';
import { routes } from '@/config/routes';

/** Result of adding to the cart. Always rendered, so screen readers announce the message when it changes. */
export const AddToCartStatus = ({ state }: { state: CartActionState }) => (
  <p role="status" className={`mt-4 min-h-6 font-semibold ${state?.ok ? 'text-primary' : 'text-error'}`}>
    {state?.message}
    {state?.ok && (
      <>
        {' '}
        <Link href={routes.cart()} className="underline underline-offset-4">
          View cart
        </Link>
      </>
    )}
  </p>
);
