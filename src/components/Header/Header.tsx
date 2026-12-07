import Link from 'next/link';
import { Suspense } from 'react';
import { CartLink, CartLinkFallback } from '@/components/CartLink';
import { Container } from '@/components/Container';
import { routes } from '@/config/routes';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6">
        <Link href={routes.home()} className="font-semibold text-tertiary">
          Vercel Swag Store
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-4">
            <li>
              <Link href={routes.home()} className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link href={routes.search()} className="transition-colors hover:text-primary">
                Search
              </Link>
            </li>
          </ul>
        </nav>
        <div className="ml-auto">
          <Suspense fallback={<CartLinkFallback />}>
            <CartLink />
          </Suspense>
        </div>
      </Container>
    </header>
  );
};
