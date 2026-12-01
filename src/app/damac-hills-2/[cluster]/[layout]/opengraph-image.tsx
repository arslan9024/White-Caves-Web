import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OgImage({
  params,
}: {
  params: Promise<{ cluster: string; layout: string }>;
}) {
  const { cluster, layout } = await params;
  const title = `${decodeURIComponent(layout).replace(/-/g, ' ')} — ${decodeURIComponent(cluster).replace(/-/g, ' ')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0F172A',
          color: '#FFFFFF',
          padding: '64px',
        }}
      >
        <div style={{ fontSize: 24, color: '#EF4444', fontWeight: 700 }}>
          WHITE CAVES REAL ESTATE LLC • RERA ORN 44483
        </div>
        <div style={{ fontSize: 54, fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
        <div style={{ fontSize: 26, color: '#CBD5E1' }}>
          DAMAC Hills 2 • Verified Leasing Inventory (Privacy-Safe Public Card)
        </div>
      </div>
    ),
    size
  );
}
