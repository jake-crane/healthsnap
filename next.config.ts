import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Builds a self-contained server for the Docker image.
  output: "standalone",
};

export default nextConfig;
