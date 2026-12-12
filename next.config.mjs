/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  allowedDevOrigins: ['*.loca.lt', '*.pinggy.link', '*.pinggy.io', '*.trycloudflare.com', '*.ngrok-free.app'],
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/category/women', destination: '/category/signature', permanent: true },
      { source: '/category/men', destination: '/category/classic', permanent: true },
      { source: '/category/bags', destination: '/category/dress', permanent: true },
      { source: '/category/accessories', destination: '/category/care', permanent: true },
    ]
  },
}

export default nextConfig
