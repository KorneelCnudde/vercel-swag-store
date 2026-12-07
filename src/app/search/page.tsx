import type { Metadata } from 'next';
import { Suspense } from 'react';
import { Container } from '@/components/Container';
import { Search, SearchSkeleton } from '@/components/Search';
import { routes } from '@/config/routes';
import { sharedOpenGraph } from '@/lib/metadata';

const title = 'Search';
const description = 'Search and filter all Vercel swag by name and category.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...sharedOpenGraph, title, description, url: routes.search() },
};

export default function SearchPage({ searchParams }: PageProps<'/search'>) {
  return (
    <Container className="py-8 sm:py-12">
      <h1 className="mb-8 text-4xl font-semibold tracking-tight text-tertiary">Search</h1>
      <Suspense fallback={<SearchSkeleton />}>
        <Search searchParams={searchParams} />
      </Suspense>
    </Container>
  );
}
