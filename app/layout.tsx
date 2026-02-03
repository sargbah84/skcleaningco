import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    default: 'SK Cleaning Co | Professional Cleaning Services in Atlanta',
    template: '%s | SK Cleaning Co'
  },
  description: 'Professional cleaning services in Atlanta & surrounding areas. Residential cleaning, Airbnb turnover, senior & disability-friendly cleaning, deep cleaning, and move-in/move-out services. Over 8 years of hospitality experience. Get a free quote today!',
  keywords: [
    'cleaning services Atlanta',
    'residential cleaning Atlanta',
    'house cleaning Atlanta',
    'Airbnb cleaning Atlanta',
    'short-term rental cleaning',
    'deep cleaning services',
    'move in move out cleaning',
    'senior cleaning services',
    'disability friendly cleaning',
    'professional cleaners Atlanta',
    'home cleaning services',
    'commercial cleaning Atlanta',
    'eco-friendly cleaning',
    'SK Cleaning Co',
    'cleaning company near me'
  ],
  authors: [{ name: 'SK Cleaning Co' }],
  creator: 'SK Cleaning Co',
  publisher: 'SK Cleaning Co',
  formatDetection: {
    email: true,
    address: true,
    telephone: true,
  },
  metadataBase: new URL('https://skcleaningco.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'SK Cleaning Co | Professional Cleaning Services in Atlanta',
    description: 'Professional cleaning done with pride, discipline, and care. Residential, Airbnb, senior-friendly, deep cleaning & more. Over 8 years of hospitality experience. Get a free quote!',
    url: 'https://skcleaningco.com',
    siteName: 'SK Cleaning Co',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/img/logo-main.png',
        width: 680,
        height: 680,
        alt: 'SK Cleaning Co - Professional Cleaning Services',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SK Cleaning Co | Professional Cleaning Services in Atlanta',
    description: 'Professional cleaning done with pride, discipline, and care. Residential, Airbnb, senior-friendly, deep cleaning & more. Get a free quote!',
    images: ['/img/logo-main.png'],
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
  icons: {
    icon: [
      { url: '/img/favicon.ico', sizes: 'any' },
      { url: '/img/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/img/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      {
        rel: 'android-chrome-192x192',
        url: '/img/android-chrome-192x192.png',
      },
      {
        rel: 'android-chrome-512x512',
        url: '/img/android-chrome-512x512.png',
      },
    ],
  },
  manifest: '/img/site.webmanifest',
  category: 'business',
};

// JSON-LD structured data for local business
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://skcleaningco.com',
  name: 'SK Cleaning Co',
  description: 'Professional cleaning services in Atlanta. Residential cleaning, Airbnb turnover, senior & disability-friendly cleaning, deep cleaning, and move-in/move-out services with over 8 years of hospitality experience.',
  url: 'https://skcleaningco.com',
  telephone: '(555) 123-4567',
  email: 'skcleaningcollc@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Atlanta',
    addressRegion: 'GA',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 33.7490,
    longitude: -84.3880,
  },
  areaServed: {
    '@type': 'GeoCircle',
    geoMidpoint: {
      '@type': 'GeoCoordinates',
      latitude: 33.7490,
      longitude: -84.3880,
    },
    geoRadius: '50000',
  },
  image: 'https://skcleaningco.com/img/logo-main.png',
  logo: 'https://skcleaningco.com/img/logo-main.png',
  priceRange: '$$',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: 'Saturday',
      opens: '09:00',
      closes: '16:00',
    },
  ],
  sameAs: [],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Cleaning Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Residential Home Cleaning',
          description: 'Care-focused, respectful cleaning for everyday living with attention to seniors and individuals with disabilities.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Senior & Disability-Friendly Cleaning',
          description: 'Gentle, reliable cleaning with extra attention to detail for elderly clients and those with mobility challenges.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Airbnb & Short-Term Rental Cleaning',
          description: 'Hospitality-level turnover cleaning for vacation rentals and Airbnb properties.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Deep Cleaning',
          description: 'Thorough room-by-room cleaning for spaces that need extra attention.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Move-In / Move-Out Cleaning',
          description: 'Complete cleaning for property transitions including inside cabinets, appliances, and baseboards.',
        },
      },
    ],
  },
  founder: {
    '@type': 'Person',
    name: 'Konah Nana Sargbah',
    description: 'Founder of SK Cleaning Co with over 8 years of hands-on experience in accommodation and hospitality environments.',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '50',
    bestRating: '5',
    worstRating: '1',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
