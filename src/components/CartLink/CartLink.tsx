import Link from 'next/link';
import { routes } from '@/config/routes';
import { getCart } from '@/lib/swag-store/cart';

const CartIcon = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.75"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-6"
  >
    <path d="M6 7h12l-1 13H7L6 7Z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);

const CartLinkView = ({ count }: { count?: number }) => (
  <Link
    href={routes.cart()}
    aria-label={count === undefined ? 'Cart' : `Cart, ${count} ${count === 1 ? 'item' : 'items'}`}
    className="relative inline-flex size-11 items-center justify-center text-tertiary transition-colors hover:text-primary"
  >
    <CartIcon />
    {!!count && (
      <span
        aria-hidden="true"
        className="absolute top-0.5 right-0 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-xs font-semibold text-primary-foreground"
      >
        {count > 99 ? '99+' : count}
      </span>
    )}
  </Link>
);

/** Reads the cart cookie, so the header renders it inside <Suspense> and the rest of the page stays static. */
export const CartLink = async () => {
  const cart = await getCart();
  return <CartLinkView count={cart?.totalItems ?? 0} />;
};

/** The icon without a badge while the cart loads. */
export const CartLinkFallback = () => <CartLinkView />;
