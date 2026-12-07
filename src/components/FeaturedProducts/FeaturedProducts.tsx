import { ProductGrid } from '@/components/ProductGrid';
import { getFeaturedProducts } from '@/lib/swag-store/products';

export const FeaturedProducts = async () => {
  const products = await getFeaturedProducts();
  if (!products.length) return null;

  return (
    <section aria-labelledby="featured-heading" className="pt-12 sm:pt-16">
      <h2 id="featured-heading" className="text-3xl font-semibold tracking-tight text-tertiary">
        Featured products
      </h2>
      <ProductGrid products={products} className="mt-8" />
    </section>
  );
};
