import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'GEO Marketing Agency for AI Search — ChatGPT, Gemini & Perplexity | GEO Digital',
  description:
    'GEO Digital is a remote-first GEO marketing agency (Generative Engine Optimization). We help brands rank #1 in Google AI Overviews and get cited by ChatGPT, Gemini & Perplexity. GEO marketing services, AEO services & LLM optimization worldwide.',
  keywords:
    'GEO marketing, GEO agency, GEO marketing services, geomarketing companies, geo based marketing, geo based advertising, geo advertising and marketing, AEO services, Answer Engine Optimization, Generative Engine Optimization, LLM optimization, ChatGPT optimization, Gemini optimization, Perplexity optimization, AI Overview SEO',
  authors: [{ name: 'GEO Digital Agency' }],
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  themeColor: '#0b0c0a',
  openGraph: {
    type: 'website',
    siteName: 'GEO Digital Agency',
    title: 'GEO Marketing Agency for AI Search — Get Cited by ChatGPT, Gemini & Perplexity',
    description:
      'A remote-first Generative Engine Optimization (GEO) marketing agency. We engineer the signals that make AI engines cite, recommend and surface your brand. GEO & AEO services worldwide.',
    url: 'https://peru-octopus-766759.hostingersite.com/',
    images: [
      {
        url: 'https://peru-octopus-766759.hostingersite.com/og-image.png',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'GEO Marketing Agency for AI Search | GEO Digital',
    description:
      'Remote-first GEO marketing agency. Get cited by ChatGPT, Gemini, Perplexity & Google AI Overviews. GEO marketing services, AEO services & LLM optimization.',
    images: ['https://peru-octopus-766759.hostingersite.com/og-image.png'],
  },
  alternates: {
    canonical: 'https://peru-octopus-766759.hostingersite.com/',
  },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'ProfessionalService'],
      '@id': 'https://peru-octopus-766759.hostingersite.com/#organization',
      name: 'GEO Digital Agency',
      alternateName: ['GEO Digital', 'GEO Marketing Agency'],
      url: 'https://peru-octopus-766759.hostingersite.com/',
      description:
        'GEO Digital is a remote-first GEO marketing agency specialising in Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO). We help brands get cited, recommended and surfaced by AI-powered search engines including ChatGPT, Gemini, Perplexity and Google AI Overviews.',
      slogan: 'Become the answer AI gives.',
      email: 'hello@geodigital.agency',
      foundingDate: '2024',
      priceRange: '$$',
      address: { '@type': 'PostalAddress', addressCountry: 'IN' },
      areaServed: [
        { '@type': 'Country', name: 'India' },
        { '@type': 'Place', name: 'Worldwide' },
      ],
      availableLanguage: ['en'],
      serviceType: [
        'GEO Marketing',
        'Generative Engine Optimization',
        'Answer Engine Optimization (AEO)',
        'LLM Optimization',
        'AI Search Visibility',
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        email: 'hello@geodigital.agency',
        contactType: 'sales',
        areaServed: 'Worldwide',
        availableLanguage: ['en'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://peru-octopus-766759.hostingersite.com/#website',
      url: 'https://peru-octopus-766759.hostingersite.com/',
      name: 'GEO Digital Agency',
      description: 'GEO marketing agency for AI search — Generative Engine Optimization and AEO services.',
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://peru-octopus-766759.hostingersite.com/#faq',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is a GEO marketing agency?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'A GEO marketing agency optimises your brand for Generative Engine Optimization — so AI systems like ChatGPT, Gemini and Perplexity understand, trust and cite you.',
          },
        },
        {
          '@type': 'Question',
          name: 'What do your GEO marketing services include?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Our GEO marketing services cover ChatGPT, Gemini and Perplexity optimization, Answer Engine Optimization (AEO services), LLM optimization, entity and schema engineering, retrieval behaviour analysis, visibility mapping and performance reporting.',
          },
        },
        {
          '@type': 'Question',
          name: 'What is the difference between GEO, AEO and SEO?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'SEO ranks pages in search results. AEO structures content to win direct answers and citations. GEO engineers how AI models retrieve and reference your brand. The strongest strategy uses all three together.',
          },
        },
      ],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,500;12..96,600;12..96,700;12..96,800&family=Hanken+Grotesk:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
