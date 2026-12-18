import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.poesong.it',
          },
        ],
        destination: 'https://poesong.it/:path*',
        permanent: true,
      },
      {
        source: '/neve-nevischia',
        destination: '/canto-di-natale',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
