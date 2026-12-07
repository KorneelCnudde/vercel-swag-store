import debounce from 'lodash-es/debounce';
import { useRouter } from 'next/navigation';
import { type ChangeEvent, type FormEvent, useEffect, useMemo, useState } from 'react';
import { routes } from '@/config/routes';

/** Auto-search starts at 3 characters, after the user stops typing for 300 ms. */
const MIN_QUERY_LENGTH = 3;
const DEBOUNCE_MS = 300;

/**
 * State and handlers for the search form. Search state lives in the URL: the form only navigates, the page reads
 * `?q=&category=` and renders the results. `query`/`category` are the URL's current values.
 */
export const useSearchForm = ({ query = '', category = '' }: { query?: string; category?: string }) => {
  const router = useRouter();
  const [text, setText] = useState(query);
  const [selectedCategory, setSelectedCategory] = useState(category);

  // `replace` while typing (no history entry per keystroke), `push` for an explicit search.
  const debouncedSearch = useMemo(
    () =>
      debounce((q: string, categorySlug: string) => {
        router.replace(routes.search({ q, category: categorySlug }), { scroll: false });
      }, DEBOUNCE_MS),
    [router],
  );
  const searchNow = (q: string, categorySlug: string) => {
    debouncedSearch.cancel();
    router.push(routes.search({ q: q.trim(), category: categorySlug }), { scroll: false });
  };

  // No navigation after leaving the page.
  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  // Back/forward changes the URL (and the results) but not this component's state: copy the URL back into the fields.
  // Only on `popstate`, not on every URL change, so a slow search response never overwrites what's being typed.
  useEffect(() => {
    const syncWithUrl = () => {
      debouncedSearch.cancel();
      const params = new URLSearchParams(window.location.search);
      setText(params.get('q') ?? '');
      setSelectedCategory(params.get('category') ?? '');
    };
    window.addEventListener('popstate', syncWithUrl);
    return () => window.removeEventListener('popstate', syncWithUrl);
  }, [debouncedSearch]);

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
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    searchNow(text, selectedCategory);
  };

  return { text, selectedCategory, handleTextChange, handleCategoryChange, handleSubmit };
};
