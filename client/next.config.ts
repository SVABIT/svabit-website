import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/platform",
        destination: "/products/digital-marketing/platform",
        permanent: false,
      },
      {
        source: "/platform/:path*",
        destination: "/products/digital-marketing/platform/:path*",
        permanent: false,
      },
      {
        source: "/solutions/:path*",
        destination: "/products/digital-marketing/solutions/:path*",
        permanent: false,
      },
      {
        source: "/resources",
        destination: "/products/digital-marketing/resources",
        permanent: false,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: false,
      },
      {
        source: "/early-access",
        destination: "/products/digital-marketing/early-access",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
