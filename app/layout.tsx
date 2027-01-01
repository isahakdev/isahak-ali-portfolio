import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import './tailwind.css';

export const metadata: Metadata = {
  title: 'Isahak Ali — Web Developer Portfolio',
  description:
    'Isahak Ali, web developer from Dinajpur, Bangladesh, building modern websites with AI — design, build and live launch.',
  authors: [{ name: 'Isahak Ali' }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    siteName: 'Isahak Ali — Portfolio',
    title: 'Isahak Ali — Web Developer Portfolio',
    description: 'Modern websites with AI — design, build and live launch. Phone-first, in English and Bengali.',
    url: 'https://isahak-ali-dev.netlify.app/',
    images: ['https://avatars.githubusercontent.com/u/174289447?v=4'],
    locale: 'en_US',
    alternateLocale: ['bn_BD'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Isahak Ali — Web Developer Portfolio',
    description: 'Modern websites with AI — design, build and live launch.',
    images: ['https://avatars.githubusercontent.com/u/174289447?v=4'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  colorScheme: 'light dark',
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f6f7f9' },
    { media: '(prefers-color-scheme: dark)', color: '#0a101d' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Sora:wght@700;800&family=Manrope:wght@400;600;700;800&family=Hind+Siliguri:wght@400;600;700&family=JetBrains+Mono:wght@700&display=swap"
          rel="stylesheet"
        />
        <link rel="manifest" href="manifest.webmanifest" />
        <link rel="icon" href="images/mia-final-logo.svg" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-title" content="Isahak Ali" />
      </head>
      <body>{children}</body>
    </html>
  );
}
