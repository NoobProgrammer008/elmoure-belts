/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: ['*.loca.lt', '*.pinggy.link', '*.pinggy.io', '*.trycloudflare.com', '*.ngrok-free.app'],
  images: {
    unoptimized: true,
  },
}

export default nextConfig
