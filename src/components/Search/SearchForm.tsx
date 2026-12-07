'use client';

import { Button } from '@/components/Button';
import { routes } from '@/config/routes';
import type { Category } from '@/lib/swag-store/types';
import { useSearchForm } from './useSearchForm';

const field = 'min-h-11 rounded-lg border border-input bg-card px-3';

interface SearchFormProps {
  categories: Category[];
  /** Current search state, from the URL. */
  query?: string;
  category?: string;
}

/** Search input, category filter and button. Without JavaScript it's a plain GET form to the same URL. */
export const SearchForm = ({ categories, query, category }: SearchFormProps) => {
  const { text, selectedCategory, handleTextChange, handleCategoryChange, handleSubmit } = useSearchForm({
    query,
    category,
  });

  return (
    <search>
      <form action={routes.search()} method="GET" onSubmit={handleSubmit} className="flex flex-wrap gap-3">
        <label htmlFor="search-query" className="sr-only">
          Search products
        </label>
        <input
          id="search-query"
          type="search"
          name="q"
          value={text}
          onChange={handleTextChange}
          placeholder="Search products…"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="search"
          className={`${field} min-w-0 flex-1 basis-60`}
        />
        <label htmlFor="search-category" className="sr-only">
          Category
        </label>
        <select
          id="search-category"
          name="category"
          value={selectedCategory}
          onChange={handleCategoryChange}
          className={field}
        >
          <option value="">All categories</option>
          {categories.map(({ slug, name }) => (
            <option key={slug} value={slug}>
              {name}
            </option>
          ))}
        </select>
        <Button type="submit">Search</Button>
      </form>
    </search>
  );
};
