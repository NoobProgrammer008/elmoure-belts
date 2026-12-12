import { ImageResponse } from 'next/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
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
          background: '#111111',
          border: '3px solid rgba(255,255,255,0.22)',
        }}
      >
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 80,
            fontFamily: 'Georgia, serif',
            fontWeight: 500,
            letterSpacing: '0.08em',
            lineHeight: 1,
          }}
        >
          EL
        </div>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            marginTop: 14,
          }}
        >
          <div style={{ width: 36, height: 2, background: 'rgba(255,255,255,0.85)' }} />
          <div style={{ width: 7, height: 7, borderRadius: 9999, background: '#FFFFFF' }} />
          <div style={{ width: 36, height: 2, background: 'rgba(255,255,255,0.85)' }} />
        </div>
      </div>
    ),
    { ...size },
  )
}
