import React from 'react';
import { SITE_URL } from '@/lib/siteUrl';

export interface ClusterStructuredDataProps {
  clusterName: string;
  clusterSlug: string;
  canonicalBaseUrl?: string;
}

/**
 * Renders BreadcrumbList + FAQPage JSON-LD for DAMAC Hills 2 cluster pages.
 * Strictly AEG-043-P compliant: no unit/door/plot/landlord PII, displays RERA ORN 44483.
 */
export const ClusterStructuredData: React.FC<ClusterStructuredDataProps> = ({
  clusterName,
  clusterSlug,
  canonicalBaseUrl = SITE_URL,
}) => {
  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: canonicalBaseUrl },
      { '@type': 'ListItem', position: 2, name: 'DAMAC Hills 2', item: `${canonicalBaseUrl}/damac-hills-2` },
      { '@type': 'ListItem', position: 3, name: clusterName, item: `${canonicalBaseUrl}/rent/damac-hills-2/${clusterSlug}` },
    ],
  };

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        '@type': 'Question',
        name: `Who is the RERA-licensed brokerage for ${clusterName}, DAMAC Hills 2?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: `White Caves Real Estate LLC (RERA ORN 44483) provides verified sales, leasing, and Ejari services in ${clusterName}, DAMAC Hills 2.`,
        },
      },
      {
        '@type': 'Question',
        name: `Are unit numbers or landlord contacts publicly exposed on ${clusterName} listings?`,
        acceptedAnswer: {
          '@type': 'Answer',
          text: 'No. All listings adhere to AEG-043-P privacy masking; exact unit identifiers and landlord contacts are shared only after verified viewing registration.',
        },
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
    </>
  );
};
