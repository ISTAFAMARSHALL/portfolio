import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #05060a 0%, #0d1024 55%, #131a3a 100%)',
          color: '#f8fafc',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            color: '#67e8f9',
            textTransform: 'uppercase',
            marginBottom: 24,
          }}
        >
          Code By Istafa
        </div>
        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            textAlign: 'center',
            padding: '0 60px',
          }}
        >
          Istafa Anthony Marshall
        </div>
        <div style={{ fontSize: 32, marginTop: 28, color: '#c7d2fe' }}>
          Front-End Developer & Product Builder
        </div>
      </div>
    ),
    { ...size }
  );
}
