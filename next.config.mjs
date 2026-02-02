/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // API routes are not compatible with static export
  // Only use static export if we don't need API routes
  output: process.env.NODE_ENV === 'production' && !process.env.ENABLE_API_ROUTES ? 'export' : undefined,
  basePath: process.env.NODE_ENV === 'production' ? '/hodowla-psow-rasowych' : '',
  trailingSlash: true,
  // API routes should not have trailing slash
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: '/api/:path*',
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
