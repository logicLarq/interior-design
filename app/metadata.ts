import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Interior Design | Transform Your Space',
    template: '%s | Interior Design',
  },
  description: 'Premium interior design services that blend luxury with functionality. Transform your space with our expert team.',
  keywords: ['interior design', 'home design', 'luxury interiors', 'space transformation', 'residential design', 'commercial design'],
  authors: [{ name: 'Interior Design Team' }],
  creator: 'Interior Design',
  publisher: 'Interior Design',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  openGraph: {
    title: 'Interior Design | Transform Your Space',
    description: 'Premium interior design services that blend luxury with functionality.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    siteName: 'Interior Design',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Interior Design | Transform Your Space',
    description: 'Premium interior design services that blend luxury with functionality.',
    creator: '@interiordesign',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    // Add your verification codes here
    // google: 'your-google-verification-code',
    // yandex: 'your-yandex-verification-code',
  },
};