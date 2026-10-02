import {
  Atkinson_Hyperlegible,
  Shantell_Sans,
  JetBrains_Mono,
  IBM_Plex_Sans_Arabic,
  Marhey,
} from 'next/font/google';
import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { cn } from '@/lib/utils';
import { Toaster } from '@/components/ui/toaster';
import { ConditionalLayout } from '@/components/ConditionalLayout';
import { WEBSITE_SCHEMA, PERSON_SCHEMA } from '@/lib/schemas';
import { AnalyticsProvider } from '@/components/providers/AnalyticsProvider';

const body = Atkinson_Hyperlegible({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-body',
  display: 'swap',
});

const display = Shantell_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  axes: ['INFM'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
  preload: false,
});

const arabic = IBM_Plex_Sans_Arabic({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-ar',
  display: 'swap',
  preload: false,
});

const arabicHand = Marhey({
  subsets: ['arabic'],
  variable: '--font-ar-hand',
  display: 'swap',
  preload: false,
});

export function generateMetadata() {
  return {
    metadataBase: new URL('https://devdhaif.vercel.app'),
    title: {
      default: 'Dhaifallah Alfarawi | Front End Developer | React, Next.js',
      template: '%s | Dhaifallah Alfarawi',
    },
    description:
      'Dhaifallah Alfarawi (ضيف الله أحمد الفروي), Front End Developer specializing in React, Next.js, TypeScript, and Laravel. Building modern, responsive web applications with exceptional UI/UX. Available for freelance projects.',
    authors: [
      { name: 'Dhaifallah Alfarawi', url: 'https://devdhaif.vercel.app' },
    ],
    creator: 'Dhaifallah Alfarawi',
    publisher: 'Dhaifallah Alfarawi',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    openGraph: {
      type: 'website',
      locale: 'en_US',
      alternateLocale: ['ar_SA'],
      url: 'https://devdhaif.vercel.app',
      title:
        'Dhaifallah Alfarawi | Front End Developer | React, Next.js & Laravel Expert',
      description:
        'Expert Front End Developer specializing in React, Next.js, TypeScript, and Laravel. Building modern, responsive web applications with exceptional UI/UX.',
      siteName: 'Dhaifallah Alfarawi Portfolio',
      images: [
        {
          url: 'https://devdhaif.vercel.app/og-image.png',
          width: 1200,
          height: 630,
          alt: 'Dhaifallah Alfarawi - Front End Developer',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Dhaifallah Alfarawi | Front End Developer',
      description:
        'Expert Front End Developer specializing in React, Next.js, TypeScript, and Laravel.',
      images: ['https://devdhaif.vercel.app/og-image.png'],
      creator: '@devdhaif',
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
    alternates: {
      canonical: 'https://devdhaif.vercel.app',
    },
    verification: {
      google: 'c9f852b7a2b6e0f6',
    },
    other: {
      'structured-data': [
        JSON.stringify(WEBSITE_SCHEMA),
        JSON.stringify(PERSON_SCHEMA),
      ],
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(
        body.variable,
        display.variable,
        jetbrainsMono.variable,
        arabic.variable,
        arabicHand.variable
      )}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-paper font-sans text-ink antialiased [overflow-x:clip]">
        <ConditionalLayout>{children}</ConditionalLayout>
        <Toaster />
        <AnalyticsProvider />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
