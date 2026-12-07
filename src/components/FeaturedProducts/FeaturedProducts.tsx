import { ProductCard } from '@/components/ProductCard';
import { getFeaturedProducts } from '@/lib/swag-store/products';

export const FeaturedProducts = async () => {
  const products = await getFeaturedProducts();
  if (!products.length) return null;

  return (
    <section aria-labelledby="featured-heading" className="pt-12 sm:pt-16">
      <h2 id="featured-heading" className="text-3xl font-semibold tracking-tight text-tertiary">
        Featured products
      </h2>
      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6">
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>
    </section>
  );
};
