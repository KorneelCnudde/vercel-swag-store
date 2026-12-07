import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container } from '@/components/Container';
import { FeaturedProducts } from '@/components/FeaturedProducts';
import { Hero } from '@/components/Hero';
import { PromoBanner, PromoBannerFallback } from '@/components/PromoBanner';
import { routes } from '@/config/routes';
import { sharedOpenGraph, siteName } from '@/lib/metadata';

const description = 'Shop featured Vercel swag and this week’s promotion.';

// Keeps the root's default title; only the description and Open Graph are page-specific.
export const metadata: Metadata = {
  description,
  openGraph: { ...sharedOpenGraph, title: siteName, description, url: routes.home() },
};

export default function HomePage() {
  return (
    // One wrapper, so after client navigation Next.js scrolls to the top of the page and not past the streaming banner
    // (it skips elements that aren't rendered yet when picking its scroll target).
    <div>
      <Suspense fallback={<PromoBannerFallback />}>
        <PromoBanner />
      </Suspense>
      <Container className="py-8 sm:py-12">
        <Hero
          title="Swag for teams who ship."
          description="Tees, hoodies, mugs and desk gear for developers who deploy on Fridays. Built to last longer than your last refactor."
          cta={{ label: 'Shop all products', href: routes.search() }}
          visual={
            <div className="flex aspect-square items-center justify-center sm:aspect-4/5">
              <svg role="img" aria-label="Vercel triangle" viewBox="0 0 76 65" className="w-2/5 fill-tertiary">
                <path d="M37.5274 0L75.0548 65H0L37.5274 0Z" />
              </svg>
            </div>
          }
        />
        <FeaturedProducts />
      </Container>
    </div>
  );
}
