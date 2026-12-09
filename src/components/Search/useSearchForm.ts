import debounce from 'lodash-es/debounce';
import { useRouter } from 'next/navigation';
import { type ChangeEvent, type SubmitEvent, useEffect, useMemo, useState, useTransition } from 'react';
import { routes } from '@/config/routes';

/** Auto-search starts at 3 characters, after the user stops typing for 500 ms. */
const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 500;

/**
 * State and handlers for the search form. Search state lives in the URL: the form only navigates, the page reads
 * `?q=&category=` and renders the results. `query`/`category` are the URL's current values.
 */
export const useSearchForm = ({ query = '', category = '' }: { query?: string; category?: string }) => {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [text, setText] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState(category);

  // `replace` while typing (no history entry per keystroke), `push` for an explicit search.
  const debouncedSearch = useMemo(
    () =>
      debounce((q: string, categorySlug: string) => {
        startTransition(() => router.replace(routes.search({ q, category: categorySlug }), { scroll: false }));
      }, DEBOUNCE_MS),
    [router],
  );
  const searchNow = (q: string, categorySlug: string) => {
    debouncedSearch.cancel();
    startTransition(() => router.push(routes.search({ q: q.trim(), category: categorySlug }), { scroll: false }));
  };

  // No navigation after leaving the page.
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  const handleTextChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setText(value);

    const trimmed = value.trim();
    if (trimmed.length >= MIN_QUERY_LENGTH) {
      debouncedSearch(trimmed, selectedCategory);
    } else if (!trimmed) {
      // Emptied → drop the old query and its results, back to the default products.
      searchNow('', selectedCategory);
    } else {
      debouncedSearch.cancel();
    }
  };

  const handleCategoryChange = (event: ChangeEvent<HTMLSelectElement>) => {
    setSelectedCategory(event.target.value);
    searchNow(text, event.target.value);
  };

  // Enter or the button: search right away, at any length.
  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    searchNow(text, selectedCategory);
  };

  return { text, selectedCategory, isPending, handleTextChange, handleCategoryChange, handleSubmit };
};
