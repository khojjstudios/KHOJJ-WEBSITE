import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  cacheComponents: false,
  partialPrefetching: false,
  poweredByHeader: false,
  images: { unoptimized: true },
};

export default nextConfig;
