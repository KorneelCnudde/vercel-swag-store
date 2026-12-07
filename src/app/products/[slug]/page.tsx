import type { Metadata } from 'next';
import { Container } from '@/components/Container';

// Placeholder until the product API is available: replace with `generateMetadata` that reads the product.
export const metadata: Metadata = {
  title: 'Product',
};

export default function ProductPage() {
  return (
    <Container className="py-8 sm:py-12">
      <h1>Product</h1>
    </Container>
  );
}
