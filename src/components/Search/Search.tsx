import { Suspense } from 'react';
import { ProductGridSkeleton } from '@/components/ProductGrid';
import { getCategories } from '@/lib/swag-store/categories';
import { SEARCH_LIMIT } from '@/lib/swag-store/products';
import { SearchForm } from './SearchForm';
import { SearchResults } from './SearchResults';

type SearchParams = Record<string, string | string[] | undefined>;

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/**
 * Reads the URL itself, so the page renders it inside <Suspense> (same App Shell for every search, like the product
 * page). Unknown categories in the URL are ignored instead of sent to the API.
 */
export const Search = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
  const [params, categories] = await Promise.all([searchParams, getCategories()]);
  const query = first(params.q)?.trim();
  const category = categories.find(({ slug }) => slug === first(params.category))?.slug;

  return (
    <div className="group">
      <SearchForm categories={categories} query={query} category={category} />
      {/* The old results stay on screen, dimmed, while the next search loads. */}
      <div className="transition-opacity group-has-data-pending:opacity-50">
        <Suspense fallback={<ProductGridSkeleton count={SEARCH_LIMIT} className="mt-10" />}>
          <SearchResults query={query} category={category} />
        </Suspense>
      </div>
    </div>
  );
};
