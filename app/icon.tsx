import { ImageResponse } from 'next/og'

export const size = { width: 96, height: 96 }
export const contentType = 'image/png'

export default function Icon() {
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
          border: '2px solid rgba(255,255,255,0.22)',
        }}
      >
        <div
          style={{
            color: '#FFFFFF',
            fontSize: 44,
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
            gap: 5,
            marginTop: 7,
          }}
        >
          <div style={{ width: 18, height: 1.5, background: 'rgba(255,255,255,0.85)' }} />
          <div style={{ width: 4, height: 4, borderRadius: 9999, background: '#FFFFFF' }} />
          <div style={{ width: 18, height: 1.5, background: 'rgba(255,255,255,0.85)' }} />
        </div>
      </div>
    ),
    { ...size },
  )
}
