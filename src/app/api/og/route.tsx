import { ImageResponse } from 'next/og';
import type { NextRequest } from 'next/server';

export const runtime = 'edge';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const DEFAULT_TITLE = 'White Caves Real Estate LLC';
const DEFAULT_SUBTITLE = 'Luxury Properties & High-Yield Investments in Dubai';

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const title = searchParams.get('title')?.slice(0, 90) || DEFAULT_TITLE;
  const subtitle = searchParams.get('subtitle')?.slice(0, 120) || DEFAULT_SUBTITLE;
  const price = searchParams.get('price')?.slice(0, 40) || '';
  const location = searchParams.get('location')?.slice(0, 60) || 'Dubai, UAE';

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
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '18px',
                height: '48px',
                backgroundColor: '#EF4444',
                borderRadius: '4px',
              }}
            />
            <span style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '0.08em' }}>
              WHITE CAVES REAL ESTATE
            </span>
          </div>
          <span
            style={{
              fontSize: '20px',
              color: '#CBD5E1',
              border: '1px solid #334155',
              padding: '8px 18px',
              borderRadius: '999px',
            }}
          >
            {location}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '980px' }}>
          <div style={{ fontSize: '56px', fontWeight: 800, lineHeight: 1.15 }}>{title}</div>
          <div style={{ fontSize: '28px', color: '#94A3B8', lineHeight: 1.35 }}>{subtitle}</div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid #1E293B',
            paddingTop: '28px',
          }}
        >
          <span style={{ fontSize: '22px', color: '#94A3B8' }}>
            DLD Trakheesi Verified · whitecaves.ae
          </span>
          {price ? (
            <span
              style={{
                fontSize: '30px',
                fontWeight: 700,
                color: '#EF4444',
              }}
            >
              {price}
            </span>
          ) : (
            <span style={{ fontSize: '22px', fontWeight: 600, color: '#EF4444' }}>
              DUBAI PRIME PORTFOLIO
            </span>
          )}
        </div>
      </div>
    ),
    {
      width: OG_WIDTH,
      height: OG_HEIGHT,
    },
  );
}
