import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "namuste-cms.connectomni.in", pathname: "/**" },
      { protocol: "http", hostname: "localhost", port: "3100", pathname: "/**" },
    ],
  },
};

export default withNextIntl(nextConfig);
