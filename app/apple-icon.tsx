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
          alignItems: 'center',
          justifyContent: 'center',
          background: '#111111',
        }}
      >
        <svg width="180" height="180" viewBox="0 0 180 180" fill="none">
          <rect x="10" y="10" width="160" height="160" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" />
          <path d="M52 38 V110" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="square" />
          <path d="M44 38 H100 V46" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="square" />
          <path d="M44 110 H96 V102" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="square" />
          <path d="M52 74 H90" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="square" />
          <path d="M90 68 V80" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="square" />
          <line x1="82" y1="67" x2="82" y2="81" stroke="#111111" strokeWidth="11" />
          <line x1="82" y1="103" x2="82" y2="117" stroke="#111111" strokeWidth="11" />
          <path d="M74 52 H90" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="square" />
          <path d="M82 52 V122" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="square" />
          <path d="M74 122 H134 V112" stroke="#FFFFFF" strokeWidth="5.5" strokeLinecap="square" />
          <line x1="38" y1="144" x2="76" y2="144" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />
          <circle cx="90" cy="144" r="3.5" fill="#FFFFFF" />
          <line x1="104" y1="144" x2="142" y2="144" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />
        </svg>
      </div>
    ),
    { ...size },
  )
}
