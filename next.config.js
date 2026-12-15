/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/informations', destination: '/about', permanent: true },
      { source: '/our-associates', destination: '/attorneys', permanent: true },
      { source: '/services', destination: '/practice-areas', permanent: true },
      
      // Old HTML site URLs (hblaws.com before the rebuild)
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/practice-areas.html', destination: '/practice-areas', permanent: true },
      { source: '/attorneys.html', destination: '/attorneys', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/blog-single.html', destination: '/sectors', permanent: true },
    ];
  },
};

module.exports = nextConfig;