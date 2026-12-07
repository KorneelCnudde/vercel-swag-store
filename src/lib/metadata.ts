import type { Metadata } from 'next';

export const siteName = 'Vercel Swag Store';
export const siteDescription = 'Official Vercel merchandise: hoodies, tees, caps and more for developers who ship.';

// Vercel sets this on every deployment; locally the dev server's origin is used.
export const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

// A page that sets `openGraph` replaces the layout's whole `openGraph` object, so pages spread these shared fields in.
export const sharedOpenGraph = {
  type: 'website',
  siteName,
  locale: 'en_US',
} satisfies Metadata['openGraph'];
