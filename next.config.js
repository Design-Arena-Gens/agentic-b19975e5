/**** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    serverActions: {
      bodySizeLimit: '64mb'
    }
  },
  images: {
    remotePatterns: []
  }
};

export default nextConfig;
