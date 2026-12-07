/** Every page URL of the store in one place. Change a path here, and every link, button and metadata URL follows. */

export interface SearchParams {
  q?: string;
  category?: string;
}

export const routes = {
  home: () => '/',
  /** With a query and/or category, the URL keeps the search state (shareable, survives a refresh). */
  search: ({ q, category }: SearchParams = {}) => {
    const params = new URLSearchParams(
      Object.entries({ q, category }).filter((entry): entry is [string, string] => !!entry[1]),
    ).toString();
    return params ? `/search?${params}` : '/search';
  },
  product: (slug: string) => `/products/${encodeURIComponent(slug)}`,
  cart: () => '/cart',
} as const;
