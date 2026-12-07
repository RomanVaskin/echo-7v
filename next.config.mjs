/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Preserve existing English subpage URLs; the English home is explicitly `/en`.
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/journeys/:path*', destination: '/en/journeys/:path*' },
        { source: '/team', destination: '/en/team' },
        { source: '/blog/:path*', destination: '/en/blog/:path*' },
        { source: '/contacts', destination: '/en/contacts' },
      ],
    }
  },
  // Open the Russian home by default, while keeping English subpages canonical.
  async redirects() {
    return [
      { source: '/', destination: '/ru', permanent: false },
      { source: '/en/:path+', destination: '/:path*', permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ]
  },
}

export default nextConfig
