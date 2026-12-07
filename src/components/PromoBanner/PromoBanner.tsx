import type { ReactNode } from 'react';
import { Container } from '@/components/Container';
import { getActivePromotion } from '@/lib/swag-store/promotions';

const Band = ({ children }: { children?: ReactNode }) => (
  <aside aria-label="Current promotion" className="bg-primary text-primary-foreground">
    <Container className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 gap-y-1 py-2 text-center text-sm">
      {children}
    </Container>
  </aside>
);

/** Same height as the banner, so the page doesn't jump when the promotion streams in. */
export const PromoBannerFallback = () => <Band />;

// Uncached: the API picks a random promotion per request. The homepage renders it inside <Suspense> so the rest of the page stays
// in the static shell.
export const PromoBanner = async () => {
  const promotion = await getActivePromotion();
  if (!promotion) return null;

  return (
    <Band>
      <p>
        <strong className="font-semibold">{promotion.title}</strong>
        <span className="mx-2" aria-hidden="true">
          ·
        </span>
        {promotion.description}
      </p>
      <p>
        Use code{' '}
        <code className="rounded bg-primary-foreground/15 px-1.5 py-0.5 font-mono font-semibold">{promotion.code}</code>{' '}
        for {promotion.discountPercent}% off
      </p>
    </Band>
  );
};
