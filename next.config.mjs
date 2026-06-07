const nextConfig = {
  experimental: {
    reactCompiler: false,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.hostingersite.com',
      },
    ],
  },
  async rewrites() {
    return [];
  },
};

export default nextConfig;