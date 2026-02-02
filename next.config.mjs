/** @type {import('next').NextConfig} */
// When NEXT_DEPLOY_TO_ROOT=1 (deploy to subdomain), serve from root so CSS/JS and assets work
const basePath =
  process.env.NODE_ENV === 'production' && !process.env.NEXT_DEPLOY_TO_ROOT
    ? '/hodowla-psow-rasowych'
    : '';
const nextConfig = {
  reactStrictMode: true,
  // API routes are not compatible with static export
  // Only use static export if we don't need API routes
  output: process.env.NODE_ENV === 'production' && !process.env.ENABLE_API_ROUTES ? 'export' : undefined,
  basePath,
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
