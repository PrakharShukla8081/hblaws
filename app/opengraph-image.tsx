import { ImageResponse } from 'next/server';

export const runtime = 'edge';
export const alt = 'H&B Legal and Consultant';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Share preview image (WhatsApp, LinkedIn, Google). Generated from text, no file needed.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 90px',
          background: '#111111',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', fontSize: 150, fontWeight: 800, lineHeight: 1 }}>
          H&B
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 18,
            fontSize: 34,
            letterSpacing: 8,
            color: '#c4a476',
          }}
        >
          LEGAL AND CONSULTANT
        </div>
        <div style={{ display: 'flex', width: 120, height: 4, background: '#c4a476', marginTop: 44 }} />
        <div style={{ display: 'flex', marginTop: 44, fontSize: 46, color: '#e8e4dc' }}>
          Full-Service Boutique Law Firm
        </div>
        <div style={{ display: 'flex', marginTop: 16, fontSize: 30, color: '#9a968e' }}>
          Delhi  |  Noida  |  Mumbai
        </div>
      </div>
    ),
    { ...size }
  );
}
