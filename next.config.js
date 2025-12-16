/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Allow TypeScript errors during build (for testing)
    ignoreBuildErrors: true,
  },
  eslint: {
    // Allow ESLint errors during build (for testing)
    ignoreDuringBuilds: true,
  },
};

module.exports = nextConfig;
