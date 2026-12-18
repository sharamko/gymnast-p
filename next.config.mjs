/** @type {import('next').NextConfig} */

const nextConfig = {
  images: {
    remotePatterns: [
      {
        hostname: 'gymnastics-admin.onrender.com',
      },
      {
        hostname: '127.0.0.1',
      },
      {
        hostname: 'localhost',
      },
    ],
    deviceSizes: [1920],
    imageSizes: [],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
