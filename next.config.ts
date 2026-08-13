import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/id_card",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
