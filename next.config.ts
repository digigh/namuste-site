import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "namuste-cms.connectomni.in", pathname: "/**" },
      { protocol: "http", hostname: "localhost", port: "3100", pathname: "/**" },
    ],
  },
};

export default nextConfig;
