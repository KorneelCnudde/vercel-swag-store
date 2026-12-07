import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container } from '@/components/Container';
import { ProductDetails, ProductDetailsSkeleton } from '@/components/ProductDetails';
import { routes } from '@/config/routes';
import { sharedOpenGraph } from '@/lib/metadata';
import { getAllProductSlugs, getProduct } from '@/lib/swag-store/products';

/** Prerender every product page at build time; Cache Components needs at least one param. */
export const generateStaticParams = async () => {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
};

export const generateMetadata = async ({ params }: PageProps<'/products/[slug]'>): Promise<Metadata> => {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) return { title: 'Product not found' };

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      ...sharedOpenGraph,
      title: product.name,
      description: product.description,
      url: routes.product(product.slug),
      images: product.images.slice(0, 1),
    },
  };
};

// `params` is passed down, not awaited here: reading it outside <Suspense> would tie the App Shell to one URL.
// Trade-off: an unknown slug shows the 404 page (with noindex) at status 200. Awaiting here wouldn't change that:
// with Cache Components a request-time check runs after the shell is sent (see Next docs, loading.js "Status codes").
export default function ProductPage({ params }: PageProps<'/products/[slug]'>) {
  return (
    <Container className="py-8 sm:py-12">
      <Suspense fallback={<ProductDetailsSkeleton />}>
        <ProductDetails params={params} />
      </Suspense>
    </Container>
  );
}
