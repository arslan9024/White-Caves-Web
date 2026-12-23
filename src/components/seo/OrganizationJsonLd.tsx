import { SITE_URL } from '@/lib/siteUrl';

export const OrganizationJsonLd = () => {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'White Caves Real Estate LLC',
    url: SITE_URL,
    logo: `${SITE_URL}/company-logo.jpg`,
    image: `${SITE_URL}/images/dubai-skyline.jpg`,
    description:
      'Dubai RERA-certified luxury real estate brokerage specializing in Palm Jumeirah, Downtown Dubai, DAMAC Hills 2, off-plan portfolios, and 10-Year UAE Golden Visa advisory.',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dubai',
      addressRegion: 'Dubai',
      addressCountry: 'AE',
    },
    areaServed: {
      '@type': 'City',
      name: 'Dubai',
    },
    priceRange: 'AED 500,000 - AED 150,000,000',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
};
