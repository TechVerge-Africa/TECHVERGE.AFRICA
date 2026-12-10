import type { Metadata } from 'next';
import { Oswald, Roboto, Sora } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppBot from '@/components/WhatsAppBot';
import PageLoader from '@/components/PageLoader';
import RevealObserver from '@/components/RevealObserver';

// Typefaces: Oswald for all titles and headings, Roboto for all other text, Sora for the logo wordmark.
const sora = Sora({ subsets: ['latin'], weight: ['400', '600', '700'], variable: '--font-sora', display: 'swap' });
const oswald = Oswald({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-oswald', display: 'swap' });
// Roboto (variable, all weights): every non-title text across the site.
const roboto = Roboto({ subsets: ['latin'], variable: '--font-roboto', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL('https://techverge.africa'),
  title: {
    default: 'TechVerge Africa | Technology & Innovation Company',
    template: '%s | TechVerge Africa',
  },
  description:
    'TechVerge Africa Ltd is a Ghanaian technology and innovation company advancing software engineering, artificial intelligence, digital infrastructure and applied research. We develop intelligent systems, digital products and technology solutions for Africa and the world.',
  keywords: [
    'TechVerge Africa Ltd',
    'technology and innovation company Ghana',
    'software engineering Africa',
    'artificial intelligence Ghana',
    'cloud infrastructure Africa',
    'applied technology research',
    'IT consultancy Kumasi',
    'digital transformation Africa',
  ],
  authors: [{ name: 'TechVerge Africa Ltd', url: 'https://techverge.africa' }],
  creator: 'TechVerge Africa Ltd',
  publisher: 'TechVerge Africa Ltd',
  openGraph: {
    type: 'website',
    locale: 'en_GH',
    url: 'https://techverge.africa',
    siteName: 'TechVerge Africa Ltd',
    title: 'TechVerge Africa | Technology & Innovation Company',
    description:
      'TechVerge Africa Ltd is a Ghanaian technology and innovation company advancing software engineering, artificial intelligence, digital infrastructure and applied research.',
    images: [
      {
        url: '/images/logo.png',
        width: 911,
        height: 282,
        alt: 'TechVerge Africa Ltd Logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TechVerge Africa | Technology & Innovation Company',
    description:
      'TechVerge Africa Ltd is a Ghanaian technology and innovation company building intelligent systems, digital products and infrastructure through research and engineering.',
    images: ['/images/logo.png'],
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
};

const organizationGraphJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://techverge.africa/#organization',
      name: 'TechVerge Africa Ltd',
      url: 'https://techverge.africa',
      logo: {
        '@type': 'ImageObject',
        url: 'https://techverge.africa/images/logo.png',
        width: 911,
        height: 282,
      },
      description:
        'TechVerge Africa Ltd is a Ghanaian technology and innovation company advancing software engineering, artificial intelligence, digital infrastructure and applied research. We develop intelligent systems, digital products and technology solutions for Africa and the world.',
      email: 'info@techverge.africa',
      telephone: ['+233591507448', '+233249819285'],
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Kumasi',
        addressRegion: 'Ashanti Region',
        addressCountry: 'GH',
      },
      areaServed: ['Ghana', 'Africa', 'Worldwide'],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://techverge.africa/#website',
      url: 'https://techverge.africa',
      name: 'TechVerge Africa Ltd',
      publisher: { '@id': 'https://techverge.africa/#organization' },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sora.variable} ${oswald.variable} ${roboto.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-surface-0 text-ink font-sans antialiased flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationGraphJsonLd) }}
        />
        {/* Skip to main content for accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-action-primary text-white font-semibold rounded-button"
        >
          Skip to main content
        </a>
        <PageLoader />
        <RevealObserver />
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <WhatsAppBot />
      </body>
    </html>
  );
}
