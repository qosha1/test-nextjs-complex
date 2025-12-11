/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    // Build will show errors but still succeed with NEXT_IGNORE_ESLINT=true
    ignoreBuildErrors: false,
  },
  eslint: {
    // Build will show warnings but still succeed with CI=false
    ignoreDuringBuilds: false,
  },
};

module.exports = nextConfig;
