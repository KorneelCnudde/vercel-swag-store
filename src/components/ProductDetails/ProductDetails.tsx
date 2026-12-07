import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { ProductImage } from '@/components/ProductImage';
import { ProductPrice } from '@/components/ProductPrice';
import { ProductPurchase, ProductPurchaseFallback } from '@/components/ProductPurchase';
import { getProduct } from '@/lib/swag-store/products';

const layout = 'grid gap-10 lg:grid-cols-2 lg:gap-16';
// The main image is the page's LCP; on desktop it fills half the max-w-7xl Container.
const imageSizes = '(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw';

/**
 * Reads the slug itself, so the page can render it inside <Suspense>: the route's App Shell then stays the same for
 * every product, and one prefetch serves all product links (instant navigation).
 */
export const ProductDetails = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const product = await getProduct(slug);
  if (!product) notFound();

  return (
    <div className={layout}>
      <ProductImage product={product} sizes={imageSizes} preload />
      <div>
        <h1 className="text-4xl font-semibold tracking-tight text-tertiary text-balance sm:text-5xl">{product.name}</h1>
        <ProductPrice product={product} className="mt-4 text-2xl font-semibold text-tertiary" />
        <p className="mt-6 max-w-[60ch] text-lg leading-8 text-pretty">{product.description}</p>
        <div className="mt-10">
          <Suspense fallback={<ProductPurchaseFallback />}>
            <ProductPurchase productId={product.id} />
          </Suspense>
        </div>
      </div>
    </div>
  );
};

const bar = 'rounded bg-muted motion-safe:animate-pulse';

/** The same layout as ProductDetails, so nothing jumps when the product streams in. */
export const ProductDetailsSkeleton = () => (
  <div className={layout} aria-busy="true">
    <p className="sr-only">Loading product…</p>
    <div className={`aspect-square rounded-lg ${bar}`} />
    <div>
      <div className={`h-12 w-3/4 ${bar}`} />
      <div className={`mt-4 h-8 w-24 ${bar}`} />
      <div className={`mt-6 h-24 max-w-[60ch] ${bar}`} />
      <div className="mt-10">
        <ProductPurchaseFallback />
      </div>
    </div>
  </div>
);
