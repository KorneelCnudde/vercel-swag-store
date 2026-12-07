import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Announcer } from '@/components/Announcer';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { sharedOpenGraph, siteDescription, siteName, siteUrl } from '@/lib/metadata';
import '@/styles/globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  description: siteDescription,
  applicationName: siteName,
  openGraph: {
    ...sharedOpenGraph,
    title: siteName,
    description: siteDescription,
  },
  twitter: { card: 'summary_large_image' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col bg-background font-sans text-foreground">
        <Header />
        {/* Pages wrap their content in <Container>, so a full-width band (like the homepage promo) can sit above it. */}
        <main className="flex-1">{children}</main>
        <Footer />
        <Announcer />
      </body>
    </html>
  );
}
