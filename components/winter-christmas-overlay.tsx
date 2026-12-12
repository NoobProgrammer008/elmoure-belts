'use client'

import { isWinterChristmas } from '@/lib/theme-config'

const FLAKES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 4.2 + (i % 3) * 1.7) % 98}%`,
  delay: `${(i * 0.7) % 8}s`,
  duration: `${9 + (i % 6) * 2.2}s`,
  size: i % 4 === 0 ? 12 : i % 2 === 0 ? 9 : 7,
  opacity: i % 3 === 0 ? 0.55 : 0.35,
}))

export function WinterChristmasOverlay() {
  if (!isWinterChristmas) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 overflow-hidden select-none motion-reduce:hidden"
    >
      {FLAKES.map((flake) => (
        <span
          key={flake.id}
          className="elmoure-snowflake absolute -top-6 text-[#9ca3af] drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            opacity: flake.opacity,
            animationDelay: flake.delay,
            animationDuration: flake.duration,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  )
}
