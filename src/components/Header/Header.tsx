import Link from 'next/link';
import { Container } from '@/components/Container';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center gap-6">
        <Link href="/" className="font-semibold text-tertiary">
          Vercel Swag Store
        </Link>
        <nav aria-label="Main">
          <ul className="flex gap-4">
            <li>
              <Link href="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li>
              <Link href="/search" className="transition-colors hover:text-primary">
                Search
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
};
