import { NextResponse } from 'next/server';

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://whitecaves.ae';
  const clusters = ['vardon', 'claret', 'amazonia', 'mimosa', 'aquilegia'];

  const urls = clusters
    .map(
      (cluster) => `
  <url>
    <loc>${baseUrl}/damac-hills-2/${cluster}/3-bedroom-townhouse</loc>
    <image:image>
      <image:loc>${baseUrl}/damac-hills-2/${cluster}/3-bedroom-townhouse/opengraph-image</image:loc>
      <image:title>DAMAC Hills 2 ${cluster} 3 Bedroom Townhouse</image:title>
    </image:image>
  </url>`
    )
    .join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">${urls}
</urlset>`;

  return new NextResponse(xml, {
    status: 200,
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
}
