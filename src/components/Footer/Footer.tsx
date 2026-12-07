import { cacheLife } from 'next/cache';
import { Container } from '@/components/Container';

const ONE_DAY = 24 * 60 * 60;

// Cached so the prerendered footer can read the clock. Its lifetime caps how long pages stay cached, so it runs until
// New Year rather than a fixed period.
const CopyrightYear = async () => {
  'use cache';
  const now = new Date();
  const untilNewYear = Math.ceil((Date.UTC(now.getUTCFullYear() + 1, 0, 1) - now.getTime()) / 1000);
  cacheLife({ revalidate: untilNewYear, expire: untilNewYear + ONE_DAY });
  return now.getUTCFullYear();
};

export const Footer = () => {
  return (
    <footer className="surface-dark mt-auto bg-deep text-on-deep">
      <Container className="py-6 text-sm text-on-deep-muted">
        <p>
          &copy; <CopyrightYear /> Vercel Swag Store
        </p>
      </Container>
    </footer>
  );
};
