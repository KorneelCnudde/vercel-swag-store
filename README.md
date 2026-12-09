# Vercel Swag Store

A small swag shop built with Next.js 16 (App Router, Cache Components) for the Next.js Foundations certification.
Pages: home, search, product detail and cart. All data comes from the Swag Store API.

## Getting started

Needs Node 24 (`nvm use`) and pnpm.

```bash
cp .env.example .env.local   # fill in SWAG_API_URL and SWAG_API_BYPASS_TOKEN
pnpm install
pnpm dev
```

`pnpm lint` runs Biome, `pnpm build` makes a production build.

## How this was built

### Project setup

I started from my own Next.js starter that I use for most projects. It has the tooling I always use:
Biome, Playwright, husky and a CI workflow. That is why the first commit is already big.
Everything for this assignment (the API layer, pages, cart, search and caching) is built on top of
it, in the commits after that.

## Architecture

For every part I write down what I chose, why, and what I did not choose.

### 1. API layer (`src/lib/swag-store/`)

**One function talks to the API: `swagFetch()` in `client.ts`.**
Every request needs the same things: the base URL, the deployment protection bypass header, the cart token for the
cart endpoints and JSON in and out. If every data function and Server Action did this itself, I would repeat the same code in more than ten places.
Now it is in one place, and the data functions are only a few lines.

- `swagFetch` returns the `data` of the response, or `null` when something goes wrong. It does not throw.
  The caller decides what a failure means: a product list becomes `[]` (`?? []`), a missing product becomes a 404,
  a failed cart update becomes an error message in the form. I did not want a `try/catch` in every component.
- The file starts with `import 'server-only'`. If someone imports it in a client component, the build fails. This
  way the bypass token can never end up in the browser.
- `swagFetch` has **no caching** inside. Caching depends on the data (a category list is not the same as live stock),
  so every data function decides this itself. See the next part.
- All endpoint paths are in `routes.ts` (`swagRoutes`). `products()` builds the query string and leaves out empty
  values, so I never write `/products?search=&category=` by hand.

### 2. Caching (`cache.ts`)

Cache profiles and tags are const maps (`CacheProfile`, `CacheTag`). The profiles are registered in `next.config.ts`
with `cacheLife`, so `cacheLife(CacheProfile.Catalog)` only accepts a profile that really exists. No magic strings.

**Cached with `'use cache'`:**

| Data                              | Profile                         | Why                                  |
| --------------------------------- | ------------------------------- | ------------------------------------ |
| Featured products, search results | `catalog` (revalidate 1 hour)   | The catalogue does not change often. |
| One product (name, price, images) | `product` (revalidate 1 hour)   | Same, cached per slug.               |
| Categories                        | `categories` (revalidate 1 day) | They almost never change.            |

The function arguments are part of the cache key, so every search (query + category) is cached on its own.
Every cached function also gets tags, so later `revalidateTag('products')` or `revalidateTag('product:<slug>')` can
refresh exactly what changed.

**Not cached, on purpose:**

- **Promotion.** The `/promotions` endpoint returns a _random_ active promotion on every call. If I cache it, the
  first promotion stays for an hour and the "random" part is gone. So `getActivePromotion()` is not cached, and the
  banner is in its own `<Suspense>`. The rest of the homepage stays static and only the banner is streamed in.
- **Stock.** Stock can change on every request, and an old number can sell something that is not there. The product
  info is cached, but the stock is a separate uncached call in its own `<Suspense>`.
- **Cart.** Every visitor has their own cart (cookie) and it changes on every action. I looked at
  `'use cache: private'`, but in production it is only reused within one request, so it gives nothing here.

The footer year is a special case: it is cached until New Year, so the prerendered footer can read the clock.

### 3. Rendering and Suspense

With Cache Components every route is a Partial Prerender (◐ in the build output): a static shell that is served
directly, with small dynamic parts streamed in.

- I put my own `<Suspense>` boundaries close to the dynamic parts, not a `loading.tsx` per route. A `loading.tsx`
  replaces the whole page with a skeleton. With small boundaries the hero, the featured products and the product
  info are already in the prerendered HTML, and only the promo banner, stock and cart badge wait.
- **Product page:** `page.tsx` does not await `params`. It passes the promise to `<ProductDetails>` inside
  `<Suspense>`. If the page awaited it, the shell would belong to one URL. Now every product has the same shell, so
  one prefetch works for all product links.
- `generateStaticParams` gets all product slugs, so every product page is prerendered at build time.
- Skeletons are in their own files (`ProductGridSkeleton`, `ProductDetailsSkeleton`, ...), next to the component.

**Metadata.** Home, search and cart have fixed text, so they use a static `metadata` export. The product page uses
`generateMetadata`, because the title, description and Open Graph image come from the product itself. A static
`metadata` object cannot know which product is shown.

- `generateMetadata` calls the same `getProduct(slug)` as the page. That function is cached per slug, so the
  metadata does not make an extra API call.
- Because of `generateStaticParams`, the metadata is also generated at build time and is in the prerendered HTML.
  This is good for SEO and for link previews (Slack, social media), which do not run JavaScript.
- An unknown slug gets the title "Product not found" instead of an error.
- When a page sets `openGraph`, Next.js replaces the layout's whole `openGraph` object (it does not merge). So the
  shared fields (type, site name, locale) are in `sharedOpenGraph`, and every page spreads them in and adds its own
  title, description and URL.

### 4. Cart

- The cart token is in a **session cookie** (no `maxAge`), `httpOnly`, `sameSite: lax` and `secure` in production.
  The browser JavaScript never sees the token.
- **`getCart()` vs `getOrCreateCart()`.** Rendering only reads (`getCart()`). A Server Component may not set cookies,
  and I don't want an empty cart for every visitor who only looks around. A cart is only created in the
  "Add to cart" Server Action.
- **Stock check on the server.** The API accepts any quantity, so the Server Actions check the stock first. When
  adding, the quantity already in the cart counts too (3 in cart + 8 more, with 10 in stock, is refused).
- **Optimistic updates.** On the cart page `useOptimistic` changes the quantity and totals right away, also when the
  user clicks fast. The real cart from the server replaces it when it arrives. If the server refuses (not enough
  stock), the optimistic value goes back and the error is shown. After a change, `refresh()` re-renders the dynamic
  parts, like the cart badge in the header.

### 5. Search

- **The search state is in the URL** (`/search?q=…&category=…`). You can share the link, it survives a refresh,
  and the server renders the results.
- While typing it searches automatically from 3 characters, with a 500 ms debounce.
- `router.replace` while typing (no history entry for every key), `router.push` for Enter, the button and the
  category. Then the back button goes to the previous real search.
- **Loading state with `isPending`.** The navigation runs in `startTransition`. The form gets a `data-pending`
  attribute and the results use Tailwind `group-has-data-pending:opacity-50` (CSS `:has()`). The old results stay
  and are dimmed, instead of flashing to a skeleton on every key. I first used a `key` on `<Suspense>`, but that
  showed the skeleton every time.
- An unknown `?category=` in the URL is ignored and never sent to the API.

## Known trade-offs

- **Unknown product slug → 404 page with status 200.** The product page streams, so the status code is already sent
  when `notFound()` runs. The page gets `noindex`, so search engines don't index it. Awaiting `params` in the page
  would not fix this with Cache Components, and it would lose the shared shell.
- **Cart quantity buttons need JavaScript.** The form action is a client function (it sets the optimistic value
  first), so the buttons only work after hydration. A plain Server Action would also work without JavaScript, but
  then every click waits for the server. For a cart page I chose the instant feedback.
- **No pagination in search.** The brief asks for at most 5 results, so the API's pagination is not used.
