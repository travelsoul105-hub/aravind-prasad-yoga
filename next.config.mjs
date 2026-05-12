/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "samyutyoga.com",
      },
      {
        protocol: "https",
        hostname: "media.assettype.com",
      },
      {
        protocol: "https",
        hostname: "singaporereviewmagazine.com",
      },
      {
        protocol: "https",
        hostname: "winsaa.org",
      },
    ],
  },
};

export default nextConfig;
