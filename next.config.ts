import type { NextConfig } from 'next';
import { cacheProfiles } from './src/lib/swag-store/cache';

const nextConfig: NextConfig = {
  cacheComponents: true,
  cacheLife: cacheProfiles,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    // Product images from the Swag Store API.
    remotePatterns: [new URL('https://i8qy5y6gxkdgdcv9.public.blob.vercel-storage.com/storefront/**')],
  },
  turbopack: {
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
};

export default nextConfig;
