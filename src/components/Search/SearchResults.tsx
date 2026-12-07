import { Announce } from '@/components/Announcer';
import { ProductGrid } from '@/components/ProductGrid';
import { searchProducts } from '@/lib/swag-store/products';
import type { ProductCategory } from '@/lib/swag-store/routes';

interface SearchResultsProps {
  query?: string;
  category?: ProductCategory;
}

export const SearchResults = async ({ query, category }: SearchResultsProps) => {
  const products = await searchProducts({ query, category });

  if (!products.length) {
    return (
      <div className="mt-10">
        <Announce message="No products found." />
        <p className="text-lg font-semibold text-tertiary">No products found{query && <> for “{query}”</>}.</p>
        <p className="mt-2 text-muted-foreground">Try another search term or category.</p>
      </div>
    );
  }

  return (
    <section aria-labelledby="results-heading" className="mt-10">
      <h2 id="results-heading" className="text-xl font-semibold text-tertiary">
        {query ? `Results for “${query}”` : 'Products'}
      </h2>
      <Announce message={`${products.length} ${products.length === 1 ? 'product' : 'products'} found.`} />
      <ProductGrid products={products} className="mt-6" />
    </section>
  );
};
