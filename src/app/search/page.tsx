import type { Metadata } from 'next';
import { Container } from '@/components/Container';
import { sharedOpenGraph } from '@/lib/metadata';

const title = 'Search';
const description = 'Search and filter all Vercel swag by name and category.';

export const metadata: Metadata = {
  title,
  description,
  openGraph: { ...sharedOpenGraph, title, description, url: '/search' },
};

export default function SearchPage() {
  return (
    <Container className="py-8 sm:py-12">
      <h1>Search</h1>
    </Container>
  );
}
