import type { NextConfig } from "next";

const useNosyncDistDir =
  process.platform === "darwin" && !process.env.VERCEL && !process.env.CI;

const nextConfig: NextConfig = {
  ...(useNosyncDistDir
    ? {
        distDir:
          process.env.NODE_ENV === "production"
            ? ".next.nosync"
            : ".next.dev.nosync",
      }
    : {}),
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pub-965e6b311061481db0d1ce079bffc996.r2.dev",
      },
      {
        protocol: "https",
        hostname: "*.r2.dev",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
