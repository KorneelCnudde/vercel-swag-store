import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Cart, CartSkeleton } from '@/components/Cart';
import { Container } from '@/components/Container';
import { routes } from '@/config/routes';
import { sharedOpenGraph } from '@/lib/metadata';

const title = 'Cart';
const description = 'Review the items in your cart.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...sharedOpenGraph, title, description, url: routes.cart() },
};

export default function CartPage() {
  return (
    <Container className="py-8 sm:py-12">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight text-tertiary">Cart</h1>
      <Suspense fallback={<CartSkeleton />}>
        <Cart />
      </Suspense>
    </Container>
  );
}
